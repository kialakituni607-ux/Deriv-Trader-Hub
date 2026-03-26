import { Router, type IRouter, type Request, type Response } from "express";
import { db } from "@workspace/db";
import { botsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

const router: IRouter = Router();

const BUILTIN_BOTS = [
  {
    id: "lamport-bot",
    name: "Lamport Bot",
    description: "Classic Lamport strategy - doubles stake on loss, resets on win",
    type: "builtin" as const,
    strategy: "lamport",
    isRunning: false,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "speed-bot",
    name: "Speed Bot",
    description: "Fast execution bot optimized for rapid market entry/exit",
    type: "builtin" as const,
    strategy: "speed",
    isRunning: false,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "flipper-bot",
    name: "Flipper Bot",
    description: "Alternates between CALL and PUT on consecutive trades",
    type: "builtin" as const,
    strategy: "flipper",
    isRunning: false,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "accumulator-bot",
    name: "Accumulator Bot",
    description: "Accumulates profits using conservative stake progression",
    type: "builtin" as const,
    strategy: "accumulator",
    isRunning: false,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "ultimate-2026",
    name: "Ultimate 2026 Bot",
    description: "Advanced AI-powered strategy for 2026 market conditions",
    type: "builtin" as const,
    strategy: "ultimate",
    isRunning: false,
    createdAt: new Date("2024-01-01"),
  },
];

router.get("/", async (_req: Request, res: Response) => {
  try {
    const uploadedBots = await db.select().from(botsTable);
    const allBots = [
      ...BUILTIN_BOTS,
      ...uploadedBots.map((b) => ({
        ...b,
        type: b.type as "builtin" | "uploaded",
        createdAt: b.createdAt,
      })),
    ];
    res.json({ bots: allBots });
  } catch (error) {
    res.json({ bots: BUILTIN_BOTS });
  }
});

router.post("/run", async (req: Request, res: Response) => {
  const { botId, symbol, stake, martingale } = req.body;

  if (!botId || !symbol || !stake) {
    res.status(400).json({ success: false, message: "Missing required fields", botId: botId || "" });
    return;
  }

  const uploadedBot = await db.select().from(botsTable).where(eq(botsTable.id, botId)).limit(1);
  if (uploadedBot.length > 0) {
    await db.update(botsTable).set({ isRunning: true }).where(eq(botsTable.id, botId));
  }

  req.log.info({ botId, symbol, stake, martingale }, "Bot started");

  res.json({
    success: true,
    message: `Bot ${botId} started on ${symbol} with stake ${stake}`,
    botId,
  });
});

router.post("/upload", async (req: Request, res: Response) => {
  const { name, description, script } = req.body;

  if (!name || !description || !script) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const id = randomUUID();
  const [newBot] = await db.insert(botsTable).values({
    id,
    name,
    description,
    type: "uploaded",
    strategy: "custom",
    script,
    isRunning: false,
  }).returning();

  res.status(201).json(newBot);
});

export default router;
