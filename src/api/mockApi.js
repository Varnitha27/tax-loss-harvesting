// ---------------------------------------------------------------------------
// Mock data + mock API layer.
// Both endpoints are simulated with a real Promise + setTimeout so the app
// exercises genuine loading/error states, the same way a fetch() call would.
// ---------------------------------------------------------------------------

export const HOLDINGS_RESPONSE = [
  {
    id: "btc",
    asset: "Bitcoin",
    symbol: "BTC",
    holdings: 0.842,
    avgBuyPrice: 5123000,
    currentPrice: 5734200,
    stcg: 18400,
    ltcg: 22100,
  },
  {
    id: "eth",
    asset: "Ethereum",
    symbol: "ETH",
    holdings: 4.15,
    avgBuyPrice: 231500,
    currentPrice: 198700,
    stcg: 500,
    ltcg: -1000,
  },
  {
    id: "sol",
    asset: "Solana",
    symbol: "SOL",
    holdings: 62.3,
    avgBuyPrice: 9800,
    currentPrice: 7120,
    stcg: -16600,
    ltcg: -4200,
  },
  {
    id: "matic",
    asset: "Polygon",
    symbol: "MATIC",
    holdings: 3200,
    avgBuyPrice: 68,
    currentPrice: 41,
    stcg: -9600,
    ltcg: -21100,
  },
  {
    id: "ada",
    asset: "Cardano",
    symbol: "ADA",
    holdings: 5400,
    avgBuyPrice: 34,
    currentPrice: 45,
    stcg: 8900,
    ltcg: 4300,
  },
  {
    id: "dot",
    asset: "Polkadot",
    symbol: "DOT",
    holdings: 410,
    avgBuyPrice: 520,
    currentPrice: 398,
    stcg: -3100,
    ltcg: -14800,
  },
  {
    id: "link",
    asset: "Chainlink",
    symbol: "LINK",
    holdings: 180,
    avgBuyPrice: 1120,
    currentPrice: 1340,
    stcg: 6200,
    ltcg: 11400,
  },
  {
    id: "avax",
    asset: "Avalanche",
    symbol: "AVAX",
    holdings: 95,
    avgBuyPrice: 2450,
    currentPrice: 1890,
    stcg: -7300,
    ltcg: -9900,
  },
];

export const CAPITAL_GAINS_RESPONSE = {
  stcg: { profits: 12800, losses: 9400 },
  ltcg: { profits: 31200, losses: 6100 },
};

const NETWORK_DELAY_MS = 650;
// Flip to true to see the error state in the UI during development.
const SIMULATE_ERROR = false;

function delay(value, ms = NETWORK_DELAY_MS) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SIMULATE_ERROR) {
        reject(new Error("Network request failed"));
      } else {
        resolve(structuredClone(value));
      }
    }, ms);
  });
}

export function fetchHoldings() {
  return delay(HOLDINGS_RESPONSE);
}

export function fetchCapitalGains() {
  return delay(CAPITAL_GAINS_RESPONSE, NETWORK_DELAY_MS + 250);
}
