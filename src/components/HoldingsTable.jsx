import { useMemo, useState } from "react";
import { amountToSell, formatINR } from "../utils/calculations";

const VISIBLE_ROWS = 5;

function GainCell({ value }) {
  const tone = value > 0 ? "text-harvest-mint" : value < 0 ? "text-harvest-coral" : "text-ink-700/60";
  return (
    <span className={`font-mono font-tabular text-[13px] ${tone}`}>
      {value === 0 ? "—" : formatINR(value, { showSign: true })}
    </span>
  );
}

export default function HoldingsTable({ holdings, selectedIds, onToggle, onToggleAll }) {
  const [expanded, setExpanded] = useState(false);

  // Surface the biggest loss-makers first — they're the ones worth harvesting.
  const sorted = useMemo(
    () => [...holdings].sort((a, b) => a.stcg + a.ltcg - (b.stcg + b.ltcg)),
    [holdings]
  );

  const visible = expanded ? sorted : sorted.slice(0, VISIBLE_ROWS);
  const allSelected = holdings.length > 0 && selectedIds.size === holdings.length;
  const someSelected = selectedIds.size > 0 && !allSelected;

  return (
    <div className="rounded-xl2 border border-black/[0.06] bg-white">
      <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4">
        <h3 className="font-display text-lg text-ink-950">Your holdings</h3>
        <p className="text-[13px] text-ink-700/50">
          {selectedIds.size} of {holdings.length} selected for harvesting
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-black/[0.06] text-[11px] uppercase tracking-wider text-ink-700/45">
              <th className="w-10 py-3 pl-6 pr-2">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => el && (el.indeterminate = someSelected)}
                  onChange={onToggleAll}
                  aria-label="Select all holdings"
                  className="h-4 w-4 accent-harvest-blue"
                />
              </th>
              <th className="py-3 pr-4 font-medium">Asset</th>
              <th className="py-3 pr-4 font-medium">Holdings</th>
              <th className="py-3 pr-4 font-medium">Avg buy price</th>
              <th className="py-3 pr-4 font-medium">Current price</th>
              <th className="py-3 pr-4 font-medium">Short-term gain</th>
              <th className="py-3 pr-4 font-medium">Long-term gain</th>
              <th className="py-3 pr-6 font-medium">Amount to sell</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((h) => {
              const checked = selectedIds.has(h.id);
              return (
                <tr
                  key={h.id}
                  onClick={() => onToggle(h.id)}
                  className={`cursor-pointer border-b border-black/[0.04] text-[13px] transition-colors last:border-0 ${
                    checked ? "bg-harvest-blue/[0.05]" : "hover:bg-black/[0.015]"
                  }`}
                >
                  <td className="py-3 pl-6 pr-2" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggle(h.id)}
                      aria-label={`Select ${h.asset}`}
                      className="h-4 w-4 accent-harvest-blue"
                    />
                  </td>
                  <td className="py-3 pr-4">
                    <div className="font-medium text-ink-950">{h.asset}</div>
                    <div className="text-[11px] text-ink-700/45">{h.symbol}</div>
                  </td>
                  <td className="py-3 pr-4 font-mono font-tabular text-ink-700/80">
                    {h.holdings}
                  </td>
                  <td className="py-3 pr-4 font-mono font-tabular text-ink-700/80">
                    {formatINR(h.avgBuyPrice)}
                  </td>
                  <td className="py-3 pr-4 font-mono font-tabular text-ink-700/80">
                    {formatINR(h.currentPrice)}
                  </td>
                  <td className="py-3 pr-4">
                    <GainCell value={h.stcg} />
                  </td>
                  <td className="py-3 pr-4">
                    <GainCell value={h.ltcg} />
                  </td>
                  <td className="py-3 pr-6 font-mono font-tabular text-ink-950">
                    {checked ? formatINR(amountToSell(h)) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {holdings.length > VISIBLE_ROWS && (
        <div className="border-t border-black/[0.06] px-6 py-3">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="text-[13px] font-medium text-harvest-blue hover:text-harvest-blueDeep"
          >
            {expanded ? "Show less" : `View all ${holdings.length} holdings`}
          </button>
        </div>
      )}
    </div>
  );
}
