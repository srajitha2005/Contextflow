import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { teamService } from '../services/teamService';
import { organizationService } from '../services/organizationService';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, Skeleton, EmptyState, Button, Dialog, ConfirmDialog } from '../components/ui';
import { Users, Plus, Edit2, Trash2, Building2, User, Zap, Activity } from 'lucide-react';
import { formatDateTime } from '../utils';
import { TeamForm } from '../components/forms/TeamForm';
import { Team } from '../types';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export function Teams() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | undefined>();
  
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [teamToDelete, setTeamToDelete] = useState<number | null>(null);

  const { data: teams, isLoading, isError } = useQuery({
    queryKey: ['teams'],
    queryFn: teamService.getAll,
  });

  const { data: orgs = [] } = useQuery({
    queryKey: ['organizations'],
    queryFn: organizationService.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (data: Partial<Team>) => teamService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Team created successfully');
      setIsDialogOpen(false);
    },
    onError: () => toast.error('Failed to create team'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Team> }) => teamService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Team updated successfully');
      setIsDialogOpen(false);
    },
    onError: () => toast.error('Failed to update team'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => teamService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Team deleted');
      setDeleteConfirmOpen(false);
      setTeamToDelete(null);
    },
    onError: () => {
      toast.error('Failed to delete team');
      setDeleteConfirmOpen(false);
    },
  });

  const handleOpenCreate = () => {
    setEditingTeam(undefined);
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (e: React.MouseEvent, team: Team) => {
    e.stopPropagation();
    setEditingTeam(team);
    setIsDialogOpen(true);
  };

  const handleDeleteRequest = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setTeamToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const executeDelete = () => {
    if (teamToDelete) {
      deleteMutation.mutate(teamToDelete);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Teams</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-64 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return <EmptyState icon={Users} title="Failed to load teams" description="There was an error communicating with the server." />;
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Teams</h1>
          <p className="text-muted-foreground mt-1">Manage working groups and engineering pods.</p>
        </div>
        <Button onClick={handleOpenCreate} className="shadow-md">
          <Plus className="mr-2 h-4 w-4" /> Create Team
        </Button>
      </div>

      {!teams || teams.length === 0 ? (
        <div className="bg-card rounded-2xl p-12 shadow-sm border border-border/60">
          <EmptyState 
            icon={Users} 
            title="No teams found" 
            description="Get started by creating a new team."
            action={<Button onClick={handleOpenCreate}><Plus className="mr-2 h-4 w-4" /> Create Team</Button>}
          />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {teams.map((team, index) => {
               const membersCount = team.memberCount || 0;
               const projectsCount = team.projectCount || 0;
               const velocityVal = team.velocity ? Math.round(team.velocity) : 0;
               
               return (
                <motion.div
                  key={team.teamId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <Card className="flex flex-col h-full border-border/60 bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300 rounded-2xl overflow-hidden group">
                    <CardHeader className="pb-4 relative items-center text-center">
                      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex gap-1">
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary bg-background/50 backdrop-blur-sm" onClick={(e) => handleOpenEdit(e, team)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 bg-background/50 backdrop-blur-sm" onClick={(e) => handleDeleteRequest(e, team.teamId)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary/80 to-secondary/80 flex items-center justify-center shadow-inner mt-2 mb-3">
                         <Users className="h-6 w-6 text-white" />
                      </div>
                      
                      <CardTitle className="text-xl line-clamp-1 group-hover:text-primary transition-colors">{team.name}</CardTitle>
                      
                      <CardDescription className="flex items-center justify-center mt-2 text-sm">
                         <Building2 className="h-3.5 w-3.5 mr-1.5 opacity-70" />
                         <span className="truncate max-w-[150px]">{team.organizationName || team.organization?.name || 'No Organization'}</span>
                      </CardDescription>
                    </CardHeader>
                    
                    <div className="px-6 py-4 grid grid-cols-3 gap-2 border-t border-b border-border/50 bg-secondary/10">
                       <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-background shadow-sm border border-border/50">
                          <User className="h-4 w-4 text-muted-foreground mb-1" />
                          <span className="text-lg font-bold">{membersCount}</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-medium">Members</span>
                       </div>
                       <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-background shadow-sm border border-border/50">
                          <Activity className="h-4 w-4 text-primary mb-1" />
                          <span className="text-lg font-bold">{projectsCount}</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-medium">Projects</span>
                       </div>
                       <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-background shadow-sm border border-border/50">
                          <Zap className="h-4 w-4 text-amber-500 mb-1" />
                          <span className="text-lg font-bold">{velocityVal}%</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-medium">Velocity</span>
                       </div>
                    </div>

                    <CardFooter className="mt-auto pt-4 pb-4 flex items-center justify-between text-xs text-muted-foreground bg-card">
                      <div className="flex -space-x-2">
                         {[...Array(Math.min(5, membersCount))].map((_, i) => (
                           <div key={i} className={`h-6 w-6 rounded-full border-2 border-card flex items-center justify-center text-[8px] font-bold text-white shadow-sm z-10 ${['bg-primary', 'bg-accent', 'bg-indigo-500', 'bg-emerald-500', 'bg-amber-500'][i % 5]}`} style={{ zIndex: 10 - i }}>
                             {String.fromCharCode(65 + i)}
                           </div>
                         ))}
                         {membersCount > 5 && (
                           <div className="h-6 w-6 rounded-full border-2 border-card bg-muted flex items-center justify-center text-[8px] font-bold text-foreground shadow-sm z-0">
                             +{membersCount - 5}
                           </div>
                         )}
                      </div>
                      <div className="flex items-center font-medium">
                        Added {formatDateTime(team.createdAt).split(',')[0]}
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
        title={editingTeam ? 'Edit Team' : 'Create Team'}
        description={editingTeam ? 'Update the details for this team.' : 'Add a new engineering team.'}
      >
        <TeamForm 
          initialData={editingTeam}
          organizations={orgs}
          onSubmit={(data) => {
            if (editingTeam) {
              updateMutation.mutate({ id: editingTeam.teamId, data });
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
        title="Delete Team"
        description="Are you sure you want to delete this team? Members will be unassigned and projects may be orphaned. This action cannot be undone."
        onConfirm={executeDelete}
        isConfirming={deleteMutation.isPending}
        confirmText="Delete Team"
      />
    </div>
  );
}
