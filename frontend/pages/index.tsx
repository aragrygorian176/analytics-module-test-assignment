import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/analytics/summary?from=2025-01-01&to=2025-01-31")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h1>Analytics Dashboard</h1>
      <p>Total Events: {data.totalEvents}</p>
      <p>Unique Users: {data.uniqueUsers}</p>
    </div>
  );
}
