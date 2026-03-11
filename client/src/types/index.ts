import { z } from "zod/v4";

export const shortenUrlResponseSchema = z.object({
  shortCode: z.string(),
  shortUrl: z.url(),
  originalUrl: z.url(),
  createdAt: z.string(),
  expiresAt: z.string().nullable(),
});

export type ShortenUrlResponse = z.infer<typeof shortenUrlResponseSchema>;

export const urlInputSchema = z.object({
  url: z.url("Please enter a valid URL"),
});
