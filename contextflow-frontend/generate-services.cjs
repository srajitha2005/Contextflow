const fs = require('fs');
const path = require('path');

const servicesDir = path.join(__dirname, 'src', 'services');
if (!fs.existsSync(servicesDir)) fs.mkdirSync(servicesDir, { recursive: true });

const services = [
  { name: 'dashboard', endpoint: '/api/dashboard', type: 'DashboardMetrics', methods: ['GET'] },
  { name: 'organization', endpoint: '/api/organizations', type: 'Organization', methods: ['GET', 'POST', 'PUT', 'DELETE'] },
  { name: 'team', endpoint: '/api/teams', type: 'Team', methods: ['GET', 'POST', 'PUT', 'DELETE'] },
  { name: 'user', endpoint: '/api/users', type: 'User', methods: ['GET', 'POST', 'PUT', 'DELETE'] },
  { name: 'project', endpoint: '/api/projects', type: 'Project', methods: ['GET', 'POST', 'PUT', 'DELETE'] },
  { name: 'engineeringCase', endpoint: '/api/cases', type: 'EngineeringCase', methods: ['GET', 'POST', 'GET_BY_ID'] },
  { name: 'caseContext', endpoint: '/api/case-context', type: 'CaseContext', methods: ['GET', 'POST', 'PUT', 'DELETE'] },
  { name: 'comment', endpoint: '/api/comments', type: 'Comment', methods: ['GET', 'GET_BY_CASE', 'POST'] },
  { name: 'timeline', endpoint: '/api/timeline', type: 'TimelineEvent', methods: ['GET_BY_CASE'] },
  { name: 'notification', endpoint: '/api/notifications', type: 'Notification', methods: ['GET', 'POST', 'PUT', 'DELETE'] },
];

services.forEach(svc => {
  const capName = svc.name.charAt(0).toUpperCase() + svc.name.slice(1);
  let content = `import api from '../api/axios';\nimport { ${svc.type} } from '../types';\n\nexport const ${svc.name}Service = {\n`;
  
  if (svc.methods.includes('GET')) {
    content += `  getAll: async (): Promise<${svc.type}[]> => {\n    const response = await api.get('${svc.endpoint}');\n    return response.data;\n  },\n`;
  }
  if (svc.name === 'dashboard' && svc.methods.includes('GET')) {
      content = `import api from '../api/axios';\nimport { DashboardMetrics } from '../types';\n\nexport const dashboardService = {\n  getMetrics: async (): Promise<DashboardMetrics> => {\n    const response = await api.get('/api/dashboard');\n    return response.data;\n  }\n};\n`;
  }
  if (svc.methods.includes('GET_BY_ID')) {
    content += `  getById: async (id: number): Promise<${svc.type}> => {\n    const response = await api.get(\`${svc.endpoint}/\${id}\`);\n    return response.data;\n  },\n`;
  }
  if (svc.methods.includes('GET_BY_CASE')) {
    content += `  getByCaseId: async (caseId: number): Promise<${svc.type}[]> => {\n    const response = await api.get(\`${svc.endpoint}${svc.name === 'timeline' ? '' : '/case'}/\${caseId}\`);\n    return response.data;\n  },\n`;
  }
  if (svc.methods.includes('POST')) {
    content += `  create: async (data: Partial<${svc.type}>): Promise<${svc.type}> => {\n    const response = await api.post('${svc.endpoint}', data);\n    return response.data;\n  },\n`;
  }
  if (svc.methods.includes('PUT')) {
    content += `  update: async (id: number, data: Partial<${svc.type}>): Promise<${svc.type}> => {\n    const response = await api.put(\`${svc.endpoint}/\${id}\`, data);\n    return response.data;\n  },\n`;
  }
  if (svc.methods.includes('DELETE')) {
    content += `  delete: async (id: number): Promise<void> => {\n    await api.delete(\`${svc.endpoint}/\${id}\`);\n  },\n`;
  }

  if (svc.name !== 'dashboard') content += `};\n`;
  
  fs.writeFileSync(path.join(servicesDir, `${svc.name}Service.ts`), content);
});

// Search Service
const searchContent = `import api from '../api/axios';
import { EngineeringCase } from '../types';

export const searchService = {
  searchByTitle: async (title: string): Promise<EngineeringCase[]> => {
    const response = await api.get(\`/api/search/title/\${title}\`);
    return response.data;
  },
  searchByStatus: async (status: string): Promise<EngineeringCase[]> => {
    const response = await api.get(\`/api/search/status/\${status}\`);
    return response.data;
  },
  searchByPriority: async (priority: string): Promise<EngineeringCase[]> => {
    const response = await api.get(\`/api/search/priority/\${priority}\`);
    return response.data;
  }
};
`;
fs.writeFileSync(path.join(servicesDir, 'searchService.ts'), searchContent);

console.log('Services generated.');
