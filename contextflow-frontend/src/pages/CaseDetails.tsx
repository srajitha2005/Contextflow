import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { engineeringCaseService } from '../services/engineeringCaseService';
import { caseContextService } from '../services/caseContextService';
import { timelineService } from '../services/timelineService';
import { commentService } from '../services/commentService';
import { projectService } from '../services/projectService';
import { userService } from '../services/userService';
import { Badge, Button, Skeleton, EmptyState, Card, CardContent, CardHeader, CardTitle, CardDescription, Dialog } from '../components/ui';
import { CaseForm } from '../components/forms/CaseForm';
import { EngineeringCase } from '../types';
import { ArrowLeft, Clock, MessageSquare, History, FileText, Briefcase, Activity } from 'lucide-react';
import { formatDateTime } from '../utils';

export function CaseDetails() {
  const { id } = useParams<{ id: string }>();
  const caseId = parseInt(id || '0');
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<'overview' | 'context' | 'timeline' | 'comments'>('overview');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { data: engCase, isLoading, isError } = useQuery({
    queryKey: ['case', caseId],
    queryFn: () => engineeringCaseService.getById(caseId),
    enabled: !!caseId,
  });

  const { data: projects = [] } = useQuery({
    queryKey: ['projects'],
    queryFn: projectService.getAll,
  });

  const { data: users = [] } = useQuery({
    queryKey: ['users'],
    queryFn: userService.getAll,
  });

  const updateCaseMutation = useMutation({
    mutationFn: (data: Partial<EngineeringCase>) => engineeringCaseService.update(caseId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['case', caseId] });
      setIsEditModalOpen(false);
    }
  });

  const resolveCaseMutation = useMutation({
    mutationFn: () => engineeringCaseService.updateStatus(caseId, 'RESOLVED'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['case', caseId] });
    }
  });

  const getStatusColor = (status?: string) => {
    switch(status?.toUpperCase()) {
      case 'OPEN': return 'warning';
      case 'IN_PROGRESS': return 'default';
      case 'RESOLVED': return 'success';
      case 'CLOSED': return 'secondary';
      default: return 'outline';
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch(priority?.toUpperCase()) {
      case 'CRITICAL': return 'destructive';
      case 'HIGH': return 'warning';
      case 'MEDIUM': return 'default';
      case 'LOW': return 'secondary';
      default: return 'outline';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" className="mb-4 pl-0" onClick={() => navigate('/cases')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Cases
        </Button>
        <Skeleton className="h-[200px] w-full rounded-xl" />
        <div className="flex gap-4">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }

  if (isError || !engCase) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" className="mb-4 pl-0" onClick={() => navigate('/cases')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Cases
        </Button>
        <EmptyState icon={Briefcase} title="Case not found" description="The case you are looking for doesn't exist or you don't have access." />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <Button variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground" onClick={() => navigate('/cases')}>
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Cases
      </Button>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-3 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-muted-foreground font-mono text-sm">#{engCase.caseId}</span>
            <Badge variant={getStatusColor(engCase.status) as any}>{engCase.status}</Badge>
            <Badge variant={getPriorityColor(engCase.priority) as any}>{engCase.priority}</Badge>
            <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded-md">{engCase.project?.name}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{engCase.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">
                {engCase.user?.name?.charAt(0) || '?'}
              </div>
              <span>Reported by {engCase.user?.name || 'Unknown'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {formatDateTime(engCase.createdAt)}
            </div>
          </div>
        </div>
        
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" onClick={() => setIsEditModalOpen(true)}>Edit</Button>
          <Button onClick={() => resolveCaseMutation.mutate()} disabled={resolveCaseMutation.isPending || engCase.status === 'RESOLVED'}>
            {resolveCaseMutation.isPending ? 'Resolving...' : 'Resolve Case'}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b overflow-x-auto no-scrollbar">
        {[
          { id: 'overview', label: 'Overview', icon: FileText },
          { id: 'context', label: 'Case Context', icon: Activity },
          { id: 'timeline', label: 'Timeline', icon: History },
          { id: 'comments', label: 'Comments', icon: MessageSquare },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
              activeTab === tab.id 
                ? 'border-primary text-primary' 
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'overview' && (
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                {engCase.description ? (
                  <p className="whitespace-pre-wrap">{engCase.description}</p>
                ) : (
                  <p className="text-muted-foreground italic">No description provided.</p>
                )}
              </div>
            </CardContent>
          </Card>
        )}
        
        {activeTab === 'context' && <CaseContextTab caseId={caseId} />}
        {activeTab === 'timeline' && <TimelineTab caseId={caseId} />}
        {activeTab === 'comments' && <CommentsTab caseId={caseId} />}
      </div>

      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen} title="Edit Engineering Case">
        <div className="max-h-[80vh] overflow-y-auto p-4 sm:p-6">
          <CaseForm 
            projects={projects} 
            users={users} 
            initialData={engCase}
            isSubmitting={updateCaseMutation.isPending}
            onSubmit={(data) => updateCaseMutation.mutate(data)}
            onCancel={() => setIsEditModalOpen(false)}
          />
        </div>
      </Dialog>
    </div>
  );
}

// Separate components for tabs to handle their own data fetching
function CaseContextTab({ caseId }: { caseId: number }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['caseContext', caseId],
    queryFn: () => caseContextService.getByCaseId(caseId),
  });

  if (isLoading) return <Skeleton className="h-64 w-full" />;
  if (isError) return <EmptyState icon={Activity} title="Context missing" description="Could not load the case context." />;
  
  // getByCaseId for context might return an array or object. Let's assume array and take first, or if object, use it directly.
  const context = Array.isArray(data) ? data[0] : data;

  if (!context) {
    return (
      <Card>
        <CardContent className="p-12">
          <EmptyState 
            icon={Activity} 
            title="No Context Documented" 
            description="Document root causes, symptoms, and lessons learned." 
            action={<Button>Create Context</Button>}
          />
        </CardContent>
      </Card>
    );
  }

  const sections = [
    { title: 'Problem Statement', content: context.problemStatement },
    { title: 'Symptoms', content: context.symptoms },
    { title: 'Investigation', content: context.investigation },
    { title: 'Root Cause', content: context.rootCause },
    { title: 'Resolution', content: context.resolution },
    { title: 'Failed Attempts', content: context.failedAttempts },
    { title: 'Lessons Learned', content: context.lessonsLearned },
    { title: 'Known Risks', content: context.knownRisks },
    { title: 'Pending Work', content: context.pendingWork },
  ].filter(s => s.content);

  return (
    <div className="space-y-6">
      {sections.length > 0 ? sections.map((section, idx) => (
        <Card key={idx}>
          <CardHeader className="pb-3 bg-muted/30 border-b">
            <CardTitle className="text-lg">{section.title}</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="whitespace-pre-wrap text-sm leading-relaxed">
              {section.content}
            </div>
          </CardContent>
        </Card>
      )) : (
        <EmptyState icon={FileText} title="Context is empty" description="All context sections are blank." />
      )}
    </div>
  );
}

function TimelineTab({ caseId }: { caseId: number }) {
  const { data, isLoading } = useQuery({
    queryKey: ['timeline', caseId],
    queryFn: () => timelineService.getByCaseId(caseId),
  });

  if (isLoading) return <Skeleton className="h-64 w-full" />;
  if (!data || data.length === 0) return <EmptyState icon={History} title="No timeline events" description="History of this case will appear here." />;

  return (
    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
      {data.map((event, idx) => (
        <div key={event.eventId} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary/20 text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
            <History className="h-4 w-4" />
          </div>
          <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] shadow-sm">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-sm">{event.eventType}</span>
                <time className="text-xs text-muted-foreground font-mono">{formatDateTime(event.createdAt)}</time>
              </div>
              <p className="text-sm text-muted-foreground">{event.description}</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center text-[10px]">
                  {event.user?.name?.charAt(0) || 'U'}
                </div>
                <span className="text-xs text-muted-foreground">{event.user?.name}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}

function CommentsTab({ caseId }: { caseId: number }) {
  const { data, isLoading } = useQuery({
    queryKey: ['comments', caseId],
    queryFn: () => commentService.getByCaseId(caseId),
  });

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="flex gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary shrink-0">
              U
            </div>
            <div className="flex-1 space-y-2">
              <textarea 
                className="w-full min-h-[100px] p-3 text-sm rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Write a comment..."
              />
              <div className="flex justify-end">
                <Button>Post Comment</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="space-y-4">
        {!data || data.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">No comments yet. Start the discussion!</div>
        ) : (
          data.map(comment => (
            <div key={comment.commentId} className="flex gap-4 p-4 border rounded-lg bg-card">
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center font-bold shrink-0">
                {comment.user?.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span className="font-semibold text-sm">{comment.user?.name || 'Unknown User'}</span>
                  <span className="text-xs text-muted-foreground">{formatDateTime(comment.createdAt)}</span>
                </div>
                <p className="mt-2 text-sm whitespace-pre-wrap">{comment.content}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
