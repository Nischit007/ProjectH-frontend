import { AppIcon } from '@/interfaces';
import { PageLinks } from './PageLinks';

export const NavLinks: { name: string; path: string; icon: AppIcon }[] = [
  {
    name: 'Dashboards',
    icon: AppIcon.DASHBOARD,
    path: PageLinks.SYSTEM.DASHBOARD,
  },
  {
    name: 'Residents',
    icon: AppIcon.RESIDENT,
    path: PageLinks.RESIDENT.LIST,
  },

  {
    name: 'Notes',
    icon: AppIcon.NOTE,
    path: PageLinks.NOTE.LIST,
  },
  {
    name: 'Tasks',
    icon: AppIcon.TASK,
    path: PageLinks.TASK.LIST,
  },
  {
    name: 'Reports',
    icon: AppIcon.REPORT,
    path: PageLinks.AUTH.LOGIN,
  },

  // {
  //   name: 'Chats',
  //   icon: AppIcon.CHAT,
  //   path: PageLinks.AUTH.LOGIN,
  // },
  {
    name: 'Users',
    icon: AppIcon.LEAD,
    path: PageLinks.USER.LIST,
  },
  {
    name: 'Documents',
    icon: AppIcon.DOCUMENT,
    path: PageLinks.AUTH.LOGIN,
  },
  {
    name: 'Knowledge Base',
    icon: AppIcon.KNOWLEDGE_BASE,
    path: PageLinks.AUTH.LOGIN,
  },
  // {
  //   name: 'Settings',
  //   icon: AppIcon.SETTING,
  //   path: PageLinks.AUTH.LOGIN,
  // },
];
