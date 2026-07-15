const fs = require('fs');

fs.writeFileSync('D:/Contextflow-AI/contextflow-frontend/src/services/timelineService.ts', `import api from '../api/axios';
import { TimelineEvent } from '../types';

export const timelineService = {
  getAll: async (): Promise<TimelineEvent[]> => {
    const response = await api.get('/timeline-events');
    return response.data;
  },
  getByCaseId: async (caseId: number): Promise<TimelineEvent[]> => {
    const response = await api.get(\`/timeline-events/case/\${caseId}\`);
    return response.data;
  },
  getById: async (id: number): Promise<TimelineEvent> => {
    const response = await api.get(\`/timeline-events/\${id}\`);
    return response.data;
  },
  create: async (data: Partial<TimelineEvent>): Promise<TimelineEvent> => {
    const response = await api.post('/timeline-events', data);
    return response.data;
  },
  update: async (id: number, data: Partial<TimelineEvent>): Promise<TimelineEvent> => {
    const response = await api.put(\`/timeline-events/\${id}\`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(\`/timeline-events/\${id}\`);
  },
};
`);

fs.writeFileSync('D:/Contextflow-AI/contextflow-frontend/src/services/commentService.ts', `import api from '../api/axios';
import { Comment } from '../types';

export const commentService = {
  getAll: async (): Promise<Comment[]> => {
    const response = await api.get('/comments');
    return response.data;
  },
  getByCaseId: async (caseId: number): Promise<Comment[]> => {
    const response = await api.get(\`/comments/case/\${caseId}\`);
    return response.data;
  },
  getById: async (id: number): Promise<Comment> => {
    const response = await api.get(\`/comments/\${id}\`);
    return response.data;
  },
  create: async (data: Partial<Comment>): Promise<Comment> => {
    const response = await api.post('/comments', data);
    return response.data;
  },
  update: async (id: number, data: Partial<Comment>): Promise<Comment> => {
    const response = await api.put(\`/comments/\${id}\`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(\`/comments/\${id}\`);
  },
};
`);

fs.writeFileSync('D:/Contextflow-AI/contextflow-frontend/src/services/dashboardService.ts', `import api from '../api/axios';

export const dashboardService = {
  getMetrics: async (): Promise<any> => {
    const response = await api.get('/dashboard/metrics');
    return response.data;
  },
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
    const response = await api.get(\`/cases/search?q=\${encodeURIComponent(query)}\`);
    return response.data;
  },
  searchByTitle: async (query: string): Promise<any> => {
    const response = await api.get(\`/cases/search/title?title=\${encodeURIComponent(query)}\`);
    return response.data;
  },
  searchByStatus: async (status: string): Promise<any> => {
    const response = await api.get(\`/cases/search/status?status=\${status}\`);
    return response.data;
  },
  searchByPriority: async (priority: string): Promise<any> => {
    const response = await api.get(\`/cases/search/priority?priority=\${priority}\`);
    return response.data;
  }
};
`);
