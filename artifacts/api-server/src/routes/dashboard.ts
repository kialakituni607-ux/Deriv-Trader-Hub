import { Router, type IRouter, type Request, type Response } from "express";
import { db } from "@workspace/db";
import { tradesTable, usersTable } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";
import { randomUUID } from "crypto";

const router: IRouter = Router();

router.get("/stats", async (req: Request, res: Response) => {
  const session = (req as any).session;
  const loginid = session?.user?.loginid;

  if (!loginid) {
    res.json({
      totalTrades: 0,
      wonTrades: 0,
      lostTrades: 0,
      totalStake: 0,
      totalPayout: 0,
      totalProfitLoss: 0,
      winRate: 0,
      currency: "USD",
      numberOfRuns: 0,
    });
    return;
  }

  try {
    const trades = await db.select().from(tradesTable).where(eq(tradesTable.loginid, loginid));
    const user = await db.select().from(usersTable).where(eq(usersTable.loginid, loginid)).limit(1);

    const wonTrades = trades.filter((t) => t.result === "won").length;
    const lostTrades = trades.filter((t) => t.result === "lost").length;
    const totalStake = trades.reduce((sum, t) => sum + Number(t.stake), 0);
    const totalPayout = trades.reduce((sum, t) => sum + Number(t.payout), 0);
    const totalProfitLoss = trades.reduce((sum, t) => sum + Number(t.profitLoss), 0);
    const winRate = trades.length > 0 ? (wonTrades / trades.length) * 100 : 0;

    res.json({
      totalTrades: trades.length,
      wonTrades,
      lostTrades,
      totalStake: parseFloat(totalStake.toFixed(2)),
      totalPayout: parseFloat(totalPayout.toFixed(2)),
      totalProfitLoss: parseFloat(totalProfitLoss.toFixed(2)),
      winRate: parseFloat(winRate.toFixed(2)),
      currency: user[0]?.currency || "USD",
      numberOfRuns: trades.length,
    });
  } catch (error) {
    req.log.error({ error }, "Dashboard stats error");
    res.json({
      totalTrades: 0,
      wonTrades: 0,
      lostTrades: 0,
      totalStake: 0,
      totalPayout: 0,
      totalProfitLoss: 0,
      winRate: 0,
      currency: "USD",
      numberOfRuns: 0,
    });
  }
});

router.get("/history", async (req: Request, res: Response) => {
  const session = (req as any).session;
  const loginid = session?.user?.loginid;

  if (!loginid) {
    res.json({ trades: [], total: 0 });
    return;
  }

  try {
    const trades = await db
      .select()
      .from(tradesTable)
      .where(eq(tradesTable.loginid, loginid))
      .orderBy(desc(tradesTable.timestamp))
      .limit(50);

    res.json({
      trades: trades.map((t) => ({
        id: t.id,
        symbol: t.symbol,
        type: t.type,
        stake: Number(t.stake),
        payout: Number(t.payout),
        profitLoss: Number(t.profitLoss),
        result: t.result,
        timestamp: t.timestamp,
        duration: t.duration,
      })),
      total: trades.length,
    });
  } catch (error) {
    req.log.error({ error }, "Trade history error");
    res.json({ trades: [], total: 0 });
  }
});

export default router;
