import LedgerRow from "./LedgerRow";
import { netGains, formatINR } from "../utils/calculations";

const VARIANT_STYLES = {
  pre: {
    wrapper: "bg-ink-950 text-harvest-sand",
    eyebrow: "text-white/40",
    stamp: "border-white/15 text-white/50",
  },
  after: {
    wrapper: "bg-gradient-to-br from-harvest-blue to-harvest-blueDeep text-white",
    eyebrow: "text-white/60",
    stamp: "border-white/25 text-white/70",
  },
};

export default function CapitalGainsCard({
  variant,
  title,
  subtitle,
  capitalGains,
  realised,
  savings,
  selectedCount,
}) {
  const styles = VARIANT_STYLES[variant];
  const netST = netGains(capitalGains.stcg);
  const netLT = netGains(capitalGains.ltcg);
  const showSavings = variant === "after" && savings > 0;

  return (
    <div
      className={`relative flex flex-col rounded-xl2 p-6 sm:p-7 pb-9 ${styles.wrapper} perforated-edge`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`text-[11px] font-medium uppercase tracking-[0.16em] ${styles.eyebrow}`}>
            {subtitle}
          </p>
          <h2 className="mt-1 font-display text-xl sm:text-2xl">{title}</h2>
        </div>
        {variant === "after" && (
          <span
            className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-mono ${styles.stamp}`}
          >
            {selectedCount} selected
          </span>
        )}
      </div>

      <div className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium uppercase tracking-wider opacity-50">
            Short-term
          </p>
          <LedgerRow label="Profits" value={formatINR(capitalGains.stcg.profits)} />
          <LedgerRow label="Losses" value={formatINR(-capitalGains.stcg.losses)} />
          <LedgerRow
            label="Net short-term gains"
            value={formatINR(netST)}
            tone={netST >= 0 ? "positive" : "negative"}
          />
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-medium uppercase tracking-wider opacity-50">
            Long-term
          </p>
          <LedgerRow label="Profits" value={formatINR(capitalGains.ltcg.profits)} />
          <LedgerRow label="Losses" value={formatINR(-capitalGains.ltcg.losses)} />
          <LedgerRow
            label="Net long-term gains"
            value={formatINR(netLT)}
            tone={netLT >= 0 ? "positive" : "negative"}
          />
        </div>
      </div>

      <div className="mt-6 border-t border-current/15 pt-4">
        <LedgerRow
          label="Realised capital gains"
          value={formatINR(realised)}
          tone={realised >= 0 ? "positive" : "negative"}
          strong
          size="base"
        />
      </div>

      <div
        className={`mt-4 grid transition-all duration-300 ease-out ${
          showSavings ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="flex items-center gap-2 rounded-lg bg-harvest-mint/15 px-3 py-2.5 text-harvest-mint">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 21C7 21 3 17.5 3 12.8C3 9 6 5.5 8 3C8 6 9.5 6.5 11 8C12.5 9.5 13 11 13 12.5C15 11 15.5 9 15.5 7C18 9.5 19.5 12 19.5 14.5C19.5 18.5 16.2 21 12 21Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <p className="font-mono text-[13px] font-medium">
              You're going to save {formatINR(savings)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
