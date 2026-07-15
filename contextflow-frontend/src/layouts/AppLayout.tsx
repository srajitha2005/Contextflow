import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { notificationService } from '../services/notificationService';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  User as UserIcon,
  FolderKanban, 
  Briefcase, 
  Menu,
  Bell,
  Search,
  Moon,
  Sun,
  Settings,
  ChevronLeft,
  ChevronRight,
  FileBarChart,
  LineChart,
  LogOut,
  X
} from 'lucide-react';
import { cn } from '../utils';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { AnimatePresence, motion } from 'framer-motion';
import { Avatar } from '../components/ui/Avatar';

const topNavigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Engineering Cases', href: '/cases', icon: Briefcase },
  { name: 'Projects', href: '/projects', icon: FolderKanban },
  { name: 'Organizations', href: '/organizations', icon: Building2 },
  { name: 'Teams', href: '/teams', icon: Users },
  { name: 'Users', href: '/users', icon: UserIcon },
];

const bottomNavigation = [
  { name: 'Reports', href: '/reports', icon: FileBarChart },
  { name: 'Analytics', href: '/analytics', icon: LineChart },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { user } = useAuth();

  const { data: notifications } = useQuery({
    queryKey: ['notifications'],
    queryFn: notificationService.getAll,
  });
  
  const unreadCount = notifications?.filter(n => !n.isRead).length || 0;

  const handleGlobalSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      navigate('/search');
    }
  };

  const sidebarWidth = collapsed ? 'w-20' : 'w-64';

  const NavItem = ({ item, isCollapsed, onClick }: { item: any, isCollapsed?: boolean, onClick?: () => void }) => {
    const isActive = location.pathname === item.href || (location.pathname.startsWith(item.href) && item.href !== '/');
    
    return (
      <Link
        to={item.href}
        onClick={onClick}
        title={isCollapsed ? item.name : undefined}
        className={cn(
          isActive
            ? 'bg-white/10 text-white shadow-lg shadow-black/20 ring-1 ring-white/20'
            : 'text-white/70 hover:bg-white/5 hover:text-white',
          'group flex items-center px-3 py-3 text-sm font-medium rounded-xl transition-all duration-200 relative',
          isCollapsed && 'justify-center px-0'
        )}
      >
        {isActive && !isCollapsed && (
          <motion.div layoutId="activeNav" className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r-full shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
        )}
        <item.icon className={cn("flex-shrink-0 h-5 w-5", !isCollapsed && "mr-3", isActive ? "text-white" : "text-white/70 group-hover:text-white")} />
        {!isCollapsed && <span>{item.name}</span>}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex overflow-hidden font-sans transition-colors duration-200">
      
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            className="fixed inset-0 z-50 flex md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <motion.div 
              className="relative flex w-72 flex-col bg-gradient-to-b from-[#6B0F1A] to-[#4A0812] pt-5 pb-4 shadow-2xl"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            >
              <div className="absolute right-2 top-2">
                <button onClick={() => setSidebarOpen(false)} className="p-2 text-white/70 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex items-center px-6 font-bold text-2xl text-white tracking-tight drop-shadow-md">
                ContextFlow
              </div>
              <div className="mt-8 flex h-full flex-col justify-between px-4 space-y-1 overflow-y-auto">
                <div className="space-y-1.5">
                  {topNavigation.map((item) => (
                    <NavItem key={item.name} item={item} onClick={() => setSidebarOpen(false)} />
                  ))}
                </div>
                <div className="space-y-1.5 pb-4">
                  <div className="px-3 py-2 text-xs font-semibold text-white/50 uppercase tracking-wider">System</div>
                  {bottomNavigation.map((item) => (
                    <NavItem key={item.name} item={item} onClick={() => setSidebarOpen(false)} />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <div className={cn("hidden md:flex md:flex-col transition-all duration-300 ease-in-out relative z-20 shadow-2xl sidebar-gradient-light dark:sidebar-gradient-dark", sidebarWidth)}>
        <div className="flex h-20 flex-shrink-0 items-center justify-between px-6 border-b border-white/10">
          {!collapsed && <span className="font-bold text-2xl text-white tracking-tight whitespace-nowrap overflow-hidden drop-shadow-md">ContextFlow</span>}
          {collapsed && <span className="font-bold text-2xl text-white mx-auto drop-shadow-md">CF</span>}
        </div>
        
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3.5 top-24 bg-card border border-border shadow-md rounded-full p-1.5 text-muted-foreground hover:text-primary transition-all z-30 hover:scale-110"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>

        <div className="flex flex-1 flex-col justify-between overflow-y-auto overflow-x-hidden pt-6 pb-4 px-4">
          <nav className="space-y-2">
            {topNavigation.map((item) => (
              <NavItem key={item.name} item={item} isCollapsed={collapsed} />
            ))}
          </nav>
          
          <nav className="space-y-2 border-t pt-6 border-white/10">
            {!collapsed && <div className="px-3 py-1 text-xs font-semibold text-white/50 uppercase tracking-wider">System</div>}
            {bottomNavigation.map((item) => (
              <NavItem key={item.name} item={item} isCollapsed={collapsed} />
            ))}
          </nav>
        </div>
        
        {/* Workspace Switcher / Profile snippet at bottom of sidebar (optional extension based on user request) */}
        {!collapsed && (
          <div className="p-4 border-t border-white/10 m-4 bg-white/5 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-colors">
             <div className="flex items-center gap-3 overflow-hidden">
               <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                 <Building2 className="h-4 w-4 text-white" />
               </div>
               <div className="flex flex-col truncate">
                 <span className="text-xs font-medium text-white truncate">Acme Corp</span>
                 <span className="text-[10px] text-white/60">Free Plan</span>
               </div>
             </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col h-screen overflow-hidden relative bg-background">
        {/* Top Header */}
        <header className="sticky top-0 z-10 flex h-20 flex-shrink-0 bg-card/80 backdrop-blur-xl border-b border-border/50 shadow-sm transition-colors duration-200">
          <button
            type="button"
            className="border-r border-border/50 px-4 text-muted-foreground hover:bg-secondary/10 focus:outline-none md:hidden transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex flex-1 justify-between px-4 md:px-8 items-center">
            <div className="flex flex-1 items-center max-w-2xl">
              <div className="relative w-full text-muted-foreground focus-within:text-foreground transition-colors group">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <Search className="h-4 w-4 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  className="block h-11 w-full rounded-full border border-input bg-secondary/5 dark:bg-black/20 py-2 pl-12 pr-12 text-sm placeholder:text-muted-foreground focus:border-primary focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 shadow-sm"
                  placeholder="Search across workspace... (Press '/')"
                  type="search"
                  onKeyDown={handleGlobalSearch}
                  onClick={() => navigate('/search')}
                  readOnly
                />
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                  <kbd className="hidden sm:inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground shadow-sm">
                    <span className="text-xs">⌘</span>K
                  </kbd>
                </div>
              </div>
            </div>
            
            <div className="ml-4 flex items-center md:ml-6 space-x-2 sm:space-x-4">
              <button
                type="button"
                className="rounded-full p-2.5 text-muted-foreground hover:bg-secondary/10 hover:text-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              
              <button
                type="button"
                onClick={() => navigate('/notifications')}
                className="relative rounded-full p-2.5 text-muted-foreground hover:bg-secondary/10 hover:text-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive"></span>
                  </span>
                )}
              </button>

              <div className="relative ml-2">
                <button 
                  className="flex items-center space-x-3 hover:bg-secondary/10 p-1.5 pr-3 rounded-full transition-colors border border-transparent hover:border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  onClick={() => setProfileOpen(!profileOpen)}
                >
                  <Avatar name={user?.name} size="sm" isOnline={true} showStatus={true} />
                  <span className="text-sm font-medium hidden sm:block text-foreground">{user?.name}</span>
                </button>
                
                <AnimatePresence>
                  {profileOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-64 origin-top-right rounded-2xl bg-card shadow-xl ring-1 ring-black/5 border border-border z-50 overflow-hidden"
                      >
                        <div className="px-5 py-4 border-b border-border bg-secondary/5 flex items-center gap-3">
                          <Avatar name={user?.name} size="md" />
                          <div className="flex flex-col overflow-hidden">
                            <p className="text-sm font-bold text-foreground truncate">{user?.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                          </div>
                        </div>
                        <div className="p-2">
                          <Link to="/settings" className="flex items-center px-3 py-2 text-sm rounded-lg hover:bg-secondary/10 text-foreground transition-colors" onClick={() => setProfileOpen(false)}>
                            <Settings className="mr-3 h-4 w-4 text-muted-foreground" /> Account Settings
                          </Link>
                          <div className="my-1 border-t border-border/50"></div>
                          <button className="flex items-center w-full px-3 py-2 text-sm text-destructive rounded-lg hover:bg-destructive/10 text-left transition-colors" onClick={() => setProfileOpen(false)}>
                            <LogOut className="mr-3 h-4 w-4" /> Sign out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-background p-4 md:p-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full max-w-7xl mx-auto"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
