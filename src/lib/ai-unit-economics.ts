/**
 * Deterministic unit-economics model comparing per-seat vs. hybrid pricing
 * combined with frontier-only vs. tiered AI model routing.
 *
 * Pure module with zero DOM/browser dependencies (tested with node:test).
 */

export type PricingModel = 'per-seat' | 'hybrid-unit';
export type RoutingMode = 'frontier-all' | 'tiered-routing';

export interface AiUnitEconParams {
  pricing: PricingModel;
  routing: RoutingMode;
  seats: number;
  monthlyUnits: number;
  whaleSurgePct: number;
}

export interface AiUnitEconResult {
  effectiveUnits: number;
  revenueBrl: number;
  inferenceCogsBrl: number;
  infraFixedBrl: number;
  totalCogsBrl: number;
  grossProfitBrl: number;
  grossMarginPct: number;
  costPerUnitBrl: number;
  negativeMargin: boolean;
}

export const SEAT_PRICE_BRL = 150;
export const HYBRID_BASE_BRL = 1200;
export const HYBRID_INCLUDED_UNITS = 4000;
export const HYBRID_OVERAGE_UNIT_BRL = 0.22;
export const FRONTIER_UNIT_COST_BRL = 0.30;
export const TIERED_UNIT_COST_BRL = 0.084; // 80% cheap/rules @ R$ 0.03 + 20% frontier @ R$ 0.30
export const FIXED_INFRA_BRL = 180;

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

export function simulateUnitEconomics(params: AiUnitEconParams): AiUnitEconResult {
  const seats = Math.max(1, Math.round(params.seats));
  const baseUnits = Math.max(500, Math.round(params.monthlyUnits));
  const surgePct = Math.max(0, Math.min(100, Math.round(params.whaleSurgePct)));

  const effectiveUnits = Math.round(baseUnits * (1 + surgePct / 100));

  const revenueBrl =
    params.pricing === 'per-seat'
      ? seats * SEAT_PRICE_BRL
      : HYBRID_BASE_BRL + Math.max(0, effectiveUnits - HYBRID_INCLUDED_UNITS) * HYBRID_OVERAGE_UNIT_BRL;

  const costPerUnitBrl =
    params.routing === 'frontier-all' ? FRONTIER_UNIT_COST_BRL : TIERED_UNIT_COST_BRL;

  const inferenceCogsBrl = round2(effectiveUnits * costPerUnitBrl);
  const totalCogsBrl = round2(inferenceCogsBrl + FIXED_INFRA_BRL);
  const grossProfitBrl = round2(revenueBrl - totalCogsBrl);
  const grossMarginPct = revenueBrl > 0 ? round1((grossProfitBrl / revenueBrl) * 100) : 0;

  return {
    effectiveUnits,
    revenueBrl: round2(revenueBrl),
    inferenceCogsBrl,
    infraFixedBrl: FIXED_INFRA_BRL,
    totalCogsBrl,
    grossProfitBrl,
    grossMarginPct,
    costPerUnitBrl,
    negativeMargin: grossProfitBrl < 0,
  };
}
