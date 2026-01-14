
import { db } from "./db";
import { games, cards, cases, type Game, type Card, type Case } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createGame(gameState: any): Promise<Game>;
  getGame(id: number): Promise<Game | undefined>;
  updateGame(id: number, gameState: any, isOver: boolean, result?: string): Promise<Game>;
  getAllCards(): Promise<Card[]>;
  getAllCases(): Promise<Case[]>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createGame(gameState: any): Promise<Game> {
    const [game] = await db.insert(games).values({
      gameState,
      isOver: false
    }).returning();
    return game;
  }

  async getGame(id: number): Promise<Game | undefined> {
    const [game] = await db.select().from(games).where(eq(games.id, id));
    return game;
  }

  async updateGame(id: number, gameState: any, isOver: boolean, result?: string): Promise<Game> {
    const [game] = await db.update(games)
      .set({ gameState, isOver, result })
      .where(eq(games.id, id))
      .returning();
    return game;
  }

  async getAllCards(): Promise<Card[]> {
    return await db.select().from(cards);
  }

  async getAllCases(): Promise<Case[]> {
    return await db.select().from(cases);
  }

  async seedData(): Promise<void> {
    const existingCards = await this.getAllCards();
    if (existingCards.length === 0) {
      // Seed Cards
      await db.insert(cards).values([
        { content: "Apologize profusely", tag: "polite" },
        { content: "Restart the server", tag: "tech" },
        { content: "Blame the intern", tag: "blame" },
        { content: "Offer a discount", tag: "money" },
        { content: "Write a unit test", tag: "code" },
        { content: "Call the manager", tag: "escalate" },
        { content: "Ignore it", tag: "ignore" },
        { content: "Buy pizza", tag: "food" },
        { content: "Deploy on Friday", tag: "chaos" },
        { content: "Update documentation", tag: "docs" },
      ]);

      // Seed Cases (matching tags)
      await db.insert(cases).values([
        { content: "Customer is angry about a bug.", tag: "polite" },
        { content: "Website is 500 erroring.", tag: "tech" },
        { content: "Who broke the build?", tag: "blame" },
        { content: "Subscription renewal failed.", tag: "money" },
        { content: "Feature keeps breaking.", tag: "code" },
        { content: "Client demands impossible feature.", tag: "escalate" },
        { content: "Minor CSS glich reported.", tag: "ignore" },
        { content: "Team morale is low.", tag: "food" },
        { content: "Need excitement in life.", tag: "chaos" },
        { content: "New dev doesn't know setup.", tag: "docs" },
      ]);
    }
  }
}

export const storage = new DatabaseStorage();
