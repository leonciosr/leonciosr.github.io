/**
 * Deterministic model comparing cascading retries across layers, a binary
 * circuit breaker, and Google SRE adaptive client-side throttling + edge retry budget.
 *
 * Pure module with zero DOM/browser dependencies (tested with node:test).
 */

export type RetryPolicy = 'naive-retries' | 'binary-cb' | 'adaptive-budget';

export interface RetryStormParams {
  policy: RetryPolicy;
  userRps: number;
  layers: number;
  retriesPerLayer: number;
  baseCapacityRps: number;
  degradationPct: number;
}

export interface RetryStormResult {
  effectiveCapacityRps: number;
  amplificationFactor: number;
  offeredLoadRps: number;
  goodputRps: number;
  droppedLocalRps: number;
  backendErrorPct: number;
  utilizationPct: number;
  circuitOpen: boolean;
  collapsing: boolean;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

/**
 * Evaluates steady-state leaf load and goodput under partial backend degradation.
 */
export function simulateRetryStorm(params: RetryStormParams): RetryStormResult {
  const userRps = Math.max(10, Math.round(params.userRps));
  const layers = Math.max(1, Math.min(4, Math.round(params.layers)));
  const retries = Math.max(0, Math.min(3, Math.round(params.retriesPerLayer)));
  const baseCap = Math.max(50, Math.round(params.baseCapacityRps));
  const deg = Math.max(0, Math.min(85, Math.round(params.degradationPct)));

  const effectiveCapacityRps = Math.max(1, Math.round(baseCap * (1 - deg / 100)));

  if (params.policy === 'naive-retries') {
    // When offered traffic exceeds capacity, each layer retries failing calls,
    // driving amplification toward (1 + retries)^layers.
    const maxAmp = Math.pow(1 + retries, layers);
    const initialFailFrac = Math.max(0, 1 - effectiveCapacityRps / userRps);

    // Fixed-point style smooth amplification from 1x up to (1 + retries)^layers.
    const rawFailureRate =
      initialFailFrac > 0 ? Math.min(1, initialFailFrac + 0.12) : 0;
    const perLayerMultiplier = 1 + retries * rawFailureRate;
    const amplificationFactor = Math.min(maxAmp, Math.pow(perLayerMultiplier, layers));
    const offeredLoadRps = Math.round(userRps * amplificationFactor);

    // Overload congestion collapse: beyond 100% capacity, CPU spent rejecting
    // steals throughput from legitimate requests.
    const overload = offeredLoadRps / effectiveCapacityRps;
    const goodputRps =
      overload <= 1
        ? userRps
        : Math.max(0, Math.round(effectiveCapacityRps / Math.pow(overload, 0.85)));
    const backendErrorPct =
      offeredLoadRps === 0 ? 0 : round1(((offeredLoadRps - goodputRps) / offeredLoadRps) * 100);

    return {
      effectiveCapacityRps,
      amplificationFactor: Math.round(amplificationFactor * 100) / 100,
      offeredLoadRps,
      goodputRps,
      droppedLocalRps: 0,
      backendErrorPct,
      utilizationPct: Math.round((offeredLoadRps / effectiveCapacityRps) * 100),
      circuitOpen: false,
      collapsing: overload > 1.05,
    };
  }

  if (params.policy === 'binary-cb') {
    // Classic binary circuit breaker trips at >= 25% error rate, cutting 100%
    // of traffic even when the leaf could still serve the remaining capacity.
    const naiveErrorPct = userRps > effectiveCapacityRps ? (1 - effectiveCapacityRps / userRps) * 100 : 0;
    const circuitOpen = naiveErrorPct >= 25;
    if (circuitOpen) {
      return {
        effectiveCapacityRps,
        amplificationFactor: 1,
        offeredLoadRps: 0,
        goodputRps: 0,
        droppedLocalRps: userRps,
        backendErrorPct: 0,
        utilizationPct: 0,
        circuitOpen: true,
        collapsing: false,
      };
    }
    const goodputRps = Math.min(userRps, effectiveCapacityRps);
    return {
      effectiveCapacityRps,
      amplificationFactor: 1,
      offeredLoadRps: userRps,
      goodputRps,
      droppedLocalRps: 0,
      backendErrorPct: round1(((userRps - goodputRps) / userRps) * 100),
      utilizationPct: Math.round((userRps / effectiveCapacityRps) * 100),
      circuitOpen: false,
      collapsing: false,
    };
  }

  // Adaptive client-side throttling + single-edge 5% retry budget (caps leaf offer at ~115%).
  if (userRps <= effectiveCapacityRps) {
    return {
      effectiveCapacityRps,
      amplificationFactor: 1,
      offeredLoadRps: userRps,
      goodputRps: userRps,
      droppedLocalRps: 0,
      backendErrorPct: 0,
      utilizationPct: Math.round((userRps / effectiveCapacityRps) * 100),
      circuitOpen: false,
      collapsing: false,
    };
  }
  const desiredLoad = Math.round(userRps * 1.05);
  const maxAllowed = Math.round(effectiveCapacityRps * 1.15);
  const offeredLoadRps = Math.min(desiredLoad, maxAllowed);
  const droppedLocalRps = Math.max(0, desiredLoad - offeredLoadRps);
  const goodputRps = Math.min(userRps, Math.round(effectiveCapacityRps * 0.96));
  const backendErrorPct =
    offeredLoadRps === 0 ? 0 : round1(Math.max(0, ((offeredLoadRps - goodputRps) / offeredLoadRps) * 100));

  return {
    effectiveCapacityRps,
    amplificationFactor: Math.round((offeredLoadRps / userRps) * 100) / 100,
    offeredLoadRps,
    goodputRps,
    droppedLocalRps,
    backendErrorPct,
    utilizationPct: Math.round((offeredLoadRps / effectiveCapacityRps) * 100),
    circuitOpen: false,
    collapsing: false,
  };
}
