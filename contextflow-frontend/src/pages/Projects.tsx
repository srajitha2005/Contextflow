import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { projectService } from '../services/projectService';
import { organizationService } from '../services/organizationService';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, Skeleton, EmptyState, Button, Badge, Dialog, ConfirmDialog } from '../components/ui';
import { FolderKanban, Plus, Clock, Building2, Edit2, Trash2, MoreVertical, LayoutGrid } from 'lucide-react';
import { formatDateTime } from '../utils';
import { ProjectForm } from '../components/forms/ProjectForm';
import { Project } from '../types';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export function Projects() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>();
  
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<number | null>(null);

  const { data: projects, isLoading, isError } = useQuery({
    queryKey: ['projects'],
    queryFn: projectService.getAll,
  });

  const { data: orgs = [] } = useQuery({
    queryKey: ['organizations'],
    queryFn: organizationService.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (data: Partial<Project>) => projectService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project created successfully');
      setIsDialogOpen(false);
    },
    onError: () => toast.error('Failed to create project'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Project> }) => projectService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project updated successfully');
      setIsDialogOpen(false);
    },
    onError: () => toast.error('Failed to update project'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => projectService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project deleted');
      setDeleteConfirmOpen(false);
      setProjectToDelete(null);
    },
    onError: () => {
      toast.error('Failed to delete project');
      setDeleteConfirmOpen(false);
    },
  });

  const handleOpenCreate = () => {
    setEditingProject(undefined);
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (e: React.MouseEvent, project: Project) => {
    e.stopPropagation();
    setEditingProject(project);
    setIsDialogOpen(true);
  };

  const handleDeleteRequest = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setProjectToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const executeDelete = () => {
    if (projectToDelete) {
      deleteMutation.mutate(projectToDelete);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-64 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return <EmptyState icon={FolderKanban} title="Failed to load projects" description="There was an error communicating with the server." />;
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Projects</h1>
          <p className="text-muted-foreground mt-1">Manage software projects and track their progress.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="hidden sm:flex bg-card">
            <LayoutGrid className="mr-2 h-4 w-4" /> Grid View
          </Button>
          <Button onClick={handleOpenCreate} className="shadow-md">
            <Plus className="mr-2 h-4 w-4" /> New Project
          </Button>
        </div>
      </div>

      {!projects || projects.length === 0 ? (
        <div className="bg-card rounded-2xl p-12 shadow-sm border border-border/60">
          <EmptyState 
            icon={FolderKanban} 
            title="No projects found" 
            description="Get started by creating a new project."
            action={<Button onClick={handleOpenCreate}><Plus className="mr-2 h-4 w-4" /> New Project</Button>}
          />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {projects.map((project, index) => {
              // Simulated progress for visual fidelity
              const progress = Math.floor(Math.random() * 60) + 20; 
              
              return (
                <motion.div
                  key={project.projectId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <Card className="flex flex-col h-full border-border/60 bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300 rounded-2xl overflow-hidden group cursor-pointer" onClick={() => navigate(`/cases?projectId=${project.projectId}`)}>
                    <CardHeader className="pb-4 relative">
                      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex gap-1 bg-gradient-to-l from-card via-card to-transparent">
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary bg-background/50 backdrop-blur-sm" onClick={(e) => handleOpenEdit(e, project)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 bg-background/50 backdrop-blur-sm" onClick={(e) => handleDeleteRequest(e, project.projectId)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/80 to-accent/80 flex items-center justify-center shadow-inner flex-shrink-0">
                          <FolderKanban className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1 pr-12">
                          <CardTitle className="text-xl line-clamp-1 group-hover:text-primary transition-colors">{project.name}</CardTitle>
                          <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                            <Building2 className="h-3 w-3" />
                            <span className="truncate">{project.organization?.name || 'No Organization'}</span>
                          </div>
                        </div>
                      </div>
                      
                      <CardDescription className="line-clamp-2 mt-4 text-sm min-h-[2.5rem]">
                        {project.description || 'No description provided for this project.'}
                      </CardDescription>
                    </CardHeader>
                    
                    <div className="px-6 py-2">
                       <div className="flex justify-between items-center mb-1.5">
                         <span className="text-xs font-medium text-muted-foreground">Progress</span>
                         <span className="text-xs font-bold text-foreground">{progress}%</span>
                       </div>
                       <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                         <div className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" style={{ width: `${progress}%` }} />
                       </div>
                    </div>

                    <CardFooter className="mt-auto pt-6 pb-5 flex items-center justify-between">
                      <div className="flex -space-x-2">
                         {[...Array(3)].map((_, i) => (
                           <div key={i} className="h-8 w-8 rounded-full border-2 border-card bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground shadow-sm z-10" style={{ zIndex: 10 - i }}>
                             U{i+1}
                           </div>
                         ))}
                         <div className="h-8 w-8 rounded-full border-2 border-card bg-secondary flex items-center justify-center text-[10px] font-bold text-foreground shadow-sm z-0">
                           +4
                         </div>
                      </div>
                      <div className="flex items-center text-xs font-medium text-muted-foreground bg-secondary/50 px-2.5 py-1 rounded-full">
                        <Clock className="mr-1.5 h-3.5 w-3.5" />
                        {formatDateTime(project.createdAt).split(',')[0]}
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
        title={editingProject ? 'Edit Project' : 'Create Project'}
        description={editingProject ? 'Update the details for this project.' : 'Add a new project to your workspace.'}
      >
        <ProjectForm 
          initialData={editingProject}
          organizations={orgs}
          onSubmit={(data) => {
            if (editingProject) {
              updateMutation.mutate({ id: editingProject.projectId, data });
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
        title="Delete Project"
        description="Are you sure you want to delete this project? All associated engineering cases and data will be permanently removed. This action cannot be undone."
        onConfirm={executeDelete}
        isConfirming={deleteMutation.isPending}
        confirmText="Delete Project"
      />
    </div>
  );
}
