import React, { useState } from 'react';
import { EngineeringCase, Project, User } from '../../types';
import { Button, Input, Label, Textarea, Select } from '../ui';
import { Briefcase, AlertCircle, Type, User as UserIcon, FolderKanban, Info } from 'lucide-react';

interface CaseFormProps {
  projects: Project[];
  users: User[];
  onSubmit: (data: Partial<EngineeringCase>) => void;
  isSubmitting: boolean;
  onCancel: () => void;
  initialData?: EngineeringCase;
}

export function CaseForm({ projects, users, onSubmit, isSubmitting, onCancel, initialData }: CaseFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [status, setStatus] = useState(initialData?.status || 'OPEN');
  const [priority, setPriority] = useState(initialData?.priority || 'MEDIUM');
  const [projectId, setProjectId] = useState(initialData?.project?.projectId?.toString() || '');
  const [ownerId, setOwnerId] = useState(initialData?.user?.userId?.toString() || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    else if (title.length < 5) newErrors.title = 'Title must be at least 5 characters';
    
    if (!projectId) newErrors.projectId = 'Project selection is required';
    if (!ownerId) newErrors.ownerId = 'Owner assignment is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    const project = projects.find(p => p.projectId.toString() === projectId);
    const owner = users.find(u => u.userId.toString() === ownerId);
    onSubmit({ 
      title, 
      description,
      status: status as any,
      priority: priority as any,
      project: project || undefined,
      user: owner || undefined
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full overflow-hidden">
      
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* Core Information */}
        <div className="space-y-6 p-6 rounded-[18px] border shadow-sm transition-colors" style={{ backgroundColor: 'var(--modal-section)', borderColor: 'var(--modal-border)' }}>
          <div className="flex items-center gap-2 mb-4 text-sm font-bold tracking-widest uppercase border-b pb-2" style={{ color: 'var(--primary)', borderColor: 'var(--modal-border)' }}>
            <Type className="h-4 w-4" /> General Information
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="case-title" className="text-muted-foreground flex justify-between">
              <span>Title <span className="text-destructive">*</span></span>
              {errors.title && <span className="text-xs text-destructive flex items-center font-semibold"><AlertCircle className="h-3 w-3 mr-1" /> {errors.title}</span>}
            </Label>
            <div className="relative">
              <Input 
                id="case-title" 
                value={title} 
                onChange={e => { setTitle(e.target.value); if(errors.title) setErrors({...errors, title: ''}) }} 
                placeholder="e.g. Memory leak in production payment service"
                className={`bg-background ${errors.title ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="case-desc" className="text-muted-foreground">Description</Label>
            <Textarea 
              id="case-desc" 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              placeholder="Provide a detailed explanation of the issue..."
              className="bg-background"
            />
          </div>
        </div>
        
        {/* Classification */}
        <div className="space-y-6 p-6 rounded-[18px] border shadow-sm transition-colors mt-6" style={{ backgroundColor: 'var(--modal-section)', borderColor: 'var(--modal-border)' }}>
          <div className="flex items-center gap-2 mb-4 text-sm font-bold tracking-widest uppercase border-b pb-2" style={{ color: 'var(--primary)', borderColor: 'var(--modal-border)' }}>
            <Info className="h-4 w-4" /> Classification
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="case-status" className="text-muted-foreground">Status</Label>
              <Select id="case-status" value={status} onChange={e => setStatus(e.target.value)} className="bg-background">
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
              </Select>
            </div>
            <div className="space-y-3">
              <Label htmlFor="case-priority" className="text-muted-foreground">Priority</Label>
              <Select id="case-priority" value={priority} onChange={e => setPriority(e.target.value)} className="bg-background">
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="CRITICAL">Critical</option>
              </Select>
            </div>
          </div>
        </div>

        {/* Assignment */}
        <div className="space-y-6 p-6 rounded-[18px] border shadow-sm transition-colors mt-6" style={{ backgroundColor: 'var(--modal-section)', borderColor: 'var(--modal-border)' }}>
          <div className="flex items-center gap-2 mb-4 text-sm font-bold tracking-widest uppercase border-b pb-2" style={{ color: 'var(--primary)', borderColor: 'var(--modal-border)' }}>
            <UserIcon className="h-4 w-4" /> Assignment
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="case-project" className="text-muted-foreground flex justify-between">
                <span>Project <span className="text-destructive">*</span></span>
                {errors.projectId && <span className="text-xs text-destructive font-semibold">Required</span>}
              </Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FolderKanban className="h-4 w-4 text-muted-foreground" />
                </div>
                <Select 
                  id="case-project" 
                  value={projectId} 
                  onChange={e => { setProjectId(e.target.value); if(errors.projectId) setErrors({...errors, projectId: ''}) }}
                  className={`pl-11 bg-background ${errors.projectId ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
                >
                  <option value="" disabled>Select a target project</option>
                  {projects.map(p => (
                    <option key={p.projectId} value={p.projectId}>{p.name}</option>
                  ))}
                </Select>
              </div>
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="case-owner" className="text-muted-foreground flex justify-between">
                <span>Assignee <span className="text-destructive">*</span></span>
                {errors.ownerId && <span className="text-xs text-destructive font-semibold">Required</span>}
              </Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <UserIcon className="h-4 w-4 text-muted-foreground" />
                </div>
                <Select 
                  id="case-owner" 
                  value={ownerId} 
                  onChange={e => { setOwnerId(e.target.value); if(errors.ownerId) setErrors({...errors, ownerId: ''}) }}
                  className={`pl-11 bg-background ${errors.ownerId ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
                >
                  <option value="" disabled>Assign to team member</option>
                  {users.map(u => (
                    <option key={u.userId} value={u.userId}>{u.name}</option>
                  ))}
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 text-primary p-4 rounded-xl flex items-start gap-3 mt-8">
          <Info className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed">
            Creating this case will automatically notify the assignee and project stakeholders.
          </p>
        </div>
      </div>

      <div className="p-6 border-t border-border/50 bg-card flex justify-end space-x-4 shrink-0">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting} className="min-w-[100px]">
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className="min-w-[140px]">
          {isSubmitting ? 'Processing...' : 'Create Case'}
        </Button>
      </div>
    </form>
  );
}
