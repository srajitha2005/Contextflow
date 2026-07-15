# API Integration

All API calls are made via the `api/axios.ts` instance which points to `http://localhost:8080`.

Services are divided by domain (e.g., `caseService.ts`, `projectService.ts`). We never use mock data. Missing data is handled via Empty States. Mutations automatically invalidate React Query caches to keep data fresh.