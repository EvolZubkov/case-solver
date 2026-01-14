
import { z } from 'zod';
import { games, cards, cases } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
};

export const api = {
  game: {
    start: {
      method: 'POST' as const,
      path: '/api/game/start',
      responses: {
        200: z.custom<typeof games.$inferSelect>(),
      },
    },
    move: {
      method: 'POST' as const,
      path: '/api/game/move',
      input: z.object({
        gameId: z.number(),
        cardId: z.number(),
      }),
      responses: {
        200: z.object({
          success: z.boolean(),
          game: z.custom<typeof games.$inferSelect>(),
          message: z.string(),
        }),
        404: errorSchemas.notFound,
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/game/:id',
      responses: {
        200: z.custom<typeof games.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
