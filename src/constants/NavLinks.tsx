import { AppIconType } from '@/interfaces';
import { PageLinks } from './PageLinks';

export const NavLinks: { name: string; path: string; icon: AppIconType }[] = [
  {
    name: 'Dashboards',
    icon: AppIconType.DASHBOARD,
    path: PageLinks.SYSTEM.DASHBOARD,
  },
  {
    name: 'Reports',
    icon: AppIconType.REPORT,
    path: PageLinks.AUTH.LOGIN,
  },
  {
    name: 'Notes',
    icon: AppIconType.NOTE,
    path: PageLinks.AUTH.LOGIN,
  },
  {
    name: 'Tasks',
    icon: AppIconType.TASK,
    path: PageLinks.AUTH.LOGIN,
  },
  {
    name: 'Residents',
    icon: AppIconType.RESIDENT,
    path: PageLinks.AUTH.LOGIN,
  },
  {
    name: 'Chats',
    icon: AppIconType.CHAT,
    path: PageLinks.AUTH.LOGIN,
  },
  {
    name: 'Leads',
    icon: AppIconType.LEAD,
    path: PageLinks.AUTH.LOGIN,
  },
  {
    name: 'Documents',
    icon: AppIconType.DOCUMENT,
    path: PageLinks.AUTH.LOGIN,
  },
  {
    name: 'Knowledge Base',
    icon: AppIconType.KNOWLEDGE_BASE,
    path: PageLinks.AUTH.LOGIN,
  },
  {
    name: 'Settings',
    icon: AppIconType.SETTING,
    path: PageLinks.AUTH.LOGIN,
  },
];
