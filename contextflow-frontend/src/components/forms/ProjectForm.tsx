import React, { useState } from 'react';
import { Project, Organization } from '../../types';
import { Button, Input, Label, Textarea, Select } from '../ui';
import { FolderKanban, Building2, AlignLeft, AlertCircle } from 'lucide-react';

interface ProjectFormProps {
  initialData?: Project;
  organizations: Organization[];
  onSubmit: (data: Partial<Project>) => void;
  isSubmitting: boolean;
  onCancel: () => void;
}

export function ProjectForm({ initialData, organizations, onSubmit, isSubmitting, onCancel }: ProjectFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [organizationId, setOrganizationId] = useState(initialData?.organization?.organizationId?.toString() || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Project name is required';
    if (!organizationId) newErrors.organizationId = 'Organization is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    const org = organizations.find(o => o.organizationId.toString() === organizationId);
    onSubmit({ 
      name, 
      description,
      organization: org || undefined
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* Core Information */}
        <div className="space-y-6 p-6 rounded-[18px] border shadow-sm transition-colors" style={{ backgroundColor: 'var(--modal-section)', borderColor: 'var(--modal-border)' }}>
          <div className="flex items-center gap-2 mb-4 text-sm font-bold tracking-widest uppercase border-b pb-2" style={{ color: 'var(--primary)', borderColor: 'var(--modal-border)' }}>
            <FolderKanban className="h-4 w-4" /> General Information
          </div>

          <div className="space-y-3">
            <Label htmlFor="proj-name" className="text-muted-foreground flex justify-between">
              <span>Project Name <span className="text-destructive">*</span></span>
              {errors.name && <span className="text-xs text-destructive flex items-center font-semibold"><AlertCircle className="h-3 w-3 mr-1" /> {errors.name}</span>}
            </Label>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FolderKanban className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input 
                id="proj-name" 
                value={name} 
                onChange={e => {setName(e.target.value); if(errors.name) setErrors({...errors, name: ''})}} 
                placeholder="e.g. Apollo v2"
                className={`pl-11 bg-background ${errors.name ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="proj-org" className="text-muted-foreground flex justify-between">
              <span>Organization <span className="text-destructive">*</span></span>
              {errors.organizationId && <span className="text-xs text-destructive font-semibold">Required</span>}
            </Label>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </div>
              <Select 
                id="proj-org" 
                value={organizationId} 
                onChange={e => {setOrganizationId(e.target.value); if(errors.organizationId) setErrors({...errors, organizationId: ''})}}
                className={`pl-11 bg-background ${errors.organizationId ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
              >
                <option value="" disabled>Select an Organization</option>
                {organizations.map(org => (
                  <option key={org.organizationId} value={org.organizationId}>{org.name}</option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="proj-desc" className="text-muted-foreground">Description</Label>
            <div className="relative">
               <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none">
                <AlignLeft className="h-4 w-4 text-muted-foreground" />
              </div>
              <Textarea 
                id="proj-desc" 
                value={description} 
                onChange={e => setDescription(e.target.value)} 
                placeholder="Provide context about this project's goals..."
                className="bg-background pl-11"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-border/50 bg-card flex justify-end space-x-4 shrink-0">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting} className="min-w-[100px]">
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className="min-w-[140px]">
          {isSubmitting ? 'Saving...' : (initialData ? 'Update Project' : 'Create Project')}
        </Button>
      </div>
    </form>
  );
}
