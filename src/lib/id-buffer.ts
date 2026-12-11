/**
 * Modelo do simulador "buffer de IDs no Redis": vários pods retiram IDs de uma
 * lista e um processo recarrega a lista quando o nível cai até o gatilho.
 *
 * É uma simplificação didática em passos discretos (cada passo é um instante):
 * - Retirada atômica (LPOP): cada pedido remove um ID; dois pods nunca recebem o mesmo.
 * - Ler e depois remover (dois comandos, ex.: LINDEX e depois LPOP): cada pod lê a
 *   cabeça e usa o valor lido; depois remove a cabeça, seja ela qual for. A remoção
 *   de um pod só "chega antes" da leitura do próximo com 50% de chance. Quem lê
 *   antes da remoção recebe o mesmo ID (duplicado), e cada pod remove um item: o
 *   item removido sem ter sido entregue vira lacuna (ID perdido).
 * - Recarga: ao atingir o gatilho, começa uma recarga que leva `refillSteps`
 *   passos e completa a lista até a capacidade.
 */

export interface BufferConfig {
  capacity: number;
  pods: number;
  /** Gatilho de recarga, em % da capacidade (ex.: 60). */
  thresholdPct: number;
  /** Quantos passos a recarga leva até chegar ao Redis. */
  refillSteps: number;
  atomic: boolean;
  /** Chance de cada pod pedir um ID em cada passo (0 a 1). */
  demand: number;
}

export type PodResult = { kind: 'idle' } | { kind: 'miss' } | { kind: 'got'; id: number; duplicate: boolean };

export interface BufferStats {
  delivered: number;
  duplicates: number;
  misses: number;
  /** IDs removidos do buffer sem terem sido entregues a ninguém (lacunas). */
  lost: number;
  refills: number;
  minLevel: number;
}

export interface BufferState {
  buffer: number[];
  nextId: number;
  /** Passos que faltam para a recarga em andamento chegar; null se não há recarga. */
  refillLeft: number | null;
  step: number;
  pods: PodResult[];
  stats: BufferStats;
}

export const DEFAULT_CONFIG: BufferConfig = {
  capacity: 20,
  pods: 4,
  thresholdPct: 60,
  refillSteps: 3,
  atomic: true,
  demand: 0.6,
};

const FIRST_ID = 1001;

export function initialState(config: BufferConfig): BufferState {
  const buffer = Array.from({ length: config.capacity }, (_, i) => FIRST_ID + i);
  return {
    buffer,
    nextId: FIRST_ID + config.capacity,
    refillLeft: null,
    step: 0,
    pods: Array.from({ length: config.pods }, () => ({ kind: 'idle' as const })),
    stats: { delivered: 0, duplicates: 0, misses: 0, lost: 0, refills: 0, minLevel: config.capacity },
  };
}

/** Nível em que a recarga dispara: com 20 de capacidade e gatilho de 60%, 12 IDs. */
export function triggerLevel(config: BufferConfig): number {
  return Math.round((config.capacity * config.thresholdPct) / 100);
}

/** Avança um passo. Função pura: `random` é injetado para o teste ser determinístico. */
export function advance(state: BufferState, config: BufferConfig, random: () => number): BufferState {
  const buffer = [...state.buffer];
  const stats = { ...state.stats };
  const pods: PodResult[] = Array.from({ length: config.pods }, () => ({ kind: 'idle' as const }));

  // Quem pede neste passo, em ordem aleatória de chegada ao Redis.
  const active = [...Array(config.pods).keys()].filter(() => random() < config.demand);
  for (let i = active.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [active[i], active[j]] = [active[j], active[i]];
  }

  if (config.atomic) {
    for (const pod of active) {
      const id = buffer.shift();
      pods[pod] = id === undefined ? { kind: 'miss' } : { kind: 'got', id, duplicate: false };
    }
  } else {
    let cursor = 0;
    let removals = 0;
    const taken = new Map<number, number[]>();
    for (const pod of active) {
      const id = buffer[cursor];
      if (id === undefined) {
        pods[pod] = { kind: 'miss' };
        continue;
      }
      taken.set(id, [...(taken.get(id) ?? []), pod]);
      removals++;
      if (random() < 0.5) cursor++; // a remoção deste pod chegou antes da próxima leitura
    }
    for (const [id, readers] of taken) {
      readers.forEach((pod) => (pods[pod] = { kind: 'got', id, duplicate: readers.length > 1 }));
    }
    // Cada pod que leu também remove um item; o que sai sem ter sido entregue se perde.
    const removed = buffer.splice(0, removals);
    stats.lost += removed.filter((id) => !taken.has(id)).length;
  }

  for (const result of pods) {
    if (result.kind === 'miss') stats.misses++;
    if (result.kind === 'got') {
      stats.delivered++;
      if (result.duplicate) stats.duplicates++;
    }
  }
  stats.minLevel = Math.min(stats.minLevel, buffer.length);

  let nextId = state.nextId;
  let refillLeft = state.refillLeft;
  if (refillLeft !== null) {
    refillLeft--;
    if (refillLeft <= 0) {
      while (buffer.length < config.capacity) buffer.push(nextId++);
      stats.refills++;
      refillLeft = null;
    }
  } else if (buffer.length <= triggerLevel(config)) {
    refillLeft = config.refillSteps;
  }

  return { buffer, nextId, refillLeft, step: state.step + 1, pods, stats };
}
