import { useEffect, useMemo, useState, useCallback } from "react";
import { fetchHoldings, fetchCapitalGains } from "../api/mockApi";
import { applyHarvesting, realisedGains } from "../utils/calculations";

export function useHarvesting() {
  const [holdings, setHoldings] = useState([]);
  const [baseCapitalGains, setBaseCapitalGains] = useState(null);
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [status, setStatus] = useState("loading"); // loading | ready | error

  const load = useCallback(() => {
    setStatus("loading");
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([holdingsRes, gainsRes]) => {
        setHoldings(holdingsRes);
        setBaseCapitalGains(gainsRes);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggleHolding = useCallback((id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    setSelectedIds((prev) => {
      if (prev.size === holdings.length) return new Set();
      return new Set(holdings.map((h) => h.id));
    });
  }, [holdings]);

  const afterCapitalGains = useMemo(() => {
    if (!baseCapitalGains) return null;
    return applyHarvesting(baseCapitalGains, holdings, selectedIds);
  }, [baseCapitalGains, holdings, selectedIds]);

  const preRealised = baseCapitalGains ? realisedGains(baseCapitalGains) : 0;
  const afterRealised = afterCapitalGains ? realisedGains(afterCapitalGains) : 0;
  const savings = preRealised - afterRealised;

  return {
    holdings,
    baseCapitalGains,
    afterCapitalGains,
    selectedIds,
    toggleHolding,
    toggleAll,
    status,
    retry: load,
    preRealised,
    afterRealised,
    savings,
  };
}
