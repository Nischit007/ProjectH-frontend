import { AppIcon, UserType } from '@/interfaces';

import { PageLinks } from './PageLinks';

export const NavLinks: {
  name: string;
  path: string;
  icon: AppIcon;
  accessBy: UserType | UserType[];
}[] = [
  {
    name: 'Dashboards',
    icon: AppIcon.DASHBOARD,
    path: PageLinks.SYSTEM.DASHBOARD,
    accessBy: [UserType.ADMIN, UserType.SUPER_ADMIN, UserType.USER],
  },
  {
    name: 'Tenants',
    icon: AppIcon.RESIDENT,
    path: PageLinks.TENANT.LIST,
    accessBy: [UserType.SUPER_ADMIN],
  },
  {
    name: 'Residents',
    icon: AppIcon.RESIDENT,
    path: PageLinks.RESIDENT.LIST,
    accessBy: [UserType.ADMIN, UserType.USER],
  },
  {
    name: 'Notes',
    icon: AppIcon.NOTE,
    path: PageLinks.NOTE.LIST,
    accessBy: [UserType.ADMIN, UserType.USER],
  },
  {
    name: 'Tasks',
    icon: AppIcon.TASK,
    path: PageLinks.TASK.LIST,
    accessBy: [UserType.ADMIN, UserType.USER],
  },
  {
    name: 'Incidents',
    icon: AppIcon.INCIDENT,
    path: PageLinks.INCIDENT.LIST,
    accessBy: [UserType.ADMIN, UserType.USER],
  },
  {
    name: 'Users',
    icon: AppIcon.LEAD,
    accessBy: [UserType.ADMIN, UserType.USER],
    path: PageLinks.USER.LIST,
  },
  {
    name: 'Reports',
    icon: AppIcon.REPORT,
    path: PageLinks.REPORT.LIST,
    accessBy: [UserType.ADMIN, UserType.USER],
  },
  {
    name: 'Documents',
    icon: AppIcon.DOCUMENT,
    path: PageLinks.DOCUMENT.LIST,
    accessBy: [UserType.ADMIN, UserType.USER],
  },
  {
    name: 'Knowledge Base',
    icon: AppIcon.KNOWLEDGE_BASE,
    path: PageLinks.KNOWLEDGE_BASE.LIST,
    accessBy: [UserType.ADMIN, UserType.USER],
  },
  {
    name: 'Configurations',
    icon: AppIcon.SETTING,
    path: PageLinks.SYSTEM.CONFIGURATION,
    accessBy: [UserType.ADMIN, UserType.USER],
  },
];
