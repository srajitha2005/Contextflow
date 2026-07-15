import React, { useState } from 'react';
import { User, Team } from '../../types';
import { Button, Input, Label, Select } from '../ui';
import { User as UserIcon, Mail, Shield, Building2, Key, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface UserFormProps {
  initialData?: User;
  teams: Team[];
  onSubmit: (data: Partial<User>) => Promise<void> | void;
  isSubmitting: boolean;
  onCancel: () => void;
}

export function UserForm({ initialData, teams, onSubmit, isSubmitting, onCancel }: UserFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [password, setPassword] = useState(initialData?.password || '');
  const [role, setRole] = useState(initialData?.role || 'ENGINEER');
  const [teamId, setTeamId] = useState(initialData?.team?.teamId?.toString() || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Full Name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Valid email is required';
    if (!initialData && !password.trim()) newErrors.password = 'Password is required for new users';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    const payload: Record<string, any> = { 
      name, 
      email,
      password,
      role
    };

    if (teamId) {
      payload.teamId = Number(teamId);
    }

    console.log("Create User Payload", payload);

    try {
      await onSubmit(payload);
    } catch (error: any) {
      console.error("Backend Error Response:", error.response);
      const serverErr = error.response?.data;
      if (serverErr && typeof serverErr === 'object' && !serverErr.message) {
        setErrors(serverErr);
      } else {
        toast.error(serverErr?.message || serverErr || "Failed to create user");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full overflow-hidden">
      
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* Account Settings */}
        <div className="space-y-6 p-6 rounded-[18px] border shadow-sm transition-colors" style={{ backgroundColor: 'var(--modal-section)', borderColor: 'var(--modal-border)' }}>
          <div className="flex items-center gap-2 mb-4 text-sm font-bold tracking-widest uppercase border-b pb-2" style={{ color: 'var(--primary)', borderColor: 'var(--modal-border)' }}>
            <UserIcon className="h-4 w-4" /> Account Settings
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="user-name" className="text-muted-foreground flex justify-between">
              <span>Full Name <span className="text-destructive">*</span></span>
              {errors.name && <span className="text-xs text-destructive flex items-center font-semibold"><AlertCircle className="h-3 w-3 mr-1" /> {errors.name}</span>}
            </Label>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <UserIcon className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input 
                id="user-name" 
                value={name} 
                onChange={e => {setName(e.target.value); if(errors.name) setErrors({...errors, name: ''})}} 
                placeholder="e.g. Jane Doe"
                className={`pl-11 bg-background ${errors.name ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="user-email" className="text-muted-foreground flex justify-between">
              <span>Email <span className="text-destructive">*</span></span>
              {errors.email && <span className="text-xs text-destructive flex items-center font-semibold"><AlertCircle className="h-3 w-3 mr-1" /> {errors.email}</span>}
            </Label>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input 
                id="user-email" 
                type="email"
                value={email} 
                onChange={e => {setEmail(e.target.value); if(errors.email) setErrors({...errors, email: ''})}} 
                placeholder="e.g. jane@acme.com"
                className={`pl-11 bg-background ${errors.email ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="user-password" className="text-muted-foreground flex justify-between">
              <span>Password {initialData && <span className="text-xs text-muted-foreground font-normal ml-2 tracking-normal">(Leave blank to keep unchanged)</span>}</span>
              {errors.password && <span className="text-xs text-destructive flex items-center font-semibold"><AlertCircle className="h-3 w-3 mr-1" /> {errors.password}</span>}
            </Label>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Key className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input 
                id="user-password" 
                type="password"
                value={password} 
                onChange={e => {setPassword(e.target.value); if(errors.password) setErrors({...errors, password: ''})}} 
                placeholder="••••••"
                className={`pl-11 bg-background ${errors.password ? 'border-destructive focus-visible:ring-destructive/40' : ''}`}
              />
            </div>
          </div>
        </div>

        {/* Roles & Permissions */}
        <div className="space-y-6 p-6 rounded-[18px] border shadow-sm transition-colors mt-6" style={{ backgroundColor: 'var(--modal-section)', borderColor: 'var(--modal-border)' }}>
          <div className="flex items-center gap-2 mb-4 text-sm font-bold tracking-widest uppercase border-b pb-2" style={{ color: 'var(--primary)', borderColor: 'var(--modal-border)' }}>
            <Shield className="h-4 w-4" /> Roles & Permissions
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="user-role" className="text-muted-foreground">Role <span className="text-destructive">*</span></Label>
              <div className="relative">
                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                </div>
                <Select 
                  id="user-role" 
                  value={role} 
                  onChange={e => setRole(e.target.value)}
                  className="pl-11 bg-background"
                >
                  <option value="ADMIN">Admin</option>
                  <option value="MANAGER">Manager</option>
                  <option value="DEVELOPER">Developer</option>
                  <option value="QA">QA</option>
                  <option value="DEVOPS">DevOps</option>
                </Select>
              </div>
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="user-team" className="text-muted-foreground">Team</Label>
              <div className="relative">
                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                </div>
                <Select 
                  id="user-team" 
                  value={teamId} 
                  onChange={e => setTeamId(e.target.value)}
                  className="pl-11 bg-background"
                >
                  <option value="">No Team Assigned</option>
                  {teams.map(team => (
                    <option key={team.teamId} value={team.teamId}>{team.name}</option>
                  ))}
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-border/50 bg-card flex justify-end space-x-4 shrink-0">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting} className="min-w-[100px]">
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className="min-w-[140px]">
          {isSubmitting ? 'Saving...' : (initialData ? 'Update User' : 'Add User')}
        </Button>
      </div>
    </form>
  );
}
