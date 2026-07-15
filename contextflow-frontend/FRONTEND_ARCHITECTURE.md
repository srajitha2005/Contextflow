# Frontend Architecture

The frontend follows a feature-based architecture mirroring the backend's layered structure:
- **Services**: API interaction layer (Axios)
- **Contexts**: Global state (Theme, Auth)
- **Components**: Reusable UI elements
- **Pages**: Route-level components

We use React Query for server state management to ensure consistency with the backend single source of truth.