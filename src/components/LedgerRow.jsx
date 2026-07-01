export default function LedgerRow({ label, value, tone = "default", strong = false, size = "sm" }) {
  const toneClass =
    tone === "positive"
      ? "text-harvest-mint"
      : tone === "negative"
      ? "text-harvest-coral"
      : "text-current";

  return (
    <div className={`ledger-row ${strong ? "text-base" : size === "sm" ? "text-[13px]" : "text-sm"}`}>
      <span className={strong ? "font-medium" : "opacity-70"}>{label}</span>
      <span className="leader" aria-hidden="true" />
      <span className={`font-mono font-tabular ${toneClass} ${strong ? "font-semibold" : ""}`}>
        {value}
      </span>
    </div>
  );
}
