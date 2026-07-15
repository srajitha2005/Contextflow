import React, { useState } from 'react';
import { Team, Organization } from '../../types';
import { Button, Input, Label, Select } from '../ui';
import { Users, Building2, AlertCircle } from 'lucide-react';

interface TeamFormProps {
  initialData?: Team;
  organizations: Organization[];
  onSubmit: (data: Partial<Team>) => void;
  isSubmitting: boolean;
  onCancel: () => void;
}

export function TeamForm({ initialData, organizations, onSubmit, isSubmitting, onCancel }: TeamFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [organizationId, setOrganizationId] = useState(initialData?.organization?.organizationId?.toString() || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Team name is required';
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
      organization: org || undefined
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        <div className="space-y-6 p-6 rounded-[18px] border shadow-sm transition-colors" style={{ backgroundColor: 'var(--modal-section)', borderColor: 'var(--modal-border)' }}>
          <div className="flex items-center gap-2 mb-4 text-sm font-bold tracking-widest uppercase border-b pb-2" style={{ color: 'var(--primary)', borderColor: 'var(--modal-border)' }}>
            <Users className="h-4 w-4" /> General Information
          </div>

          <div className="space-y-3">
            <Label htmlFor="team-name" className="text-muted-foreground flex justify-between">
              <span>Team Name <span className="text-destructive">*</span></span>
              {errors.name && <span className="text-xs text-destructive flex items-center font-semibold"><AlertCircle className="h-3 w-3 mr-1" /> {errors.name}</span>}
            </Label>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Users className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input 
                id="team-name" 
                value={name} 
                onChange={e => {setName(e.target.value); if(errors.name) setErrors({...errors, name: ''})}} 
                placeholder="e.g. Frontend Guild"
                className={`pl-11 bg-background ${errors.name ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="team-org" className="text-muted-foreground flex justify-between">
              <span>Organization <span className="text-destructive">*</span></span>
              {errors.organizationId && <span className="text-xs text-destructive font-semibold">Required</span>}
            </Label>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </div>
              <Select 
                id="team-org" 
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
        </div>
      </div>

      <div className="p-6 border-t border-border/50 bg-card flex justify-end space-x-4 shrink-0">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting} className="min-w-[100px]">
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className="min-w-[140px]">
          {isSubmitting ? 'Saving...' : (initialData ? 'Update Team' : 'Create Team')}
        </Button>
      </div>
    </form>
  );
}
