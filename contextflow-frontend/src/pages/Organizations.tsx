import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationService } from '../services/organizationService';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, Skeleton, EmptyState, Button, Dialog, ConfirmDialog } from '../components/ui';
import { Building2, Plus, Clock, Edit2, Trash2, Globe, Users, FolderKanban } from 'lucide-react';
import { formatDateTime } from '../utils';
import { OrganizationForm } from '../components/forms/OrganizationForm';
import { Organization } from '../types';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export function Organizations() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingOrg, setEditingOrg] = useState<Organization | undefined>();
  
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [orgToDelete, setOrgToDelete] = useState<number | null>(null);

  const { data: orgs, isLoading, isError } = useQuery({
    queryKey: ['organizations'],
    queryFn: organizationService.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (data: Partial<Organization>) => organizationService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      toast.success('Organization created successfully');
      setIsDialogOpen(false);
    },
    onError: () => toast.error('Failed to create organization'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Organization> }) => organizationService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      toast.success('Organization updated successfully');
      setIsDialogOpen(false);
    },
    onError: () => toast.error('Failed to update organization'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => organizationService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      toast.success('Organization deleted');
      setDeleteConfirmOpen(false);
      setOrgToDelete(null);
    },
    onError: () => {
      toast.error('Failed to delete organization');
      setDeleteConfirmOpen(false);
    },
  });

  const handleOpenCreate = () => {
    setEditingOrg(undefined);
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (e: React.MouseEvent, org: Organization) => {
    e.stopPropagation();
    setEditingOrg(org);
    setIsDialogOpen(true);
  };

  const handleDeleteRequest = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setOrgToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const executeDelete = () => {
    if (orgToDelete) {
      deleteMutation.mutate(orgToDelete);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Organizations</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-64 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return <EmptyState icon={Building2} title="Failed to load organizations" description="There was an error communicating with the server." />;
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Organizations</h1>
          <p className="text-muted-foreground mt-1">Manage tenant organizations and their overarching settings.</p>
        </div>
        <Button onClick={handleOpenCreate} className="shadow-md">
          <Plus className="mr-2 h-4 w-4" /> New Organization
        </Button>
      </div>

      {!orgs || orgs.length === 0 ? (
        <div className="bg-card rounded-2xl p-12 shadow-sm border border-border/60">
          <EmptyState 
            icon={Building2} 
            title="No organizations found" 
            description="Get started by creating a new organization."
            action={<Button onClick={handleOpenCreate}><Plus className="mr-2 h-4 w-4" /> New Organization</Button>}
          />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>
            {orgs.map((org, index) => {
               const projectsCount = org.projectCount || 0;
               const usersCount = org.memberCount || 0;
               
               return (
                <motion.div
                  key={org.organizationId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <Card className="flex flex-col h-full border-border/60 bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300 rounded-2xl overflow-hidden group">
                    <CardHeader className="pb-4 relative text-center items-center">
                      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex gap-1">
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary bg-background/50 backdrop-blur-sm" onClick={(e) => handleOpenEdit(e, org)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 bg-background/50 backdrop-blur-sm" onClick={(e) => handleDeleteRequest(e, org.organizationId)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-inner mt-2 mb-3 shadow-primary/20">
                         <span className="text-2xl font-bold text-white tracking-wider">{org.name.substring(0,2).toUpperCase()}</span>
                      </div>
                      
                      <CardTitle className="text-xl line-clamp-1 group-hover:text-primary transition-colors">{org.name}</CardTitle>
                      
                      <CardDescription className="line-clamp-2 mt-2 text-sm min-h-[2.5rem] px-2">
                        {org.description || 'No description provided.'}
                      </CardDescription>
                    </CardHeader>
                    
                    <div className="px-6 py-4 grid grid-cols-2 gap-4 border-t border-b border-border/50 bg-secondary/10">
                       <div className="flex flex-col items-center">
                          <div className="flex items-center text-muted-foreground mb-1">
                            <FolderKanban className="h-4 w-4 mr-1.5" />
                            <span className="text-xs font-medium">Projects</span>
                          </div>
                          <span className="text-lg font-semibold">{projectsCount}</span>
                       </div>
                       <div className="flex flex-col items-center border-l border-border/50">
                          <div className="flex items-center text-muted-foreground mb-1">
                            <Users className="h-4 w-4 mr-1.5" />
                            <span className="text-xs font-medium">Members</span>
                          </div>
                          <span className="text-lg font-semibold">{usersCount}</span>
                       </div>
                    </div>

                    <CardFooter className="mt-auto pt-4 pb-4 flex items-center justify-between bg-card text-muted-foreground">
                      <div className="flex items-center text-xs font-medium">
                        <Globe className="mr-1.5 h-3.5 w-3.5" />
                        Tenant ID: {org.organizationId}
                      </div>
                      <div className="flex items-center text-xs font-medium">
                        <Clock className="mr-1.5 h-3.5 w-3.5" />
                        {formatDateTime(org.createdAt).split(',')[0]}
                      </div>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <Dialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen}
        title={editingOrg ? 'Edit Organization' : 'Create Organization'}
        description={editingOrg ? 'Update the details for this organization.' : 'Add a new organization to your workspace.'}
      >
        <OrganizationForm 
          initialData={editingOrg}
          onSubmit={(data) => {
            if (editingOrg) {
              updateMutation.mutate({ id: editingOrg.organizationId, data });
            } else {
              createMutation.mutate(data);
            }
          }}
          isSubmitting={createMutation.isPending || updateMutation.isPending}
          onCancel={() => setIsDialogOpen(false)}
        />
      </Dialog>
      
      <ConfirmDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        title="Delete Organization"
        description="Are you sure you want to delete this organization? All associated projects, teams, and data will be permanently removed. This action cannot be undone."
        onConfirm={executeDelete}
        isConfirming={deleteMutation.isPending}
        confirmText="Delete Organization"
      />
    </div>
  );
}
