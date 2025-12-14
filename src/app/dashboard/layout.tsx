'use client';

import { ReactNode, useEffect, useMemo, memo, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/features/auth/store';
import Link from 'next/link';
import Image from 'next/image';
import { useLogout } from '@/features/auth/api/useAuth';
import { ThemeSwitcher } from '@/components/layout/ThemeSwitcher';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import {
  LogOut,
  Loader2,
  Menu,
  User,
  Settings as SettingsIcon,
  ChevronDown,
  LayoutDashboard,
  Home,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  getNavigationForRole,
  roleDisplayNames,
  roleBadgeColors,
  UserRole,
} from '@/lib/utils/role-permissions';
import { useRealtimeNotifications } from '@/features/notifications/hooks/useRealtimeNotifications';
import { useUnreadReceivedEmails } from '@/features/messages/hooks/useUnreadReceivedEmails';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, user, isLoading } = useAuthStore();
  const logoutMutation = useLogout();
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Get role-based navigation items (must be called before any early returns)
  const allNavItems = useMemo(() => {
    if (!user?.role) return [];
    return getNavigationForRole(user.role as UserRole);
  }, [user?.role]);

  useEffect(() => {
    // Only redirect if auth check is complete (not loading) and user is not authenticated
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Real-time notifications
  useRealtimeNotifications();

  // Get unread received emails count for badge (agents/admins only)
  const { data: unreadReceivedEmailsCount } = useUnreadReceivedEmails();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="mt-4 text-muted-foreground">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  // Show loading state while redirecting
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="mt-4 text-muted-foreground">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  const getInitials = () => {
    if (!user) return '??';
    return `${user.firstName?.charAt(0) || ''}${user.lastName?.charAt(0) || ''}`.toUpperCase();
  };

  const getRoleBadgeColor = (role?: string) => {
    if (!role) return '';
    return roleBadgeColors[role as UserRole] || '';
  };

  const getRoleDisplayName = (role?: string) => {
    if (!role) return 'Unknown';
    return roleDisplayNames[role as UserRole] || role;
  };

  return (
    <div className="h-screen bg-background overflow-hidden flex flex-col">
      {/* Top Navigation */}
      <header className="flex-shrink-0 z-50 w-full border-b border-[#4346db] bg-[#440149] dark:bg-background dark:border-border backdrop-blur supports-[backdrop-filter]:bg-[#440149]/95 dark:supports-[backdrop-filter]:bg-background/95">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo Section */}
            <div className="flex items-center space-x-4">
              {/* Mobile Menu Button */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="w-64 bg-[#2c014f] dark:bg-sidebar border-r border-[#4346db] dark:border-sidebar-border"
                >
                  <SheetHeader>
                    <SheetTitle className="text-left text-white dark:text-sidebar-foreground">
                      {t('dashboard.navigation')}
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="mt-6 space-y-2">
                    {allNavItems.map((item) => {
                      const badgeCount =
                        item.href === '/dashboard/messages' && unreadReceivedEmailsCount
                          ? unreadReceivedEmailsCount
                          : undefined;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={cn(
                            'flex items-center justify-between space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer',
                            pathname === item.href
                              ? 'bg-[#91008e] dark:bg-sidebar-accent text-white dark:text-sidebar-accent-foreground shadow-lg shadow-[#91008e]/30 dark:shadow-sidebar-accent/30'
                              : 'text-white/90 dark:text-sidebar-foreground/90 hover:bg-white/10 dark:hover:bg-sidebar-accent/20 hover:text-white dark:hover:text-sidebar-accent-foreground'
                          )}
                        >
                          <div className="flex items-center space-x-3">
                            <item.icon className="h-4 w-4" />
                            <span>{item.titleKey ? t(item.titleKey) : item.title}</span>
                          </div>
                          {badgeCount && badgeCount > 0 && (
                            <Badge
                              variant="secondary"
                              className="ml-auto h-5 w-5 flex items-center justify-center p-0 text-xs"
                            >
                              {badgeCount}
                            </Badge>
                          )}
                        </Link>
                      );
                    })}
                  </nav>
                  <Separator className="my-4" />
                  <div className="space-y-3 px-4">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-white/80 dark:text-sidebar-foreground/80 uppercase tracking-wider">
                        {t('settings.appearance.title')}
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <p className="text-xs text-white/80 dark:text-sidebar-foreground/80 mb-1.5">
                            {t('settings.appearance.languageLabel')}
                          </p>
                          <LanguageSwitcher />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-white/80 dark:text-sidebar-foreground/80 mb-1.5">
                            {t('settings.appearance.themeLabel')}
                          </p>
                          <ThemeSwitcher />
                        </div>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>

              <Link href="/dashboard" className="flex items-center space-x-3 cursor-pointer">
                <div className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg p-1.5">
                  <Image
                    src="/images/app-logo.png"
                    alt="Patrick Travel Service"
                    width={70}
                    height={70}
                    className="object-contain"
                    style={{ width: 'auto', height: 'auto' }}
                    priority
                  />
                </div>
                <span className="hidden font-bold sm:inline-block text-white dark:text-sidebar-foreground text-lg">
                  Patrick Travel Service
                </span>
              </Link>
            </div>

            {/* Right Section - Theme, Language & User Info */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Language Switcher - Always visible */}
              <div className="flex items-center">
                <LanguageSwitcher />
              </div>

              {/* Theme Switcher - Always visible */}
              <div className="flex items-center">
                <ThemeSwitcher />
              </div>

              <Separator orientation="vertical" className="h-6 hidden sm:block bg-white/20" />

              {/* User Profile Dropdown - Shows only initials */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-auto p-1 ">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="text-sm font-medium bg-white/40 text-slate-200">
                        {getInitials()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user?.firstName} {user?.lastName}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                      <Badge className={cn('w-fit mt-1', getRoleBadgeColor(user?.role))}>
                        {getRoleDisplayName(user?.role)}
                      </Badge>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/" className="flex items-center">
                      <Home className="mr-2 h-4 w-4" />
                      <span>{t('dashboard.goBackToSite')}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/profile" className="flex items-center">
                      <User className="mr-2 h-4 w-4" />
                      <span>{t('profile.title')}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/settings" className="flex items-center">
                      <SettingsIcon className="mr-2 h-4 w-4" />
                      <span>{t('settings.title')}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => logoutMutation.mutate()}
                    disabled={logoutMutation.isPending}
                    className="text-red-600 focus:text-red-600"
                  >
                    {logoutMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        <span>{t('auth.loggingOut')}</span>
                      </>
                    ) : (
                      <>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>{t('auth.logout')}</span>
                      </>
                    )}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-w-0 overflow-hidden">
        {/* Sidebar - Fixed */}
        <aside className="hidden md:block w-64 border-r border-[#4346db] dark:border-sidebar-border bg-[#2c014f] dark:bg-sidebar overflow-y-auto flex-shrink-0">
          <nav className="p-4 space-y-2">
            {/* Role-Based Navigation */}
            {allNavItems.map((item) => {
              // Add badge for Messages link with unread received emails count
              const badgeCount =
                item.href === '/dashboard/messages' && unreadReceivedEmailsCount
                  ? unreadReceivedEmailsCount
                  : undefined;

              return (
                <NavLink
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  isActive={pathname === item.href}
                  badge={badgeCount}
                >
                  {item.titleKey ? t(item.titleKey) : item.title}
                </NavLink>
              );
            })}
          </nav>
        </aside>

        {/* Main Content - Scrollable */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-background text-foreground overflow-y-auto">
          <div className="mx-auto max-w-7xl min-w-0">{children}</div>
        </main>
      </div>
    </div>
  );
}

// PERFORMANCE: Memoize NavLink to prevent unnecessary re-renders
const NavLink = memo(function NavLink({
  href,
  icon: Icon,
  isActive,
  badge,
  children,
}: {
  href: string;
  icon: any;
  isActive?: boolean;
  badge?: number;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center justify-between space-x-3 px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer',
        isActive
          ? 'bg-[#91008e] dark:bg-sidebar-accent text-white dark:text-sidebar-accent-foreground shadow-lg shadow-[#91008e]/30 dark:shadow-sidebar-accent/30'
          : 'text-white/90 dark:text-sidebar-foreground/90 hover:bg-white/10 dark:hover:bg-sidebar-accent/20 hover:text-white dark:hover:text-sidebar-accent-foreground'
      )}
    >
      <div className="flex items-center space-x-3">
        <Icon className="h-4 w-4" />
        <span>{children}</span>
      </div>
      {badge && badge > 0 && (
        <Badge
          variant="secondary"
          className="ml-auto h-5 w-5 flex items-center justify-center p-0 text-xs"
        >
          {badge}
        </Badge>
      )}
    </Link>
  );
});
