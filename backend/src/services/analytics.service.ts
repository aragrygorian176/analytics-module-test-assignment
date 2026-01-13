import { redis } from "../config/redis";
import { getAnalyticsSummary } from "../repositories/analytics.repository";

const CACHE_TTL = 60;

export async function fetchAnalyticsSummary(from: string, to: string) {
  const cacheKey = `analytics:${from}:${to}`;
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const data = await getAnalyticsSummary(from, to);
  await redis.set(cacheKey, JSON.stringify(data), "EX", CACHE_TTL);
  return data;
}
