import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '../services/userService';
import { teamService } from '../services/teamService';
import { Card, Skeleton, EmptyState, Button, Dialog, ConfirmDialog, Input, Badge } from '../components/ui';
import { Avatar } from '../components/ui/Avatar';
import { User as UserIcon, Plus, Edit2, Trash2, Search, Mail, Building2, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { User } from '../types';
import { UserForm } from '../components/forms/UserForm';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export function Users() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<number | null>(null);
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const { data: users, isLoading, isError } = useQuery({
    queryKey: ['users'],
    queryFn: userService.getAll,
  });

  const { data: teams = [] } = useQuery({
    queryKey: ['teams'],
    queryFn: teamService.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (data: Partial<User>) => userService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User created successfully');
      setIsDialogOpen(false);
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<User> }) => userService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User updated successfully');
      setIsDialogOpen(false);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => userService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User removed');
      setDeleteConfirmOpen(false);
      setUserToDelete(null);
    },
    onError: () => {
      toast.error('Failed to remove user');
      setDeleteConfirmOpen(false);
    },
  });

  const filteredUsers = useMemo(() => {
    if (!users) return [];
    return users.filter(u => 
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredUsers, currentPage]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleOpenCreate = () => {
    setEditingUser(undefined);
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (e: React.MouseEvent, user: User) => {
    e.stopPropagation();
    setEditingUser(user);
    setIsDialogOpen(true);
  };

  const handleDeleteRequest = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setUserToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const executeDelete = () => {
    if (userToDelete) {
      deleteMutation.mutate(userToDelete);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role?.toUpperCase()) {
      case 'ADMIN': return 'destructive';
      case 'MANAGER': return 'warning';
      case 'ENGINEER': return 'primary';
      default: return 'outline';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight">Employee Directory</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-64 w-full rounded-[24px]" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return <EmptyState icon={UserIcon} title="Failed to load users" description="There was an error communicating with the server." />;
  }

  return (
    <div className="space-y-8 pb-10 pt-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Employee Directory</h1>
          <p className="text-muted-foreground mt-2 text-lg">Manage user access and roles across the organization.</p>
        </div>
        <Button onClick={handleOpenCreate} className="shadow-md">
          <Plus className="mr-2 h-4 w-4" /> Add User
        </Button>
      </div>

      <div className="bg-card/50 backdrop-blur-sm rounded-[24px] p-5 shadow-sm border border-border/50 flex flex-col sm:flex-row gap-5 justify-between items-center">
        <div className="relative w-full sm:w-96 group">
          <Search className="absolute left-4 top-3 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            type="search" 
            placeholder="Search by name, email, or role..." 
            className="pl-12 h-11 bg-secondary/5 border-border/50 focus:border-primary focus:bg-background rounded-xl transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="text-sm font-semibold text-muted-foreground bg-secondary/5 px-4 py-2 rounded-xl border border-border/50">
          <span className="text-foreground font-bold">{filteredUsers.length}</span> Users Total
        </div>
      </div>

      {paginatedUsers.length === 0 ? (
        <div className="bg-card rounded-[24px] p-16 shadow-sm border border-border/50">
          <EmptyState 
            icon={UserIcon} 
            title="No users found" 
            description={searchTerm ? "Try adjusting your search criteria." : "Get started by adding a new user."}
            action={!searchTerm && <Button onClick={handleOpenCreate} className="mt-4"><Plus className="mr-2 h-4 w-4" /> Add User</Button>}
          />
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence>
              {paginatedUsers.map((user, index) => {
                 const isOnline = Math.random() > 0.3; // Simulated online status
                 
                 return (
                  <motion.div
                    key={user.userId}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05, duration: 0.2 }}
                  >
                    <Card className="flex flex-col h-full border-border/50 bg-card hover:shadow-xl hover:border-primary/40 transition-all duration-300 rounded-[24px] overflow-hidden group hover:-translate-y-1">
                      <div className="h-28 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20 relative">
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex gap-2">
                           <button className="p-2 bg-background/80 hover:bg-background text-muted-foreground hover:text-primary transition-all rounded-xl shadow-sm backdrop-blur-md" onClick={(e) => handleOpenEdit(e, user)}>
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button className="p-2 bg-background/80 hover:bg-background text-muted-foreground hover:text-destructive transition-all rounded-xl shadow-sm backdrop-blur-md" onClick={(e) => handleDeleteRequest(e, user.userId)}>
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="px-6 relative -mt-14 text-center pb-5 flex flex-col items-center">
                        <div className="ring-4 ring-card rounded-full bg-card inline-block">
                          <Avatar name={user.name} size="xl" isOnline={isOnline} showStatus={true} />
                        </div>
                        
                        <h3 className="mt-4 text-xl font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">{user.name}</h3>
                        <Badge variant={getRoleColor(user.role) as any} className="mt-2 text-[10px] uppercase font-bold tracking-wider shadow-sm">
                          {user.role}
                        </Badge>
                      </div>
                      
                      <div className="px-6 py-5 flex-1 flex flex-col gap-4 border-t border-border/30 bg-secondary/5">
                        <div className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors group/link cursor-pointer">
                          <div className="h-8 w-8 rounded-full bg-secondary/10 flex items-center justify-center mr-3 group-hover/link:bg-primary/10 transition-colors">
                            <Mail className="h-4 w-4 text-muted-foreground group-hover/link:text-primary transition-colors" />
                          </div>
                          <span className="truncate font-medium">{user.email}</span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <div className="h-8 w-8 rounded-full bg-secondary/10 flex items-center justify-center mr-3">
                            <Building2 className="h-4 w-4" />
                          </div>
                          <span className="truncate font-medium">{user.team?.name || 'No Team Assigned'}</span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <div className="h-8 w-8 rounded-full bg-secondary/10 flex items-center justify-center mr-3">
                            <Phone className="h-4 w-4" />
                          </div>
                          <span className="truncate font-medium text-muted-foreground/60">Not provided</span>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 mt-10">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="h-11 w-11 p-0 rounded-xl shadow-sm border-border/50 bg-card hover:bg-secondary/10 hover:text-primary"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="text-sm font-bold px-6 bg-card py-2.5 rounded-xl shadow-sm border border-border/50 text-foreground">
                 Page {currentPage} of {totalPages}
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="h-11 w-11 p-0 rounded-xl shadow-sm border-border/50 bg-card hover:bg-secondary/10 hover:text-primary"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          )}
        </>
      )}

      <Dialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen}
        title={editingUser ? 'Edit User' : 'Add New User'}
        description={editingUser ? 'Update user roles and team assignment.' : 'Invite a new user to the platform.'}
      >
        <UserForm 
          initialData={editingUser}
          teams={teams}
          onSubmit={async (data) => {
            if (editingUser) {
              await updateMutation.mutateAsync({ id: editingUser.userId, data });
            } else {
              await createMutation.mutateAsync(data);
            }
          }}
          isSubmitting={createMutation.isPending || updateMutation.isPending}
          onCancel={() => setIsDialogOpen(false)}
        />
      </Dialog>
      
      <ConfirmDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        title="Remove User"
        description="Are you sure you want to remove this user from the organization? They will lose access to all projects and cases."
        onConfirm={executeDelete}
        isConfirming={deleteMutation.isPending}
        confirmText="Remove User"
      />
    </div>
  );
}
