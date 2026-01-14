
import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const cards = pgTable("cards", {
  id: serial("id").primaryKey(),
  content: text("content").notNull(),
  tag: text("tag").notNull(), // Used to match with cases
});

export const cases = pgTable("cases", {
  id: serial("id").primaryKey(),
  content: text("content").notNull(),
  tag: text("tag").notNull(), // Matches card tag
});

export const games = pgTable("games", {
  id: serial("id").primaryKey(),
  gameState: jsonb("game_state").notNull(), // Stores: hand, deck, currentCase, solvedCount
  isOver: boolean("is_over").default(false),
  result: text("result"), // 'win' or 'loss'
});

// === SCHEMAS ===
export const insertCardSchema = createInsertSchema(cards).omit({ id: true });
export const insertCaseSchema = createInsertSchema(cases).omit({ id: true });

// === TYPES ===
export type Card = typeof cards.$inferSelect;
export type Case = typeof cases.$inferSelect;
export type Game = typeof games.$inferSelect;

export interface GameState {
  hand: Card[];
  deck: Card[];
  currentCase: Case | null;
  solvedCount: number;
  message?: string;
}

export type CreateGameResponse = Game;
export type GameMoveRequest = {
  gameId: number;
  cardId: number;
};

export type GameMoveResponse = {
  success: boolean;
  game: Game;
  message: string;
};
