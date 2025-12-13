// Role-based permissions and navigation

import {
  LayoutDashboard,
  Briefcase,
  FileText,
  MessageSquare,
  Bell,
  User,
  Users,
  Settings,
  BarChart3,
  Shield,
  HelpCircle,
  FileCheck,
  FolderTree,
  LucideIcon,
} from 'lucide-react';

export type UserRole = 'CLIENT' | 'AGENT' | 'ADMIN';

export interface NavItem {
  title: string;
  titleKey?: string; // Translation key for title
  href: string;
  icon: LucideIcon;
  roles: UserRole[];
  description?: string;
  descriptionKey?: string; // Translation key for description
}

// Navigation items with role-based access
export const navigationItems: NavItem[] = [
  {
    title: 'Dashboard',
    titleKey: 'dashboard.navItems.dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    roles: ['CLIENT', 'AGENT', 'ADMIN'],
    description: 'Overview and quick actions',
    descriptionKey: 'dashboard.navItems.dashboardDesc',
  },
  {
    title: 'My Cases',
    titleKey: 'dashboard.navItems.myCases',
    href: '/dashboard/my-cases',
    icon: Briefcase,
    roles: ['CLIENT'],
    description: 'View your immigration cases',
    descriptionKey: 'dashboard.navItems.myCasesDesc',
  },
  {
    title: 'Cases',
    titleKey: 'dashboard.navItems.cases',
    href: '/dashboard/cases',
    icon: Briefcase,
    roles: ['AGENT', 'ADMIN'],
    description: 'Manage immigration cases',
    descriptionKey: 'dashboard.navItems.casesDesc',
  },
  {
    title: 'Resources',
    titleKey: 'dashboard.navItems.resources',
    href: '/dashboard/resources',
    icon: FileCheck,
    roles: ['CLIENT'],
    description: 'Download templates and forms',
    descriptionKey: 'dashboard.navItems.resourcesDesc',
  },
  {
    title: 'Messages',
    titleKey: 'dashboard.navItems.messages',
    href: '/dashboard/messages',
    icon: MessageSquare,
    roles: ['CLIENT', 'AGENT', 'ADMIN'],
    description: 'Communication center',
    descriptionKey: 'dashboard.navItems.messagesDesc',
  },
  {
    title: 'Notifications',
    titleKey: 'dashboard.navItems.notifications',
    href: '/dashboard/notifications',
    icon: Bell,
    roles: ['CLIENT', 'AGENT', 'ADMIN'],
    description: 'View notifications',
    descriptionKey: 'dashboard.navItems.notificationsDesc',
  },
  {
    title: 'Clients',
    titleKey: 'dashboard.navItems.clients',
    href: '/dashboard/clients',
    icon: Users,
    roles: ['AGENT', 'ADMIN'],
    description: 'Manage clients',
    descriptionKey: 'dashboard.navItems.clientsDesc',
  },
  {
    title: 'Users',
    titleKey: 'dashboard.navItems.users',
    href: '/dashboard/users',
    icon: Users,
    roles: ['ADMIN'],
    description: 'User management',
    descriptionKey: 'dashboard.navItems.usersDesc',
  },
  {
    title: 'Invite Codes',
    titleKey: 'dashboard.navItems.inviteCodes',
    href: '/dashboard/invite-codes',
    icon: FileCheck,
    roles: ['ADMIN'],
    description: 'Generate staff invite codes',
    descriptionKey: 'dashboard.navItems.inviteCodesDesc',
  },
  {
    title: 'Analytics',
    titleKey: 'dashboard.navItems.analytics',
    href: '/dashboard/analytics',
    icon: BarChart3,
    roles: ['AGENT', 'ADMIN'],
    description: 'Performance metrics',
    descriptionKey: 'dashboard.navItems.analyticsDesc',
  },
  {
    title: 'Audit Logs',
    titleKey: 'dashboard.navItems.auditLogs',
    href: '/dashboard/audit-logs',
    icon: Shield,
    roles: ['ADMIN'],
    description: 'System audit trail',
    descriptionKey: 'dashboard.navItems.auditLogsDesc',
  },
  {
    title: 'FAQ',
    titleKey: 'dashboard.navItems.faq',
    href: '/dashboard/faq',
    icon: HelpCircle,
    roles: ['AGENT', 'ADMIN'],
    description: 'Manage FAQ content',
    descriptionKey: 'dashboard.navItems.faqDesc',
  },
  {
    title: 'Templates',
    titleKey: 'dashboard.navItems.templates',
    href: '/dashboard/templates',
    icon: FolderTree,
    roles: ['ADMIN'],
    description: 'Manage document templates',
    descriptionKey: 'dashboard.navItems.templatesDesc',
  },
  {
    title: 'Profile',
    titleKey: 'dashboard.navItems.profile',
    href: '/dashboard/profile',
    icon: User,
    roles: ['CLIENT', 'AGENT', 'ADMIN'],
    description: 'Your profile',
    descriptionKey: 'dashboard.navItems.profileDesc',
  },
  {
    title: 'Settings',
    titleKey: 'dashboard.navItems.settings',
    href: '/dashboard/settings',
    icon: Settings,
    roles: ['CLIENT', 'AGENT', 'ADMIN'],
    description: 'Preferences',
    descriptionKey: 'dashboard.navItems.settingsDesc',
  },
];

// Filter navigation items by role
export function getNavigationForRole(role: UserRole): NavItem[] {
  return navigationItems.filter((item) => item.roles.includes(role));
}

// Check if user has access to a route
export function hasAccessToRoute(role: UserRole, route: string): boolean {
  // Filter all matching items where route starts with item.href
  const matchingItems = navigationItems.filter((item) => route.startsWith(item.href));

  // Find the most specific match (longest href)
  const mostSpecificItem = matchingItems.reduce<NavItem | null>((best, current) => {
    if (!best || current.href.length > best.href.length) {
      return current;
    }
    return best;
  }, null);

  // Check if the most specific item's roles include the user's role
  return mostSpecificItem ? mostSpecificItem.roles.includes(role) : false;
}

// Role display names
export const roleDisplayNames: Record<UserRole, string> = {
  CLIENT: 'Client',
  AGENT: 'Agent',
  ADMIN: 'Administrator',
};

// Role badges colors
export const roleBadgeColors: Record<UserRole, string> = {
  CLIENT: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  AGENT: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  ADMIN: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
};
