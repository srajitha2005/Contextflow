const fs = require('fs');
const path = require('path');

const docs = {
  'README.md': `# ContextFlow Frontend\n\nContextFlow is an Engineering Knowledge Management Platform.\n\n## Quick Start\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\n## Tech Stack\n- React + Vite + TypeScript\n- Tailwind CSS (v4)\n- React Query\n- Axios\n- Framer Motion\n\nRefer to the various guide markdown files for more information.`,
  'FRONTEND_ARCHITECTURE.md': `# Frontend Architecture\n\nThe frontend follows a feature-based architecture mirroring the backend's layered structure:\n- **Services**: API interaction layer (Axios)\n- **Contexts**: Global state (Theme, Auth)\n- **Components**: Reusable UI elements\n- **Pages**: Route-level components\n\nWe use React Query for server state management to ensure consistency with the backend single source of truth.`,
  'API_INTEGRATION.md': `# API Integration\n\nAll API calls are made via the \`api/axios.ts\` instance which points to \`http://localhost:8080\`.\n\nServices are divided by domain (e.g., \`caseService.ts\`, \`projectService.ts\`). We never use mock data. Missing data is handled via Empty States. Mutations automatically invalidate React Query caches to keep data fresh.`,
  'COMPONENT_GUIDE.md': `# Component Guide\n\nWe utilize a custom UI library built with Tailwind CSS, similar to shadcn/ui. \n\n## Core Components\n- \`Button\`: Variants include default, destructive, outline, ghost.\n- \`Card\`: Used for layout containers with Header, Content, Footer.\n- \`Badge\`: Status and Priority indicators.\n- \`EmptyState\`: Standardized fallback for empty datasets.`,
  'THEME_GUIDE.md': `# Theme Guide\n\nThe application uses a custom Enterprise Palette:\n- **Primary**: Emerald\n- **Secondary**: Slate\n- **Accent**: Indigo\n\nTheme switching (Light/Dark) is handled via CSS variables and the \`ThemeContext\`. Preferences are saved to \`localStorage\`.`,
  'PROJECT_STRUCTURE.md': `# Project Structure\n\n\`\`\`\nsrc/\n├── api/         # Axios config\n├── components/  # Reusable UI components\n├── contexts/    # Global contexts (Theme, Auth)\n├── layouts/     # Structural layouts (Sidebar, TopNav)\n├── pages/       # Route pages\n├── services/    # API domain services\n├── types/       # TypeScript interfaces\n└── utils/       # Helpers\n\`\`\`\n`,
  'SETUP_GUIDE.md': `# Setup Guide\n\n1. Ensure the Spring Boot backend is running at \`http://localhost:8080\`.\n2. In the frontend directory, run \`npm install\`.\n3. Run \`npm run dev\`.\n4. Access the app at \`http://localhost:5173\`.`,
  'CONTRIBUTING.md': `# Contributing\n\n- Ensure no mock data is introduced.\n- Use React Query for all data fetching.\n- Respect the Tailwind design system.\n- Ensure strict TypeScript typing for all API responses.`,
  'PROJECT_BLUEPRINT.md': `# Project Blueprint\n\nContextFlow Frontend Blueprint outlining the connection between React views and the Spring Boot APIs.`,
  'DATABASE_MAPPING.md': `# Database Mapping\n\nThe frontend types strictly map to the MySQL Database Entities exposed by Spring Boot via REST. Refer to \`src/types/index.ts\` for exact field mappings.`,
  'ROUTING_GUIDE.md': `# Routing Guide\n\nReact Router is used. Routes are defined in \`src/App.tsx\`.\n\n- \`/\` -> Dashboard\n- \`/cases\` -> Cases List\n- \`/cases/:id\` -> Case Details\n- \`/projects\` -> Projects List`,
  'DEPLOYMENT_GUIDE.md': `# Deployment Guide\n\nTo deploy:\n\`\`\`bash\nnpm run build\n\`\`\`\nDeploy the \`dist\` folder to Vercel, Netlify, or Nginx. Ensure the backend URL is set via environment variables for production.`
};

for (const [filename, content] of Object.entries(docs)) {
  fs.writeFileSync(path.join(__dirname, filename), content);
}
console.log('Documentation generated.');
