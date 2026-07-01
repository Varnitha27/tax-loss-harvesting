import { useHarvesting } from "./hooks/useHarvesting";
import CapitalGainsCard from "./components/CapitalGainsCard";
import HoldingsTable from "./components/HoldingsTable";
import { LoadingState, ErrorState } from "./components/StatusStates";

export default function App() {
  const {
    holdings,
    baseCapitalGains,
    afterCapitalGains,
    selectedIds,
    toggleHolding,
    toggleAll,
    status,
    retry,
    preRealised,
    afterRealised,
    savings,
  } = useHarvesting();

  return (
    <div className="min-h-screen bg-[#F6F7FA]">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="mb-9">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-harvest-blue">
            KoinX · Tax tools
          </p>
          <h1 className="mt-2 font-display text-[28px] leading-tight text-ink-950 sm:text-[34px]">
            Tax loss harvesting
          </h1>
          <p className="mt-2 max-w-lg text-[15px] text-ink-700/60">
            Select underperforming holdings below and watch your realised capital gains — and
            your tax bill — drop in real time.
          </p>
        </header>

        {status === "loading" && <LoadingState />}
        {status === "error" && <ErrorState onRetry={retry} />}

        {status === "ready" && (
          <div className="flex flex-col gap-5">
            <div className="grid gap-5 lg:grid-cols-2">
              <CapitalGainsCard
                variant="pre"
                subtitle="Before harvesting"
                title="Pre-harvesting gains"
                capitalGains={baseCapitalGains}
                realised={preRealised}
              />
              <CapitalGainsCard
                variant="after"
                subtitle="After harvesting"
                title="After-harvesting gains"
                capitalGains={afterCapitalGains}
                realised={afterRealised}
                savings={savings}
                selectedCount={selectedIds.size}
              />
            </div>

            <HoldingsTable
              holdings={holdings}
              selectedIds={selectedIds}
              onToggle={toggleHolding}
              onToggleAll={toggleAll}
            />
          </div>
        )}
      </div>
    </div>
  );
}
