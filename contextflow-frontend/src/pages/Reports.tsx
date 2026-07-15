import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, Button } from '../components/ui';
import { Download, FileSpreadsheet, Users, Briefcase, Bug, FolderKanban } from 'lucide-react';
import { reportService } from '../services/reportService';
import { motion } from 'framer-motion';

export function Reports() {
  const reports = [
    { id: 'cases', title: 'Engineering Cases', description: 'Export all engineering cases, including status, priority, and assignees.', icon: Bug, color: 'text-[#8E2430]' },
    { id: 'projects', title: 'Projects', description: 'Export a list of all projects and their associated teams.', icon: FolderKanban, color: 'text-primary' },
    { id: 'teams', title: 'Teams', description: 'Export team structures and organization mappings.', icon: Users, color: 'text-emerald-600' },
    { id: 'users', title: 'Users', description: 'Export all user accounts, roles, and team assignments.', icon: Users, color: 'text-blue-600' },
    { id: 'organizations', title: 'Organizations', description: 'Export tenant organizations and workspace data.', icon: Briefcase, color: 'text-amber-600' },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Reports</h1>
        <p className="text-muted-foreground mt-1">Export your workspace data to CSV format for external analysis.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report, index) => {
          const Icon = report.icon;
          return (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
            >
              <Card className="flex flex-col h-full rounded-2xl border border-border/60 shadow-sm bg-card hover:shadow-md transition-all group">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center border border-secondary/20">
                      <Icon className={`h-5 w-5 ${report.color}`} />
                    </div>
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                  </div>
                  <CardDescription className="text-sm">
                    {report.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto pt-4 pb-4 bg-secondary/5 border-t border-border/50">
                  <Button 
                    variant="outline" 
                    className="w-full justify-center shadow-sm"
                    onClick={() => reportService.downloadCsv(report.id as any)}
                  >
                    <Download className="mr-2 h-4 w-4" /> Download CSV
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
