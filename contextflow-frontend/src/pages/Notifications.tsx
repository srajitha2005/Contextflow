import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationService } from '../services/notificationService';
import { Card, Skeleton, EmptyState, Button, Badge } from '../components/ui';
import { Bell, Check, Trash2 } from 'lucide-react';
import { formatDateTime } from '../utils';
import toast from 'react-hot-toast';

export function Notifications() {
  const queryClient = useQueryClient();
  
  const { data: notifications, isLoading, isError } = useQuery({
    queryKey: ['notifications'],
    queryFn: notificationService.getAll,
  });

  const markAsReadMutation = useMutation({
    mutationFn: (id: number) => notificationService.update(id, { isRead: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
    onError: () => toast.error('Failed to mark notification as read'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => notificationService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      toast.success('Notification deleted');
    },
    onError: () => toast.error('Failed to delete notification'),
  });

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return <EmptyState icon={Bell} title="Failed to load notifications" description="There was an error communicating with the server." />;
  }

  if (!notifications || notifications.length === 0) {
    return (
      <EmptyState 
        icon={Bell} 
        title="All caught up!" 
        description="You have no notifications at the moment."
      />
    );
  }

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            Notifications
            {unreadCount > 0 && (
              <Badge variant="destructive" className="rounded-full px-2.5">{unreadCount} new</Badge>
            )}
          </h1>
        </div>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <Card 
            key={notif.notificationId} 
            className={`p-4 transition-colors ${notif.isRead ? 'bg-card/50 opacity-75' : 'bg-card border-primary/20 shadow-sm'}`}
          >
            <div className="flex gap-4">
              <div className="mt-1">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${notif.isRead ? 'bg-muted text-muted-foreground' : 'bg-primary/10 text-primary'}`}>
                  <Bell className="h-5 w-5" />
                </div>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className={`font-medium ${notif.isRead ? 'text-foreground' : 'text-primary'}`}>
                    {notif.title}
                  </h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                    {formatDateTime(notif.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{notif.message}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs bg-secondary px-2 py-1 rounded-md text-secondary-foreground">
                    To: {notif.user?.name || 'System'}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                {!notif.isRead && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    title="Mark as read"
                    onClick={() => markAsReadMutation.mutate(notif.notificationId)}
                    disabled={markAsReadMutation.isPending}
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive" 
                  title="Delete"
                  onClick={() => deleteMutation.mutate(notif.notificationId)}
                  disabled={deleteMutation.isPending}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
