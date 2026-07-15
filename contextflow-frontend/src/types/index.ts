export interface Organization {
  organizationId: number;
  name: string;
  description: string;
  projectCount?: number;
  memberCount?: number;
  createdAt: string;
}

export interface Team {
  teamId: number;
  name: string;
  organizationId?: number;
  organizationName?: string;
  organization?: Organization;
  memberCount?: number;
  projectCount?: number;
  velocity?: number;
  createdAt: string;
}

export interface User {
  userId: number;
  name: string;
  email: string;
  password?: string;
  role: string;
  team?: Team;
  createdAt: string;
}

export interface Project {
  projectId: number;
  name: string;
  description: string;
  organization: Organization;
  createdAt: string;
}

export interface EngineeringCase {
  caseId: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  project: Project;
  user: User;
  createdAt: string;
}

export interface CaseContext {
  contextId: number;
  engineeringCase: EngineeringCase;
  problemStatement: string;
  symptoms: string;
  investigation: string;
  failedAttempts: string;
  rootCause: string;
  resolution: string;
  lessonsLearned: string;
  knownRisks: string;
  pendingWork: string;
  createdAt: string;
  updatedAt: string;
}

export interface TimelineEvent {
  eventId: number;
  eventType: string;
  description: string;
  engineeringCase: EngineeringCase;
  user: User;
  createdAt: string;
}

export interface Comment {
  commentId: number;
  content: string;
  engineeringCase: EngineeringCase;
  user: User;
  createdAt: string;
}

export interface Notification {
  notificationId: number;
  title: string;
  message: string;
  isRead: boolean;
  user: User;
  createdAt: string;
}

export interface DashboardMetrics {
  totalOrganizations: number;
  totalTeams: number;
  totalUsers: number;
  totalProjects: number;
  totalCases: number;
  openCases: number;
  closedCases: number;
  highPriorityCases: number;
}

export interface AnalyticsData {
  totalOrganizations: number;
  totalTeams: number;
  totalUsers: number;
  totalProjects: number;
  totalCases: number;
  openCases: number;
  inProgressCases: number;
  resolvedCases: number;
  closedCases: number;
  casesByPriority: Record<string, number>;
  casesByStatus: Record<string, number>;
  casesCreatedPerMonth: Record<string, number>;
  topPerformingTeams: Array<{ name: string; resolved: number }>;
  mostActiveEngineers: Array<{ name: string; resolved: number }>;
}

export interface UserSettings {
  theme: string;
  language: string;
  timezone: string;
  emailNotifications: boolean;
  browserNotifications: boolean;
  caseNotifications: boolean;
  twoFactorEnabled: boolean;
}

export interface WorkspaceSettings {
  allowPublicProjects: boolean;
  requireSso: boolean;
}
