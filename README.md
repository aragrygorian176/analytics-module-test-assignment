```md
# Analytics Module

## Overview

This repository contains a small analytics module designed to simulate a real feature of a high-performance analytics platform.

The goal of this assignment is to demonstrate:
- Backend analytics aggregation
- Caching strategies
- Frontend data visualization
- Scalability and architectural thinking

---

## Tech Stack

### Backend
- Node.js
- TypeScript
- Express
- PostgreSQL
- Redis

### Frontend
- React / Next.js

### Infrastructure
- Docker
- Docker Compose

---

## Features

- REST API for analytics summary
- Time-range filtering
- SQL-level aggregation
- Redis caching
- Simple analytics dashboard UI
- Fully dockerized setup

---

## API Specification

### Endpoint

```

GET /api/analytics/summary

```

### Query Parameters

| Name | Type | Description |
|----|----|----|
| from | string (ISO date) | Start of time range |
| to | string (ISO date) | End of time range |

### Example

```

GET /api/analytics/summary?from=2026-01-01&to=2026-01-12

````

### Response

```json
{
  "totalEvents": 1200,
  "uniqueUsers": 350,
  "eventsByType": [
    { "event_type": "click", "count": 600 },
    { "event_type": "view", "count": 450 },
    { "event_type": "purchase", "count": 150 }
  ]
}
````

---

## Quick Start

### Prerequisites

* Docker (v20+)
* Docker Compose (v2+)

Verify installation:

```bash
docker --version
docker compose version
```

---

### Start the Application

From the project root:

```bash
docker compose up --build
```

This starts:

* PostgreSQL
* Redis
* Backend API
* Frontend dashboard

---

### Access the Services

| Service            | URL                                            |
| ------------------ | ---------------------------------------------- |
| Frontend Dashboard | [http://localhost:3000](http://localhost:3000) |
| Backend API        | [http://localhost:3001](http://localhost:3001) |
| PostgreSQL         | localhost:5432                                 |
| Redis              | localhost:6379                                 |

---

### Insert Sample Data (As an option & for a demo purpose) 

Connect to PostgreSQL:

```bash
docker exec -it analytics-db psql -U postgres -d analytics
```

Insert demo events:

```sql
INSERT INTO events (user_id, event_type)
SELECT gen_random_uuid(),
       (ARRAY['click','view','purchase'])[floor(random()*3)+1]
FROM generate_series(1, 1000);
```

Refresh the dashboard to see data.

---

## Project Structure

```
analytics-module/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── routes/
│   │   └── config/
│   ├── migrations/
│   └── Dockerfile
├── frontend/
│   ├── pages/
│   ├── components/
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## Architectural Decisions

### Backend

* **Node.js + TypeScript**

  * Type safety and long-term maintainability
* **Layered architecture**

  * Controller → Service → Repository
  * Clear separation of concerns
* **PostgreSQL**

  * Reliable aggregation and indexing
  * Strong consistency guarantees
* **Redis (cache-aside pattern)**

  * Reduces database load
  * Improves response times for repeated queries

### Frontend

* **Next.js**

  * Production-ready React framework
  * Clean routing and API proxying
* **Simple component structure**

  * Focus on data flow, loading, and error states

---

## Scalability Under High Traffic

* Stateless backend to horizontal scaling
* Redis caching prevents repeated heavy aggregation queries
* SQL-level aggregation avoids loading raw events into application memory
* Dockerized services to Kubernetes-ready

---

## Handling Millions of Events per Day

For production-scale usage:

1. **Time-based table partitioning**

   * Daily or monthly partitions
   * Faster scans and maintenance

2. **Pre-aggregated tables**

   * Hourly/daily rollups
   * API reads from aggregated data instead of raw events

3. **Asynchronous ingestion**

   * Kafka / RabbitMQ for event ingestion
   * Decouples write traffic from analytics reads

4. **Cold storage**

   * Archive old raw events to object storage or data warehouse

---

## Real-Time Updates

To support real-time dashboards:

* Event ingestion via message broker
* Redis counters for live aggregation
* WebSockets or Server-Sent Events (SSE) for pushing updates
* Periodic persistence of counters to PostgreSQL

This avoids querying the database for every live update.

---

## API Versioning Strategy

Versioning via URL prefix:

```
/api/v1/analytics/summary
/api/v2/analytics/summary
```

Benefits:

* Backward compatibility
* Safe evolution of response formats
* Independent deprecation cycles

---

## Cache Invalidation Strategy

* TTL-based cache expiration
* Time-range–specific cache keys
* Optional explicit invalidation on event ingestion
* Versioned cache keys for breaking changes

---

## Future Improvements

* Unit and integration tests (Jest)
* Authentication and role-based access control
* Real charting (Chart.js)
* Streaming ingestion pipeline
* Monitoring and observability
* CI/CD pipeline
* OpenAPI (Swagger) documentation

---
