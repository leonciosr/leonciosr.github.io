/**
 * Modelo do simulador "Concorrência sem teto, fila e load shedding":
 * compara três modos de proteger um banco com capacidade finita (`dbCapacity`
 * consultas simultâneas saudáveis) quando chegam `arrivalRate` requisições por passo,
 * cada uma com um prazo máximo (`timeoutSteps`) antes de o cliente desistir:
 *
 * 1. `unbounded` (sem teto, ex.: Promise.all / goroutines soltas): tudo entra direto
 *    no banco. Acima de `dbCapacity`, a contenção derruba a vazão efetiva do banco e
 *    consultas cujo cliente já desistiu por timeout continuam consumindo o banco
 *    (trabalho desperdiçado), colapsando as entregas no prazo (goodput).
 * 2. `queue_only` (semáforo + fila sem limite na memória): limita as consultas ativas
 *    a `dbCapacity` (sem contenção no banco), mas sob sobrecarga contínua a fila cresce,
 *    o tempo na fila come o prazo do cliente e o banco passa a processar pedidos já
 *    vencidos.
 * 3. `backpressure` (semáforo + fila curta `maxQueue` + descarte rápido 503/429 +
 *    descarte de pedido vencido antes de ir ao banco): rejeita o excesso na porta em
 *    0 passos, preserva a vazão útil máxima do banco e mantém a latência baixa.
 */

export type ConcurrencyMode = 'unbounded' | 'queue_only' | 'backpressure';

export interface PoolConfig {
  mode: ConcurrencyMode;
  /** Requisições que chegam por passo. */
  arrivalRate: number;
  /** Consultas simultâneas que o banco executa sem contenção (cada consulta normal leva 2 passos). */
  dbCapacity: number;
  /** Passos máximos que o cliente HTTP espera antes de desistir por timeout. */
  timeoutSteps: number;
  /** Tamanho máximo da fila de espera no modo `backpressure`. */
  maxQueue: number;
}

export interface InFlightReq {
  id: number;
  /** Passos totais desde a chegada na aplicação. */
  age: number;
  /** Trabalho restante no banco (em unidades; uma consulta saudável custa 2 unidades). */
  workLeft: number;
}

export interface QueuedReq {
  id: number;
  age: number;
}

export interface PoolStats {
  arrived: number;
  /** Respostas concluídas antes de estourar `timeoutSteps` (goodput). */
  succeeded: number;
  /** Clientes que desistiram por timeout (na fila ou ainda rodando no banco). */
  timedOut: number;
  /** Consultas concluídas no banco cujo cliente já havia desistido por timeout. */
  wastedWork: number;
  /** Requisições recusadas imediatamente na entrada (503/429) por fila cheia. */
  shed: number;
  /** Soma das idades das respostas entregues no prazo (para média de latência). */
  latencySum: number;
  maxInFlight: number;
  maxQueueLen: number;
}

export interface PoolState {
  step: number;
  nextId: number;
  inFlight: InFlightReq[];
  queue: QueuedReq[];
  /** Capacidade efetiva entregue pelo banco no último passo (cai sob contenção no modo `unbounded`). */
  lastDbThroughput: number;
  stats: PoolStats;
}

const QUERY_WORK_UNITS = 2;

export const DEFAULT_POOL_CONFIG: PoolConfig = {
  mode: 'unbounded',
  arrivalRate: 6,
  dbCapacity: 4,
  timeoutSteps: 5,
  maxQueue: 6,
};

export function initialPoolState(config: PoolConfig): PoolState {
  return {
    step: 0,
    nextId: 1,
    inFlight: [],
    queue: [],
    lastDbThroughput: config.dbCapacity,
    stats: {
      arrived: 0,
      succeeded: 0,
      timedOut: 0,
      wastedWork: 0,
      shed: 0,
      latencySum: 0,
      maxInFlight: 0,
      maxQueueLen: 0,
    },
  };
}

/**
 * Unidades totais de trabalho que o banco consegue avançar num passo.
 * Até `dbCapacity` consultas ativas, cada consulta avança 1 unidade por passo
 * (total = `inFlightCount` unidades, teto normal = `dbCapacity` unidades).
 * Acima de `dbCapacity` (só ocorre em `unbounded`), a contenção de lock/CPU/I/O
 * reduz o trabalho total útil que o banco entrega por passo.
 */
export function effectiveWorkBudget(inFlightCount: number, dbCapacity: number): number {
  if (inFlightCount <= 0) return 0;
  if (inFlightCount <= dbCapacity) return inFlightCount;
  const overloadRatio = (inFlightCount - dbCapacity) / dbCapacity;
  const degraded = Math.round(dbCapacity / (1 + 0.65 * overloadRatio));
  return Math.max(1, degraded);
}

/** Média de passos das requisições entregues no prazo (0 se nenhuma). */
export function meanLatency(stats: PoolStats): number {
  if (stats.succeeded === 0) return 0;
  return Number((stats.latencySum / stats.succeeded).toFixed(1));
}

export function advancePool(state: PoolState, config: PoolConfig): PoolState {
  let nextId = state.nextId;
  const stats: PoolStats = { ...state.stats };
  let inFlight = state.inFlight.map((r) => ({ ...r, age: r.age + 1 }));
  let queue = state.queue.map((r) => ({ ...r, age: r.age + 1 }));

  // 1. No modo `backpressure`, pedidos que já venceram esperando na fila são descartados
  // antes de desperdiçar uma conexão do banco.
  if (config.mode === 'backpressure') {
    const alive: QueuedReq[] = [];
    for (const q of queue) {
      if (q.age >= config.timeoutSteps) {
        stats.timedOut++;
      } else {
        alive.push(q);
      }
    }
    queue = alive;
  }

  // 2. Chegada de novas requisições neste passo.
  for (let i = 0; i < config.arrivalRate; i++) {
    const id = nextId++;
    stats.arrived++;
    if (config.mode === 'unbounded') {
      inFlight.push({ id, age: 0, workLeft: QUERY_WORK_UNITS });
    } else if (config.mode === 'queue_only') {
      queue.push({ id, age: 0 });
    } else {
      if (inFlight.length < config.dbCapacity && queue.length === 0) {
        inFlight.push({ id, age: 0, workLeft: QUERY_WORK_UNITS });
      } else if (queue.length < config.maxQueue) {
        queue.push({ id, age: 0 });
      } else {
        stats.shed++;
      }
    }
  }

  // 3. Despacho da fila para slots livres do banco (nos modos com semáforo).
  if (config.mode !== 'unbounded') {
    while (inFlight.length < config.dbCapacity && queue.length > 0) {
      const next = queue.shift()!;
      inFlight.push({ id: next.id, age: next.age, workLeft: QUERY_WORK_UNITS });
    }
  }

  stats.maxInFlight = Math.max(stats.maxInFlight, inFlight.length);
  stats.maxQueueLen = Math.max(stats.maxQueueLen, queue.length);

  // 4. Execução no banco: distribui o orçamento de trabalho pelas consultas mais antigas primeiro.
  const budget = effectiveWorkBudget(inFlight.length, config.dbCapacity);
  let remainingBudget = budget;
  for (const req of inFlight) {
    if (remainingBudget <= 0) break;
    req.workLeft -= 1;
    remainingBudget -= 1;
  }

  // 5. Coleta das consultas que terminaram no banco neste passo.
  const stillRunning: InFlightReq[] = [];
  for (const req of inFlight) {
    const totalAge = req.age + 1;
    if (req.workLeft <= 0) {
      if (totalAge <= config.timeoutSteps) {
        stats.succeeded++;
        stats.latencySum += totalAge;
      } else {
        stats.timedOut++;
        stats.wastedWork++;
      }
    } else {
      stillRunning.push(req);
    }
  }
  inFlight = stillRunning;

  // 6. Promove da fila para vagas que acabaram de abrir para o estado refletir os slots ocupados.
  if (config.mode !== 'unbounded') {
    while (inFlight.length < config.dbCapacity && queue.length > 0) {
      const next = queue.shift()!;
      if (config.mode === 'backpressure' && next.age >= config.timeoutSteps) {
        stats.timedOut++;
        continue;
      }
      inFlight.push({ id: next.id, age: next.age, workLeft: QUERY_WORK_UNITS });
    }
  }

  return {
    step: state.step + 1,
    nextId,
    inFlight,
    queue,
    lastDbThroughput: budget,
    stats,
  };
}
