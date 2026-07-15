const fs = require('fs');

const services = {
  'userService': { path: '/users', type: 'User' },
  'organizationService': { path: '/organizations', type: 'Organization' },
  'teamService': { path: '/teams', type: 'Team' },
  'projectService': { path: '/projects', type: 'Project' },
  'engineeringCaseService': { path: '/cases', type: 'EngineeringCase' },
  'commentService': { path: '/comments', type: 'Comment' },
  'notificationService': { path: '/notifications', type: 'Notification' },
  'timelineService': { path: '/timeline-events', type: 'TimelineEvent' },
};

Object.keys(services).forEach(key => {
  const { path, type } = services[key];
  const content = `import api from '../api/axios';
import { ${type} } from '../types';

export const ${key} = {
  getAll: async (): Promise<${type}[]> => {
    const response = await api.get('${path}');
    return response.data;
  },
  getById: async (id: number): Promise<${type}> => {
    const response = await api.get(\`${path}/\${id}\`);
    return response.data;
  },
  create: async (data: Partial<${type}>): Promise<${type}> => {
    const response = await api.post('${path}', data);
    return response.data;
  },
  update: async (id: number, data: Partial<${type}>): Promise<${type}> => {
    const response = await api.put(\`${path}/\${id}\`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(\`${path}/\${id}\`);
  },
};
`;
  fs.writeFileSync(`D:/Contextflow-AI/contextflow-frontend/src/services/${key}.ts`, content);
});

// Custom ones
fs.writeFileSync('D:/Contextflow-AI/contextflow-frontend/src/services/analyticsService.ts', `import api from '../api/axios';
import { AnalyticsData } from '../types';

export const analyticsService = {
  getAnalytics: async (): Promise<AnalyticsData> => {
    const response = await api.get('/analytics');
    return response.data;
  },
};
`);

fs.writeFileSync('D:/Contextflow-AI/contextflow-frontend/src/services/reportService.ts', `import api from '../api/axios';

export const reportService = {
  downloadCsv: (type: 'cases' | 'projects' | 'teams' | 'users' | 'organizations') => {
    window.location.href = \`http://localhost:8080/api/reports/\${type}/export\`;
  }
};
`);

fs.writeFileSync('D:/Contextflow-AI/contextflow-frontend/src/services/settingsService.ts', `import api from '../api/axios';
import { UserSettings, WorkspaceSettings } from '../types';

export const settingsService = {
  getUserSettings: async (userId: number): Promise<UserSettings> => {
    const response = await api.get(\`/settings/user/\${userId}\`);
    return response.data;
  },
  updateUserSettings: async (userId: number, data: Partial<UserSettings>): Promise<UserSettings> => {
    const response = await api.put(\`/settings/user/\${userId}\`, data);
    return response.data;
  },
  getWorkspaceSettings: async (orgId: number): Promise<WorkspaceSettings> => {
    const response = await api.get(\`/settings/workspace/\${orgId}\`);
    return response.data;
  },
  updateWorkspaceSettings: async (orgId: number, data: Partial<WorkspaceSettings>): Promise<WorkspaceSettings> => {
    const response = await api.put(\`/settings/workspace/\${orgId}\`, data);
    return response.data;
  }
};
`);

fs.writeFileSync('D:/Contextflow-AI/contextflow-frontend/src/services/dashboardService.ts', `import api from '../api/axios';

export const dashboardService = {
  getStats: async (): Promise<any> => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },
  getActivity: async (): Promise<any> => {
    const response = await api.get('/dashboard/activity');
    return response.data;
  }
};
`);

fs.writeFileSync('D:/Contextflow-AI/contextflow-frontend/src/services/searchService.ts', `import api from '../api/axios';

export const searchService = {
  search: async (query: string): Promise<any> => {
    const response = await api.get(\`/search?q=\${encodeURIComponent(query)}\`);
    return response.data;
  }
};
`);

fs.writeFileSync('D:/Contextflow-AI/contextflow-frontend/src/services/caseContextService.ts', `import api from '../api/axios';
import { CaseContext } from '../types';

export const caseContextService = {
  getByCaseId: async (caseId: number): Promise<CaseContext[]> => {
    const response = await api.get(\`/cases/\${caseId}/context\`);
    return response.data;
  },
  create: async (caseId: number, data: Partial<CaseContext>): Promise<CaseContext> => {
    const response = await api.post(\`/cases/\${caseId}/context\`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(\`/context/\${id}\`);
  }
};
`);
