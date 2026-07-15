import api from '../api/axios';

export const reportService = {
  downloadCsv: (type: 'cases' | 'projects' | 'teams' | 'users' | 'organizations') => {
    window.location.href = `http://localhost:8080/api/reports/${type}/export`;
  }
};
