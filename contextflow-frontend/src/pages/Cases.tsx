import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { engineeringCaseService } from '../services/engineeringCaseService';
import { projectService } from '../services/projectService';
import { userService } from '../services/userService';
import { Badge, Button, Input, Skeleton, EmptyState, Card, Dialog } from '../components/ui';
import { Avatar } from '../components/ui/Avatar';
import { Search, Filter, Plus, Briefcase, Download, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import { formatDateTime } from '../utils';
import { CaseForm } from '../components/forms/CaseForm';
import { EngineeringCase } from '../types';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export function Cases() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const [sortField, setSortField] = useState<keyof EngineeringCase>('createdAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const { data: cases, isLoading, isError } = useQuery({
    queryKey: ['cases'],
    queryFn: engineeringCaseService.getAll,
  });

  const { data: projects = [] } = useQuery({
    queryKey: ['projects'],
    queryFn: projectService.getAll,
  });

  const { data: users = [] } = useQuery({
    queryKey: ['users'],
    queryFn: userService.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (data: Partial<EngineeringCase>) => engineeringCaseService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cases'] });
      toast.success('Case created successfully');
      setIsDialogOpen(false);
    },
    onError: () => toast.error('Failed to create case'),
  });

  const filteredAndSortedCases = useMemo(() => {
    if (!cases) return [];
    
    let result = cases.filter(c => {
      const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            c.caseId.toString().includes(searchTerm);
      const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
      const matchesPriority = priorityFilter === 'ALL' || c.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });

    result = result.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      // Handle nested sorting for project/user names
      if (sortField === 'project' as any) {
        aVal = a.project?.name as any;
        bVal = b.project?.name as any;
      }
      if (sortField === 'user' as any) {
        aVal = a.user?.name as any;
        bVal = b.user?.name as any;
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [cases, searchTerm, statusFilter, priorityFilter, sortField, sortDirection]);

  const paginatedCases = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedCases.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedCases, currentPage]);

  const totalPages = Math.ceil(filteredAndSortedCases.length / itemsPerPage);

  const handleSort = (field: keyof EngineeringCase | 'project' | 'user') => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field as any);
      setSortDirection('asc');
    }
  };

  const exportCsv = () => {
    if (!cases || cases.length === 0) return;
    const headers = ['ID', 'Title', 'Status', 'Priority', 'Project', 'Assignee', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...filteredAndSortedCases.map(c => 
        `"${c.caseId}","${c.title}","${c.status}","${c.priority}","${c.project?.name || ''}","${c.user?.name || ''}","${c.createdAt}"`
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'engineering_cases.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Export downloaded successfully');
  };

  const getStatusColor = (status: string) => {
    switch(status?.toUpperCase()) {
      case 'OPEN': return 'success';
      case 'IN_PROGRESS': return 'info';
      case 'RESOLVED': return 'emerald';
      case 'CLOSED': return 'secondary';
      default: return 'outline';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority?.toUpperCase()) {
      case 'CRITICAL': return 'destructive';
      case 'HIGH': return 'orange';
      case 'MEDIUM': return 'warning';
      case 'LOW': return 'success';
      default: return 'outline';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-extrabold tracking-tight">Engineering Cases</h1>
        </div>
        <Card className="p-6 rounded-[24px]">
          <div className="space-y-4">
            <div className="flex justify-between">
              <Skeleton className="h-11 w-72 rounded-lg" />
              <Skeleton className="h-11 w-32 rounded-lg" />
            </div>
            <div className="space-y-3 mt-8">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (isError) {
    return <EmptyState icon={Briefcase} title="Failed to load cases" description="There was an error communicating with the server." />;
  }

  return (
    <div className="space-y-8 flex flex-col h-full pb-10 pt-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Engineering Cases</h1>
          <p className="text-muted-foreground mt-2 text-lg">Manage, investigate, and resolve technical issues.</p>
        </div>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <Button variant="outline" onClick={exportCsv} className="bg-card shadow-sm">
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
          <Button onClick={() => setIsDialogOpen(true)} className="shadow-md">
            <Plus className="mr-2 h-4 w-4" /> Create Case
          </Button>
        </div>
      </div>

      <Card className="flex flex-col flex-1 overflow-hidden border border-border/50 shadow-lg rounded-[24px] bg-card/50 backdrop-blur-sm">
        <div className="p-5 border-b border-border/50 flex flex-col lg:flex-row gap-5 items-center justify-between bg-card/30">
          <div className="relative w-full lg:w-96 group">
            <Search className="absolute left-4 top-3 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              type="search" 
              placeholder="Search by title or ID..." 
              className="pl-12 h-11 bg-secondary/5 border-border/50 focus:border-primary focus:bg-background rounded-xl transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <div className="flex items-center gap-4 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
            <div className="flex items-center gap-3 whitespace-nowrap bg-secondary/5 rounded-xl px-2 py-1 border border-border/50">
              <span className="text-sm font-semibold text-muted-foreground pl-2">Status:</span>
              <select 
                className="text-sm border-transparent bg-transparent focus:outline-none focus:ring-0 appearance-none cursor-pointer pr-8 font-medium text-foreground bg-no-repeat"
                style={{ backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E")`, backgroundPosition: 'right center', backgroundSize: '16px' }}
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              >
                <option value="ALL">All Statuses</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
            
            <div className="flex items-center gap-3 whitespace-nowrap bg-secondary/5 rounded-xl px-2 py-1 border border-border/50">
              <span className="text-sm font-semibold text-muted-foreground pl-2">Priority:</span>
              <select 
                className="text-sm border-transparent bg-transparent focus:outline-none focus:ring-0 appearance-none cursor-pointer pr-8 font-medium text-foreground bg-no-repeat"
                style={{ backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E")`, backgroundPosition: 'right center', backgroundSize: '16px' }}
                value={priorityFilter}
                onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }}
              >
                <option value="ALL">All Priorities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>
            
            <Button variant="ghost" size="sm" className="rounded-lg h-9 px-4 font-semibold text-muted-foreground hover:text-foreground" onClick={() => {setSearchTerm(''); setStatusFilter('ALL'); setPriorityFilter('ALL'); setCurrentPage(1);}}>
               Reset Filters
            </Button>
          </div>
        </div>
        
        {paginatedCases.length === 0 ? (
          <div className="p-20 bg-card flex-1 flex flex-col items-center justify-center">
            <EmptyState 
              icon={Briefcase} 
              title="No cases found" 
              description={searchTerm || statusFilter !== 'ALL' || priorityFilter !== 'ALL' ? "Try adjusting your search or filters to find what you're looking for." : "Get started by creating a new engineering case."} 
            />
            {!(searchTerm || statusFilter !== 'ALL' || priorityFilter !== 'ALL') && (
               <Button onClick={() => setIsDialogOpen(true)} className="mt-8 shadow-md">
                 <Plus className="mr-2 h-4 w-4" /> Create First Case
               </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto flex-1 bg-card">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs font-bold text-muted-foreground uppercase bg-secondary/5 border-b border-border/50 sticky top-0 z-10 backdrop-blur-md">
                <tr>
                  <th scope="col" className="px-6 py-5 cursor-pointer hover:text-foreground transition-colors group" onClick={() => handleSort('caseId')}>
                    <div className="flex items-center gap-2">ID <ArrowUpDown className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" /></div>
                  </th>
                  <th scope="col" className="px-6 py-5 cursor-pointer hover:text-foreground transition-colors group" onClick={() => handleSort('title')}>
                    <div className="flex items-center gap-2">Title <ArrowUpDown className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" /></div>
                  </th>
                  <th scope="col" className="px-6 py-5 cursor-pointer hover:text-foreground transition-colors group" onClick={() => handleSort('status')}>
                    <div className="flex items-center gap-2">Status <ArrowUpDown className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" /></div>
                  </th>
                  <th scope="col" className="px-6 py-5 cursor-pointer hover:text-foreground transition-colors group" onClick={() => handleSort('priority')}>
                    <div className="flex items-center gap-2">Priority <ArrowUpDown className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" /></div>
                  </th>
                  <th scope="col" className="px-6 py-5 cursor-pointer hover:text-foreground transition-colors group" onClick={() => handleSort('project' as any)}>
                    <div className="flex items-center gap-2">Project <ArrowUpDown className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" /></div>
                  </th>
                  <th scope="col" className="px-6 py-5 cursor-pointer hover:text-foreground transition-colors group" onClick={() => handleSort('user' as any)}>
                    <div className="flex items-center gap-2">Assignee <ArrowUpDown className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" /></div>
                  </th>
                  <th scope="col" className="px-6 py-5 text-right cursor-pointer hover:text-foreground transition-colors group" onClick={() => handleSort('createdAt')}>
                    <div className="flex items-center justify-end gap-2">Created <ArrowUpDown className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" /></div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {paginatedCases.map((c, idx) => (
                  <motion.tr 
                    key={c.caseId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.2 }}
                    onClick={() => navigate(`/cases/${c.caseId}`)}
                    className="hover:bg-secondary/5 cursor-pointer transition-colors group even:bg-secondary/[0.02]"
                  >
                    <td className="px-6 py-4 font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                      #{c.caseId}
                    </td>
                    <td className="px-6 py-4 font-bold text-foreground max-w-[300px] truncate" title={c.title}>
                      {c.title}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={getStatusColor(c.status) as any} className="shadow-sm font-bold tracking-wide">{c.status}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={getPriorityColor(c.priority) as any} className="shadow-sm font-bold tracking-wide">{c.priority}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      {c.project ? (
                        <div className="inline-flex items-center px-3 py-1 rounded-md bg-secondary/10 text-xs font-semibold text-foreground max-w-[150px]">
                           <span className="truncate">{c.project.name}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground/50 italic">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {c.user ? (
                        <div className="flex items-center gap-3">
                          <Avatar name={c.user.name} size="md" isOnline={true} showStatus={true} />
                          <span className="truncate max-w-[120px] font-semibold text-muted-foreground group-hover:text-foreground transition-colors">{c.user.name}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <Avatar name="Unassigned" size="md" />
                          <span className="truncate max-w-[120px] font-medium text-muted-foreground/50 italic">Unassigned</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-muted-foreground">
                      {formatDateTime(c.createdAt)}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="border-t border-border/50 bg-card/30 px-6 py-4 flex items-center justify-between">
            <div className="text-sm text-muted-foreground font-medium">
              Showing <span className="font-bold text-foreground">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-bold text-foreground">{Math.min(currentPage * itemsPerPage, filteredAndSortedCases.length)}</span> of <span className="font-bold text-foreground">{filteredAndSortedCases.length}</span> results
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={(e) => { e.stopPropagation(); setCurrentPage(prev => Math.max(prev - 1, 1)); }}
                disabled={currentPage === 1}
                className="h-9 w-9 p-0 rounded-lg shadow-sm"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="text-sm font-semibold px-2 text-foreground">
                 Page {currentPage} of {totalPages}
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={(e) => { e.stopPropagation(); setCurrentPage(prev => Math.min(prev + 1, totalPages)); }}
                disabled={currentPage === totalPages}
                className="h-9 w-9 p-0 rounded-lg shadow-sm"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </Card>

      <Dialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen}
        title="Create Engineering Case"
        description="Open a new engineering case for investigation."
      >
        <CaseForm 
          projects={projects}
          users={users}
          onSubmit={(data) => createMutation.mutate(data)}
          isSubmitting={createMutation.isPending}
          onCancel={() => setIsDialogOpen(false)}
        />
      </Dialog>
    </div>
  );
}
