import React, { useState } from 'react';
import { Organization } from '../../types';
import { Button, Input, Label, Textarea } from '../ui';
import { Building2, AlignLeft, AlertCircle } from 'lucide-react';

interface OrganizationFormProps {
  initialData?: Organization;
  onSubmit: (data: Partial<Organization>) => void;
  isSubmitting: boolean;
  onCancel: () => void;
}

export function OrganizationForm({ initialData, onSubmit, isSubmitting, onCancel }: OrganizationFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Organization name is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ name, description });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        <div className="space-y-6 p-6 rounded-[18px] border shadow-sm transition-colors" style={{ backgroundColor: 'var(--modal-section)', borderColor: 'var(--modal-border)' }}>
          <div className="flex items-center gap-2 mb-4 text-sm font-bold tracking-widest uppercase border-b pb-2" style={{ color: 'var(--primary)', borderColor: 'var(--modal-border)' }}>
            <Building2 className="h-4 w-4" /> General Information
          </div>

          <div className="space-y-3">
            <Label htmlFor="org-name" className="text-muted-foreground flex justify-between">
              <span>Organization Name <span className="text-destructive">*</span></span>
              {errors.name && <span className="text-xs text-destructive flex items-center font-semibold"><AlertCircle className="h-3 w-3 mr-1" /> {errors.name}</span>}
            </Label>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input 
                id="org-name" 
                value={name} 
                onChange={e => {setName(e.target.value); if(errors.name) setErrors({...errors, name: ''})}} 
                placeholder="e.g. Acme Corp"
                className={`pl-11 bg-background ${errors.name ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="org-desc" className="text-muted-foreground">Description</Label>
            <div className="relative">
               <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none">
                <AlignLeft className="h-4 w-4 text-muted-foreground" />
              </div>
              <Textarea 
                id="org-desc" 
                value={description} 
                onChange={e => setDescription(e.target.value)} 
                placeholder="Provide details about the organization..."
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
          {isSubmitting ? 'Saving...' : (initialData ? 'Update Organization' : 'Create Organization')}
        </Button>
      </div>
    </form>
  );
}
