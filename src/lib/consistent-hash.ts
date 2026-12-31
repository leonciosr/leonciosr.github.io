/**
 * Deterministic simulator comparing key redistribution and load balance when
 * one node drops out (N -> N - 1) across:
 *   - modulo:      hash(key) % N
 *   - ring-single: Consistent Hashing ring with 1 point per node
 *   - ring-vnodes: Consistent Hashing ring with M virtual nodes per node
 *   - rendezvous:  Rendezvous Hashing (Highest Random Weight / HRW)
 *
 * Pure module with zero DOM/browser dependencies (tested with node:test).
 */

export type HashStrategy = 'modulo' | 'ring-single' | 'ring-vnodes' | 'rendezvous';

export interface ConsistentHashParams {
  strategy: HashStrategy;
  nodes: number;
  vnodes: number;
  keys?: number;
}

export interface NodeLoad {
  node: number;
  keys: number;
  sharePct: number;
}

export interface ConsistentHashResult {
  totalKeys: number;
  movedKeys: number;
  movedPct: number;
  idealMovedPct: number;
  maxNodePct: number;
  idealNodePct: number;
  imbalanceRatio: number;
  survivorsAbsorbingOrphans: number;
  survivors: NodeLoad[];
}

export const DEFAULT_KEYS = 1200;

/** 32-bit FNV-1a with Murmur3 fmix32 avalanche finalizer (unsigned). */
export function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x85ebca6b);
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 0xc2b2ae35);
  hash ^= hash >>> 16;
  return hash >>> 0;
}

interface RingEntry {
  pos: number;
  node: number;
}

function buildRing(nodeIds: number[], pointsPerNode: number): RingEntry[] {
  const entries: RingEntry[] = [];
  for (const node of nodeIds) {
    for (let v = 0; v < pointsPerNode; v++) {
      entries.push({ pos: fnv1a32(`node-${node}-vnode-${v}`), node });
    }
  }
  entries.sort((a, b) => a.pos - b.pos || a.node - b.node);
  return entries;
}

function assignRing(keyHash: number, ring: RingEntry[]): number {
  let lo = 0;
  let hi = ring.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (ring[mid].pos < keyHash) lo = mid + 1;
    else hi = mid;
  }
  return ring[lo === ring.length ? 0 : lo].node;
}

function assignRendezvous(keyId: string, nodeIds: number[]): number {
  let bestNode = nodeIds[0];
  let bestScore = -1;
  for (const node of nodeIds) {
    const score = fnv1a32(`${keyId}#node-${node}`);
    if (score > bestScore) {
      bestScore = score;
      bestNode = node;
    }
  }
  return bestNode;
}

function assignAll(
  strategy: HashStrategy,
  nodeIds: number[],
  vnodes: number,
  totalKeys: number,
): number[] {
  const out = new Array<number>(totalKeys);
  if (strategy === 'modulo') {
    for (let i = 0; i < totalKeys; i++) {
      const idx = fnv1a32(`key-${i}`) % nodeIds.length;
      out[i] = nodeIds[idx];
    }
    return out;
  }
  if (strategy === 'rendezvous') {
    for (let i = 0; i < totalKeys; i++) {
      out[i] = assignRendezvous(`key-${i}`, nodeIds);
    }
    return out;
  }
  const points = strategy === 'ring-single' ? 1 : Math.max(1, vnodes);
  const ring = buildRing(nodeIds, points);
  for (let i = 0; i < totalKeys; i++) {
    out[i] = assignRing(fnv1a32(`key-${i}`), ring);
  }
  return out;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

/**
 * Simulates losing the last node (`nodes - 1`) in a cluster of size `nodes`.
 * Returns key churn, survivor load distribution, and imbalance ratio.
 */
export function simulateNodeFailure(params: ConsistentHashParams): ConsistentHashResult {
  const nodes = Math.max(3, Math.min(12, Math.round(params.nodes)));
  const vnodes = Math.max(1, Math.min(256, Math.round(params.vnodes)));
  const totalKeys = Math.max(100, Math.round(params.keys ?? DEFAULT_KEYS));

  const beforeIds = Array.from({ length: nodes }, (_, i) => i);
  const droppedNode = nodes - 1;
  const afterIds = beforeIds.slice(0, -1);

  const before = assignAll(params.strategy, beforeIds, vnodes, totalKeys);
  const after = assignAll(params.strategy, afterIds, vnodes, totalKeys);

  let movedKeys = 0;
  const counts = new Array<number>(afterIds.length).fill(0);
  const absorbedBy = new Set<number>();

  for (let i = 0; i < totalKeys; i++) {
    if (before[i] !== after[i]) movedKeys++;
    if (before[i] === droppedNode) absorbedBy.add(after[i]);
    counts[after[i]]++;
  }

  const maxCount = Math.max(...counts);
  const idealNodePct = 100 / afterIds.length;
  const maxNodePct = (maxCount / totalKeys) * 100;

  return {
    totalKeys,
    movedKeys,
    movedPct: round1((movedKeys / totalKeys) * 100),
    idealMovedPct: round1(100 / nodes),
    maxNodePct: round1(maxNodePct),
    idealNodePct: round1(idealNodePct),
    imbalanceRatio: Math.round((maxNodePct / idealNodePct) * 100) / 100,
    survivorsAbsorbingOrphans: absorbedBy.size,
    survivors: counts.map((count, node) => ({
      node,
      keys: count,
      sharePct: round1((count / totalKeys) * 100),
    })),
  };
}
