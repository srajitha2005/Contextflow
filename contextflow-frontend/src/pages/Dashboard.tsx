import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../services/dashboardService';
import { engineeringCaseService } from '../services/engineeringCaseService';
import { Card, CardContent, CardHeader, CardTitle, Skeleton, Counter, Badge } from '../components/ui';
import { Building2, Users, FolderKanban, Briefcase, AlertCircle, CheckCircle, Clock, Activity, TrendingUp } from 'lucide-react';
import { 
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { formatDateTime } from '../utils';
import { format, parseISO, subDays } from 'date-fns';
import { motion } from 'framer-motion';

const COLORS = ['#6B0F1A', '#C0392B', '#E74C3C', '#2C3E50', '#95A5A6'];

export function Dashboard() {
  const { data: metrics, isLoading: loadingMetrics, isError: errorMetrics } = useQuery({
    queryKey: ['dashboardMetrics'],
    queryFn: dashboardService.getMetrics,
  });

  const { data: allCases = [], isLoading: loadingCases } = useQuery({
    queryKey: ['cases'],
    queryFn: engineeringCaseService.getAll,
  });

  const isLoading = loadingMetrics || loadingCases;

  const { areaData, barData, pieData, recentActivity } = useMemo(() => {
    if (!allCases.length) return { areaData: [], barData: [], pieData: [], recentActivity: [] };

    // 1. Bar Chart: Open vs Closed by Priority
    const priorityCounts: Record<string, { name: string, open: number, closed: number }> = {};
    const priorities = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
    priorities.forEach(p => priorityCounts[p] = { name: p, open: 0, closed: 0 });
    
    // 2. Pie Chart: Status Distribution
    const statusCounts: Record<string, number> = {};

    // 3. Area Chart: Cases over last 7 days
    const dates: Record<string, number> = {};
    for (let i = 6; i >= 0; i--) {
      dates[format(subDays(new Date(), i), 'MMM dd')] = 0;
    }

    allCases.forEach(c => {
      // Bar
      const p = c.priority?.toUpperCase();
      if (priorityCounts[p]) {
        if (c.status === 'CLOSED' || c.status === 'RESOLVED') {
          priorityCounts[p].closed++;
        } else {
          priorityCounts[p].open++;
        }
      }

      // Pie
      statusCounts[c.status] = (statusCounts[c.status] || 0) + 1;

      // Area (grouping by createdAt)
      try {
        const dateStr = format(parseISO(c.createdAt), 'MMM dd');
        if (dates[dateStr] !== undefined) {
          dates[dateStr]++;
        } else {
            const keys = Object.keys(dates);
            if(keys.length > 0) dates[keys[0]]++;
        }
      } catch (e) {}
    });

    const bData = Object.values(priorityCounts);
    const pData = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));
    const aData = Object.entries(dates).map(([name, cases]) => ({ name, cases }));

    // Recent Activity
    const recent = [...allCases].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ).slice(0, 5);

    return { areaData: aData, barData: bData, pieData: pData, recentActivity: recent };
  }, [allCases]);


  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Executive Dashboard</h1>
          <Skeleton className="h-5 w-72 mt-3 rounded-md" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-36 w-full rounded-[20px]" />
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-3">
           <Skeleton className="h-[400px] w-full rounded-[20px] md:col-span-2" />
           <Skeleton className="h-[400px] w-full rounded-[20px] md:col-span-1" />
        </div>
      </div>
    );
  }

  if (errorMetrics || !metrics) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center">
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold">Failed to load dashboard data</h2>
        <p className="text-muted-foreground mt-2">Please check your connection to the backend API.</p>
      </div>
    );
  }

  const kpis = [
    { title: 'Total Cases', value: metrics.totalCases, icon: Briefcase, color: 'text-primary' },
    { title: 'Open Issues', value: metrics.openCases, icon: Clock, color: 'text-amber-500' },
    { title: 'Resolved', value: metrics.closedCases, icon: CheckCircle, color: 'text-emerald-500' },
    { title: 'High Priority', value: metrics.highPriorityCases, icon: AlertCircle, color: 'text-destructive' },
  ];

  return (
    <div className="space-y-10 pb-12 pt-4">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-secondary to-accent p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 opacity-10">
           <Activity className="h-64 w-64 -mt-16 -mr-16" />
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold tracking-tight">Executive Dashboard</h1>
          <p className="text-white/80 mt-2 text-lg font-medium max-w-2xl">
            Real-time analytics and engineering metrics across your entire organization.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <Card className="border border-border/50 bg-card/80 backdrop-blur-xl shadow-lg hover:shadow-xl transition-all duration-300 rounded-[24px] overflow-hidden group hover:-translate-y-1">
              <CardContent className="p-7 flex flex-row items-center justify-between space-y-0 relative">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full -z-10 group-hover:scale-125 transition-transform duration-700" />
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                    {kpi.title}
                  </p>
                  <p className="text-4xl font-black text-foreground">
                    <Counter value={kpi.value} />
                  </p>
                </div>
                <div className={`p-4 rounded-2xl bg-secondary/5 ${kpi.color} shadow-inner ring-1 ring-border/50 group-hover:bg-secondary/10 transition-colors`}>
                  <kpi.icon className="h-7 w-7" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Area Chart */}
        <motion.div 
          className="md:col-span-2"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card className="rounded-[24px] shadow-lg border border-border/50 h-full flex flex-col overflow-hidden bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-4 border-b border-border/30 bg-card/30">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" /> Case Volume Trend
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 min-h-[350px] pt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" className="opacity-30" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" className="text-xs font-semibold" tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="hsl(var(--muted-foreground))" className="text-xs font-semibold" tickLine={false} axisLine={false} dx={-10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 700 }}
                  />
                  <Area type="monotone" dataKey="cases" stroke="var(--primary)" strokeWidth={4} fillOpacity={1} fill="url(#colorCases)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Pie Chart */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Card className="rounded-[24px] shadow-lg border border-border/50 h-full flex flex-col overflow-hidden bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-4 border-b border-border/30 bg-card/30">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" /> Status Distribution
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 min-h-[350px] flex items-center justify-center pt-6">
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 700 }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', fontWeight: 500 }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted-foreground text-sm font-medium">No case data available</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Bar Chart */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5, duration: 0.5 }}
        >
           <Card className="rounded-[24px] shadow-lg border border-border/50 h-full overflow-hidden bg-card/50 backdrop-blur-sm">
             <CardHeader className="border-b border-border/30 bg-card/30">
               <CardTitle className="text-xl font-bold">Priority Breakdown</CardTitle>
             </CardHeader>
             <CardContent className="h-[350px] pt-6">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" className="opacity-30" />
                   <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" className="text-xs font-semibold" tickLine={false} axisLine={false} dy={10} />
                   <YAxis stroke="hsl(var(--muted-foreground))" className="text-xs font-semibold" tickLine={false} axisLine={false} dx={-10} />
                   <Tooltip 
                     contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                     cursor={{ fill: 'hsl(var(--muted))' }}
                   />
                   <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', fontWeight: 500 }} />
                   <Bar dataKey="open" name="Open Cases" fill="var(--primary)" radius={[6, 6, 0, 0]} barSize={40} />
                   <Bar dataKey="closed" name="Closed Cases" fill="hsl(var(--muted-foreground))" radius={[6, 6, 0, 0]} barSize={40} />
                 </BarChart>
               </ResponsiveContainer>
             </CardContent>
           </Card>
        </motion.div>
        
        {/* Recent Activity */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Card className="rounded-[24px] shadow-lg border border-border/50 h-full overflow-hidden bg-card/50 backdrop-blur-sm">
            <CardHeader className="border-b border-border/30 bg-card/30">
              <CardTitle className="text-xl font-bold">Recent Engineering Cases</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 px-6">
              <div className="space-y-6">
                {recentActivity.length === 0 ? (
                  <p className="text-sm font-medium text-muted-foreground text-center py-10">No recent activity found.</p>
                ) : (
                  recentActivity.map((activity, index) => (
                    <div key={activity.caseId} className="flex gap-5 relative group">
                      {index !== recentActivity.length - 1 && (
                        <div className="absolute left-[19px] top-10 bottom-[-24px] w-px bg-border/80 group-hover:bg-primary/50 transition-colors" />
                      )}
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 ring-4 ring-card text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col gap-1.5 pt-1">
                        <div className="flex items-center gap-3">
                          <p className="text-base font-bold leading-none text-foreground group-hover:text-primary transition-colors">
                            {activity.title}
                          </p>
                          <Badge variant={activity.status === 'OPEN' ? 'warning' : 'outline'} className="text-[10px] px-2 py-0.5 rounded-full font-bold">
                            {activity.status}
                          </Badge>
                        </div>
                        <p className="text-sm font-medium text-muted-foreground">
                          Created by <span className="text-foreground">{activity.user?.name || 'System'}</span>
                        </p>
                        <p className="text-xs font-semibold text-muted-foreground/60 mt-1">
                          {formatDateTime(activity.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
