import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '../services/analyticsService';
import { Card, CardHeader, CardTitle, CardDescription, Skeleton, EmptyState } from '../components/ui';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Activity, BarChart2, Briefcase, Bug, CheckCircle, Clock, Folder, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const COLORS = ['#6B0F1A', '#8E2430', '#B22234', '#4A0812', '#C75C6C'];
const STATUS_COLORS: Record<string, string> = {
  OPEN: '#22c55e',
  IN_PROGRESS: '#3b82f6',
  RESOLVED: '#10b981',
  CLOSED: '#6b7280'
};

export function Analytics() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['analytics'],
    queryFn: analyticsService.getAnalytics,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-96 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return <EmptyState icon={BarChart2} title="Failed to load analytics" description="There was an error communicating with the server." />;
  }

  const statusData = Object.keys(data.casesByStatus).map(key => ({
    name: key,
    value: data.casesByStatus[key]
  }));

  const priorityData = Object.keys(data.casesByPriority).map(key => ({
    name: key,
    value: data.casesByPriority[key]
  }));

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-1">Real-time insights across your engineering organization.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Total Cases" value={data.totalCases} icon={<Bug className="h-5 w-5 text-[#8E2430]" />} />
        <MetricCard title="Open Cases" value={data.openCases} icon={<Activity className="h-5 w-5 text-[#22c55e]" />} />
        <MetricCard title="In Progress" value={data.inProgressCases} icon={<Clock className="h-5 w-5 text-[#3b82f6]" />} />
        <MetricCard title="Resolved" value={data.resolvedCases} icon={<CheckCircle className="h-5 w-5 text-[#10b981]" />} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-4">
        <MetricCard title="Organizations" value={data.totalOrganizations} icon={<Briefcase className="h-5 w-5 text-muted-foreground" />} />
        <MetricCard title="Teams" value={data.totalTeams} icon={<Users className="h-5 w-5 text-muted-foreground" />} />
        <MetricCard title="Projects" value={data.totalProjects} icon={<Folder className="h-5 w-5 text-muted-foreground" />} />
        <MetricCard title="Users" value={data.totalUsers} icon={<Users className="h-5 w-5 text-muted-foreground" />} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <Card className="rounded-2xl border border-border/60 shadow-sm bg-card overflow-hidden">
          <CardHeader className="bg-secondary/10 border-b border-border/50">
            <CardTitle>Cases by Status</CardTitle>
            <CardDescription>Distribution of engineering cases by their current status</CardDescription>
          </CardHeader>
          <div className="p-6 h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="rounded-2xl border border-border/60 shadow-sm bg-card overflow-hidden">
          <CardHeader className="bg-secondary/10 border-b border-border/50">
            <CardTitle>Cases by Priority</CardTitle>
            <CardDescription>Distribution of engineering cases by priority level</CardDescription>
          </CardHeader>
          <div className="p-6 h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(107, 15, 26, 0.05)'}}
                  contentStyle={{borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                />
                <Bar dataKey="value" fill="#6B0F1A" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <Card className="rounded-2xl border border-border/60 shadow-sm bg-card overflow-hidden">
          <CardHeader className="bg-secondary/10 border-b border-border/50">
            <CardTitle>Top Performing Teams</CardTitle>
            <CardDescription>Teams with the most resolved cases</CardDescription>
          </CardHeader>
          <div className="p-6">
            <div className="space-y-4">
              {data.topPerformingTeams.map((team, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border/40 bg-background/50">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {i + 1}
                    </div>
                    <span className="font-medium text-foreground">{team.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-600 font-semibold">
                    <CheckCircle className="h-4 w-4" />
                    <span>{team.resolved}</span>
                  </div>
                </div>
              ))}
              {data.topPerformingTeams.length === 0 && (
                <p className="text-muted-foreground text-center py-4">No data available.</p>
              )}
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border border-border/60 shadow-sm bg-card overflow-hidden">
          <CardHeader className="bg-secondary/10 border-b border-border/50">
            <CardTitle>Most Active Engineers</CardTitle>
            <CardDescription>Engineers with the most resolved cases</CardDescription>
          </CardHeader>
          <div className="p-6">
            <div className="space-y-4">
              {data.mostActiveEngineers.map((engineer, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border/40 bg-background/50">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
                      {i + 1}
                    </div>
                    <span className="font-medium text-foreground">{engineer.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-600 font-semibold">
                    <CheckCircle className="h-4 w-4" />
                    <span>{engineer.resolved}</span>
                  </div>
                </div>
              ))}
              {data.mostActiveEngineers.length === 0 && (
                <p className="text-muted-foreground text-center py-4">No data available.</p>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="rounded-2xl border border-border/60 shadow-sm bg-card hover:shadow-md transition-all">
        <div className="p-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center border border-secondary/20">
            {icon}
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="text-2xl font-bold mt-1 text-foreground">{value}</h3>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
