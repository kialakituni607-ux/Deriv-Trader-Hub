import { Router, type IRouter, type Request, type Response } from "express";
import { randomUUID } from "crypto";

const router: IRouter = Router();

const SYMBOLS = [
  { symbol: "R_100", displayName: "Volatility 100 Index", category: "Synthetic Indices", pip: 0.01, isOpen: true },
  { symbol: "R_75", displayName: "Volatility 75 Index", category: "Synthetic Indices", pip: 0.01, isOpen: true },
  { symbol: "R_50", displayName: "Volatility 50 Index", category: "Synthetic Indices", pip: 0.01, isOpen: true },
  { symbol: "R_25", displayName: "Volatility 25 Index", category: "Synthetic Indices", pip: 0.01, isOpen: true },
  { symbol: "R_10", displayName: "Volatility 10 Index", category: "Synthetic Indices", pip: 0.001, isOpen: true },
  { symbol: "1HZ100V", displayName: "Volatility 100 (1s) Index", category: "Synthetic Indices", pip: 0.01, isOpen: true },
  { symbol: "1HZ75V", displayName: "Volatility 75 (1s) Index", category: "Synthetic Indices", pip: 0.01, isOpen: true },
  { symbol: "WLDAUD", displayName: "AUD Basket", category: "Basket Indices", pip: 0.001, isOpen: true },
  { symbol: "WLDEUR", displayName: "EUR Basket", category: "Basket Indices", pip: 0.001, isOpen: true },
  { symbol: "frxEURUSD", displayName: "EUR/USD", category: "Forex", pip: 0.00001, isOpen: true },
  { symbol: "frxGBPUSD", displayName: "GBP/USD", category: "Forex", pip: 0.00001, isOpen: true },
  { symbol: "frxAUDUSD", displayName: "AUD/USD", category: "Forex", pip: 0.00001, isOpen: true },
];

function generateSignals() {
  const directions: ("CALL" | "PUT")[] = ["CALL", "PUT"];
  const strengths: ("weak" | "moderate" | "strong")[] = ["weak", "moderate", "strong"];
  const durations = ["1 minute", "5 minutes", "15 minutes", "1 hour", "4 hours"];
  const activeSymbols = SYMBOLS.slice(0, 5);

  const signals = activeSymbols.slice(0, Math.floor(Math.random() * 4)).map((s) => ({
    id: randomUUID(),
    symbol: s.symbol,
    direction: directions[Math.floor(Math.random() * 2)],
    strength: strengths[Math.floor(Math.random() * 3)],
    confidence: Math.round(60 + Math.random() * 35),
    duration: durations[Math.floor(Math.random() * durations.length)],
    timestamp: new Date(),
    market: s.displayName,
  }));

  return signals;
}

router.get("/signals", (_req: Request, res: Response) => {
  const signals = generateSignals();
  res.json({
    signals,
    lastUpdated: new Date(),
  });
});

router.get("/markets", (_req: Request, res: Response) => {
  res.json({ markets: SYMBOLS });
});

export default router;
