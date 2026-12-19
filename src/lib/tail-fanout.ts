export type HedgeMode = 'off' | 'smart-p95' | 'naive-immediate';

export interface FanOutParams {
  /** Requisições de entrada por segundo (cada uma dispara `fanOut` chamadas). */
  rps: number;
  /** Quantas chamadas paralelas em leque (fan-out) cada requisição dispara. */
  fanOut: number;
  /** Latência mediana base de cada dependência em milissegundos. */
  p50Ms: number;
  /** Latência p99 base de uma dependência isolada em milissegundos. */
  p99Ms: number;
  /** Estratégia de hedging aplicada ao fan-out. */
  hedgeMode: HedgeMode;
  /** Capacidade total sustentável da frota de dependências (chamadas/s). */
  capacityCallsPerSec: number;
}

export interface FanOutResult {
  /** Probabilidade (%) de ao menos 1 chamada entre N bater no seu p99 isolado. */
  tailHitPct: number;
  /** Taxa total de chamadas enviadas às dependências (chamadas/s). */
  downstreamCallsPerSec: number;
  /** Fator de carga extra gerado pelo hedging (%). */
  extraLoadPct: number;
  /** Utilização da capacidade da dependência (%). */
  utilizationPct: number;
  /** Tempo médio que cada chamada enviada ocupa na dependência (ms), já com fila. */
  meanCallMs: number;
  /** Tempo médio da página, que espera a mais lenta das N chamadas (ms). */
  meanPageMs: number;
  /** Chamadas em voo na dependência pela Lei de Little: chamadas/s × tempo médio da chamada. */
  inFlightCalls: number;
  /** Páginas em voo no agregador pela Lei de Little: páginas/s × tempo médio da página. */
  inFlightPages: number;
  /** Latência mediana da página (ms). */
  effectiveP50Ms: number;
  /** Latência p99 da página (ms). */
  effectiveP99Ms: number;
  /** True quando chamadas efetivas superam a capacidade sustentável. */
  saturated: boolean;
}

/**
 * Calcula a probabilidade P = 1 - (1 - q)^N de ao menos uma entre N chamadas
 * paralelas independentes cair no quantil de cauda q (ex.: 0.01 para p99).
 */
export function tailHitProbability(fanOut: number, tailQuantile = 0.01): number {
  const n = Math.max(1, Math.round(fanOut));
  const q = Math.min(Math.max(tailQuantile, 0), 1);
  return 1 - Math.pow(1 - q, n);
}

/** Função de distribuição da normal padrão (Abramowitz e Stegun 7.1.26, erro < 1,5e-7). */
function normalCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  const erf = 1 - poly * Math.exp(-x * x);
  return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf);
}

/** Inversa da normal padrão (algoritmo de Acklam, erro relativo < 1,2e-9). */
function normalQuantile(p: number): number {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const low = 0.02425;
  if (p < low) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p > 1 - low) {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  const q = p - 0.5;
  const r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

/**
 * Modela o fan-out paralelo como "a página espera a mais lenta de N chamadas independentes".
 *
 * - Latência de cada chamada: log-normal ajustada ao p50 e ao p99 informados.
 * - Página: P(página ≤ t) = H(t)^N, onde H é a distribuição de uma chamada lógica.
 *   Logo o percentil q da página é o percentil q^(1/N) da chamada, e o p99 da página
 *   nunca fica abaixo do p99 da dependência (igual quando N = 1).
 * - Cobertura no p95: se a chamada não voltou até o p95, sai uma cópia; vale a primeira
 *   (H(t) = 1 - (1 - F(t)) · (1 - F(t - p95))). Custa ~5% de chamadas extras.
 * - Cobertura imediata: duas cópias desde o início (H(t) = 1 - (1 - F(t))²). Custa +100%.
 * - Fila: acima de ~80% de utilização, toda latência é multiplicada por um fator que cresce
 *   sem limite depois de 100%. Cópias também entram nessa conta, por isso a cobertura
 *   ingênua perto da capacidade piora tudo.
 * - Lei de Little em duas fronteiras: chamadas em voo na dependência = chamadas enviadas/s ×
 *   tempo médio de cada chamada (a cópia perdedora não é cancelada, então ocupa a dependência
 *   pelo seu tempo inteiro); páginas em voo no agregador = páginas/s × tempo médio da página.
 */
export function simulateFanOut(params: FanOutParams): FanOutResult {
  const rps = Math.max(1, params.rps);
  const fanOut = Math.max(1, Math.round(params.fanOut));
  const p50Ms = Math.max(1, params.p50Ms);
  const p99Ms = Math.max(p50Ms, params.p99Ms);
  const capacityCallsPerSec = Math.max(10, params.capacityCallsPerSec);

  const extraFactor =
    params.hedgeMode === 'smart-p95' ? 0.05 : params.hedgeMode === 'naive-immediate' ? 1 : 0;

  const baseCalls = rps * fanOut;
  const downstreamCallsPerSec = Math.round(baseCalls * (1 + extraFactor));
  const utilization = downstreamCallsPerSec / capacityCallsPerSec;
  const saturated = utilization > 1;

  // Saturação cria fila não-linear quando passa de ~80% de utilização.
  const queueMultiplier =
    utilization <= 0.8
      ? 1
      : utilization <= 1
        ? 1 + (utilization - 0.8) * 1.5
        : 1.3 + Math.pow(utilization - 1, 1.5) * 8;

  // Log-normal da dependência: mediana p50Ms e p99 em p99Ms (z(0,99) ≈ 2,3263).
  const mu = Math.log(p50Ms);
  const sigma = Math.max(1e-6, (Math.log(p99Ms) - mu) / normalQuantile(0.99));
  const callQuantile = (p: number) => Math.exp(mu + sigma * normalQuantile(p));
  const callCdf = (t: number) => (t <= 0 ? 0 : normalCdf((Math.log(t) - mu) / sigma));

  const hedgeDelayMs = callQuantile(0.95);
  const logicalCallCdf = (t: number): number => {
    const f = callCdf(t);
    if (params.hedgeMode === 'naive-immediate') return 1 - (1 - f) * (1 - f);
    if (params.hedgeMode === 'smart-p95' && t > hedgeDelayMs) {
      return 1 - (1 - f) * (1 - callCdf(t - hedgeDelayMs));
    }
    return f;
  };
  const pageCdf = (t: number) => Math.pow(logicalCallCdf(t), fanOut);

  // Percentil q da página: menor t com H(t)^N ≥ q. Bisseção em escala log; a página
  // nunca passa da mais lenta sem cobertura, então o limite superior é seguro.
  const pageQuantile = (q: number): number => {
    let lo = Math.log(Math.max(1e-3, callQuantile(1e-6)));
    let hi = Math.log(callQuantile(Math.min(1 - 1e-12, Math.pow(q, 1 / fanOut))) * 1.0001);
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (pageCdf(Math.exp(mid)) >= q) hi = mid;
      else lo = mid;
    }
    return Math.exp(hi);
  };

  // E[T] = ∫ (1 - G(t)) dt, integrada em escala log (t = e^s) do ~0 até muito além da cauda.
  const sLo = mu - 9 * sigma;
  const sHi = mu + 9 * sigma;
  const steps = 1200;
  const ds = (sHi - sLo) / steps;
  let meanPageRaw = 0;
  for (let i = 0; i <= steps; i++) {
    const t = Math.exp(sLo + i * ds);
    const w = i === 0 || i === steps ? 0.5 : 1;
    meanPageRaw += w * (1 - pageCdf(t)) * t * ds;
  }
  meanPageRaw += Math.exp(sLo); // trecho [0, e^sLo], onde a página ainda não terminou
  const meanCallRaw = Math.exp(mu + (sigma * sigma) / 2);

  const effectiveP50Ms = Math.round(pageQuantile(0.5) * queueMultiplier);
  const effectiveP99Ms = Math.round(pageQuantile(0.99) * queueMultiplier);
  const meanCallMs = Math.round(meanCallRaw * queueMultiplier);
  const meanPageMs = Math.round(meanPageRaw * queueMultiplier);

  return {
    tailHitPct: Number((tailHitProbability(fanOut, 0.01) * 100).toFixed(1)),
    downstreamCallsPerSec,
    extraLoadPct: Math.round(extraFactor * 100),
    utilizationPct: Math.round(utilization * 100),
    meanCallMs,
    meanPageMs,
    inFlightCalls: Math.round((downstreamCallsPerSec * meanCallMs) / 1000),
    inFlightPages: Math.round((rps * meanPageMs) / 1000),
    effectiveP50Ms,
    effectiveP99Ms,
    saturated,
  };
}
