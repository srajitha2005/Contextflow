import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsService } from '../services/settingsService';
import { Card, CardHeader, CardTitle, CardDescription, Button, Input } from '../components/ui';
import { Settings as SettingsIcon, Save, User, Building2, Bell, Shield } from 'lucide-react';
import { UserSettings, WorkspaceSettings } from '../types';
import toast from 'react-hot-toast';

export function Settings() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<'profile' | 'workspace' | 'notifications' | 'security'>('profile');

  // Hardcode userId=1 and orgId=1 for demo since no auth is implemented
  const userId = 1;
  const orgId = 1;

  const { data: userSettings, isLoading: isUserLoading } = useQuery({
    queryKey: ['userSettings', userId],
    queryFn: () => settingsService.getUserSettings(userId)
  });

  const { data: workspaceSettings, isLoading: isWorkspaceLoading } = useQuery({
    queryKey: ['workspaceSettings', orgId],
    queryFn: () => settingsService.getWorkspaceSettings(orgId)
  });

  const updateUserMutation = useMutation({
    mutationFn: (data: Partial<UserSettings>) => settingsService.updateUserSettings(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userSettings', userId] });
      toast.success('User settings saved');
    }
  });

  const updateWorkspaceMutation = useMutation({
    mutationFn: (data: Partial<WorkspaceSettings>) => settingsService.updateWorkspaceSettings(orgId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workspaceSettings', orgId] });
      toast.success('Workspace settings saved');
    }
  });

  if (isUserLoading || isWorkspaceLoading) {
    return <div className="p-8">Loading settings...</div>;
  }

  const handleSaveUserSettings = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    updateUserMutation.mutate({
      theme: formData.get('theme') as string,
      language: formData.get('language') as string,
      timezone: formData.get('timezone') as string,
      emailNotifications: formData.get('emailNotifications') === 'on',
      browserNotifications: formData.get('browserNotifications') === 'on',
      caseNotifications: formData.get('caseNotifications') === 'on',
      twoFactorEnabled: formData.get('twoFactorEnabled') === 'on',
    });
  };

  const handleSaveWorkspaceSettings = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    updateWorkspaceMutation.mutate({
      allowPublicProjects: formData.get('allowPublicProjects') === 'on',
      requireSso: formData.get('requireSso') === 'on'
    });
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage system configurations and preferences.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 space-y-2">
          <TabButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<User className="h-4 w-4 mr-2" />}>Profile</TabButton>
          <TabButton active={activeTab === 'workspace'} onClick={() => setActiveTab('workspace')} icon={<Building2 className="h-4 w-4 mr-2" />}>Workspace</TabButton>
          <TabButton active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} icon={<Bell className="h-4 w-4 mr-2" />}>Notifications</TabButton>
          <TabButton active={activeTab === 'security'} onClick={() => setActiveTab('security')} icon={<Shield className="h-4 w-4 mr-2" />}>Security</TabButton>
        </div>
        
        <div className="flex-1">
          {activeTab === 'profile' && (
            <Card className="rounded-2xl border-border/60">
              <CardHeader className="bg-secondary/10 border-b border-border/50">
                <CardTitle>Profile Preferences</CardTitle>
                <CardDescription>Update your personal interface settings.</CardDescription>
              </CardHeader>
              <form onSubmit={handleSaveUserSettings} className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium">Theme</label>
                  <select name="theme" defaultValue={userSettings?.theme || 'system'} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1">
                    <option value="system">System Default</option>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Language</label>
                  <select name="language" defaultValue={userSettings?.language || 'en'} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1">
                    <option value="en">English (US)</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Timezone</label>
                  <select name="timezone" defaultValue={userSettings?.timezone || 'UTC'} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1">
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">Eastern Time</option>
                    <option value="America/Los_Angeles">Pacific Time</option>
                  </select>
                </div>
                <input type="hidden" name="emailNotifications" value={userSettings?.emailNotifications ? 'on' : ''} />
                <input type="hidden" name="browserNotifications" value={userSettings?.browserNotifications ? 'on' : ''} />
                <input type="hidden" name="caseNotifications" value={userSettings?.caseNotifications ? 'on' : ''} />
                <input type="hidden" name="twoFactorEnabled" value={userSettings?.twoFactorEnabled ? 'on' : ''} />
                <Button type="submit" disabled={updateUserMutation.isPending}><Save className="mr-2 h-4 w-4" /> Save Changes</Button>
              </form>
            </Card>
          )}

          {activeTab === 'workspace' && (
            <Card className="rounded-2xl border-border/60">
              <CardHeader className="bg-secondary/10 border-b border-border/50">
                <CardTitle>Workspace Settings</CardTitle>
                <CardDescription>Organization-wide settings and policies.</CardDescription>
              </CardHeader>
              <form onSubmit={handleSaveWorkspaceSettings} className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <input type="checkbox" name="allowPublicProjects" id="allowPublicProjects" defaultChecked={workspaceSettings?.allowPublicProjects} />
                  <label htmlFor="allowPublicProjects" className="text-sm font-medium">Allow Public Projects</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" name="requireSso" id="requireSso" defaultChecked={workspaceSettings?.requireSso} />
                  <label htmlFor="requireSso" className="text-sm font-medium">Require SSO for all users</label>
                </div>
                <Button type="submit" disabled={updateWorkspaceMutation.isPending}><Save className="mr-2 h-4 w-4" /> Save Workspace</Button>
              </form>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card className="rounded-2xl border-border/60">
              <CardHeader className="bg-secondary/10 border-b border-border/50">
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Control how you receive alerts and updates.</CardDescription>
              </CardHeader>
              <form onSubmit={handleSaveUserSettings} className="p-6 space-y-4">
                <input type="hidden" name="theme" value={userSettings?.theme || ''} />
                <input type="hidden" name="language" value={userSettings?.language || ''} />
                <input type="hidden" name="timezone" value={userSettings?.timezone || ''} />
                <input type="hidden" name="twoFactorEnabled" value={userSettings?.twoFactorEnabled ? 'on' : ''} />

                <div className="flex items-center gap-2">
                  <input type="checkbox" name="emailNotifications" id="emailNotifications" defaultChecked={userSettings?.emailNotifications} />
                  <label htmlFor="emailNotifications" className="text-sm font-medium">Email Notifications</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" name="browserNotifications" id="browserNotifications" defaultChecked={userSettings?.browserNotifications} />
                  <label htmlFor="browserNotifications" className="text-sm font-medium">Browser Notifications</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" name="caseNotifications" id="caseNotifications" defaultChecked={userSettings?.caseNotifications} />
                  <label htmlFor="caseNotifications" className="text-sm font-medium">Case Updates</label>
                </div>
                <Button type="submit" disabled={updateUserMutation.isPending}><Save className="mr-2 h-4 w-4" /> Save Notifications</Button>
              </form>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card className="rounded-2xl border-border/60">
              <CardHeader className="bg-secondary/10 border-b border-border/50">
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your authentication and security settings.</CardDescription>
              </CardHeader>
              <form onSubmit={handleSaveUserSettings} className="p-6 space-y-4">
                <input type="hidden" name="theme" value={userSettings?.theme || ''} />
                <input type="hidden" name="language" value={userSettings?.language || ''} />
                <input type="hidden" name="timezone" value={userSettings?.timezone || ''} />
                <input type="hidden" name="emailNotifications" value={userSettings?.emailNotifications ? 'on' : ''} />
                <input type="hidden" name="browserNotifications" value={userSettings?.browserNotifications ? 'on' : ''} />
                <input type="hidden" name="caseNotifications" value={userSettings?.caseNotifications ? 'on' : ''} />

                <div className="flex items-center gap-2">
                  <input type="checkbox" name="twoFactorEnabled" id="twoFactorEnabled" defaultChecked={userSettings?.twoFactorEnabled} />
                  <label htmlFor="twoFactorEnabled" className="text-sm font-medium">Enable Two-Factor Authentication</label>
                </div>
                <Button type="submit" disabled={updateUserMutation.isPending}><Save className="mr-2 h-4 w-4" /> Save Security</Button>
              </form>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, children }: { active: boolean, onClick: () => void, icon: React.ReactNode, children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
        active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
      }`}
    >
      {icon}
      {children}
    </button>
  );
}
