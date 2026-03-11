import axios from "axios";
import { shortenUrlResponseSchema, type ShortenUrlResponse } from "@/types";

export async function shortenUrl(url: string): Promise<ShortenUrlResponse> {
  const { data } = await axios.post("/api/shorten", { url });
  return shortenUrlResponseSchema.parse(data);
}
