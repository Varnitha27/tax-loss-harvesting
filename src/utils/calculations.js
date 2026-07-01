// ---------------------------------------------------------------------------
// Pure functions — no React, no side effects — so they're trivial to reason
// about and unit test in isolation.
// ---------------------------------------------------------------------------

export function netGains(bucket) {
  return bucket.profits - bucket.losses;
}

export function realisedGains(capitalGains) {
  return netGains(capitalGains.stcg) + netGains(capitalGains.ltcg);
}

/**
 * Starting from the base capital gains figures, fold in every currently
 * selected holding: a positive short/long-term gain is added to that
 * bucket's profits, a negative one is added (as a positive magnitude) to
 * that bucket's losses.
 */
export function applyHarvesting(baseCapitalGains, holdings, selectedIds) {
  const result = {
    stcg: { ...baseCapitalGains.stcg },
    ltcg: { ...baseCapitalGains.ltcg },
  };

  for (const holding of holdings) {
    if (!selectedIds.has(holding.id)) continue;

    if (holding.stcg > 0) {
      result.stcg.profits += holding.stcg;
    } else if (holding.stcg < 0) {
      result.stcg.losses += Math.abs(holding.stcg);
    }

    if (holding.ltcg > 0) {
      result.ltcg.profits += holding.ltcg;
    } else if (holding.ltcg < 0) {
      result.ltcg.losses += Math.abs(holding.ltcg);
    }
  }

  return result;
}

export function amountToSell(holding) {
  return holding.holdings * holding.currentPrice;
}

export function formatINR(value, { showSign = false } = {}) {
  const rounded = Math.round(value);
  const abs = Math.abs(rounded);
  const formatted = abs.toLocaleString("en-IN");
  const sign = rounded < 0 ? "-" : showSign && rounded > 0 ? "+" : "";
  return `${sign}\u20B9${formatted}`;
}

export function formatCompactINR(value) {
  const abs = Math.abs(value);
  if (abs >= 10000000) return `${(value / 10000000).toFixed(2)} Cr`;
  if (abs >= 100000) return `${(value / 100000).toFixed(2)} L`;
  return formatINR(value);
}
