import { pgTable, text, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const tradesTable = pgTable("trades", {
  id: text("id").primaryKey(),
  loginid: text("loginid").notNull(),
  symbol: text("symbol").notNull(),
  type: text("type").notNull(),
  stake: numeric("stake", { precision: 18, scale: 2 }).notNull(),
  payout: numeric("payout", { precision: 18, scale: 2 }).notNull().default("0"),
  profitLoss: numeric("profit_loss", { precision: 18, scale: 2 }).notNull().default("0"),
  result: text("result").notNull().default("pending"),
  duration: text("duration").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertTradeSchema = createInsertSchema(tradesTable);
export type InsertTrade = z.infer<typeof insertTradeSchema>;
export type Trade = typeof tradesTable.$inferSelect;
