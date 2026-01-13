import { db } from "../config/db";

export async function getAnalyticsSummary(from: string, to: string) {
  const total = await db.query(
    "SELECT COUNT(*) FROM events WHERE created_at BETWEEN $1 AND $2",
    [from, to]
  );

  const users = await db.query(
    "SELECT COUNT(DISTINCT user_id) FROM events WHERE created_at BETWEEN $1 AND $2",
    [from, to]
  );

  const grouped = await db.query(
    "SELECT event_type, COUNT(*) FROM events WHERE created_at BETWEEN $1 AND $2 GROUP BY event_type",
    [from, to]
  );

  return {
    totalEvents: Number(total.rows[0].count),
    uniqueUsers: Number(users.rows[0].count),
    eventsByType: grouped.rows
  };
}
