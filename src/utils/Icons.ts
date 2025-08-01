import { AppIconType } from '@/interfaces';
import { AiFillAccountBook } from 'react-icons/ai';
import { FiMonitor } from 'react-icons/fi';
import { LuSend, LuDatabase, LuFolderOpen, LuSettings } from 'react-icons/lu';
import { FaChromecast } from 'react-icons/fa';
import { FaRegNoteSticky } from 'react-icons/fa6';
import { GrCircleAlert } from 'react-icons/gr';

import { TbNotes, TbUserScreen } from 'react-icons/tb';
import { RiMenuFold2Line } from 'react-icons/ri';
import { HiOutlineDotsHorizontal } from 'react-icons/hi';
import { HiArrowSmallRight } from 'react-icons/hi2';
import { AiOutlinePlus } from 'react-icons/ai';

export function getIconsHandler(icon?: AppIconType) {
  switch (icon) {
    case AppIconType.MENU:
      return RiMenuFold2Line;
    case AppIconType.ADD:
      return AiOutlinePlus;
    case AppIconType.RIGHT:
      return HiArrowSmallRight;
    case AppIconType.DOTS:
      return HiOutlineDotsHorizontal;
    case AppIconType.DASHBOARD:
      return FiMonitor;
    case AppIconType.REPORT:
      return FaChromecast;
    case AppIconType.NOTE:
      return FaRegNoteSticky;
    case AppIconType.TASK:
      return TbNotes;
    case AppIconType.RESIDENT:
      return TbUserScreen;
    case AppIconType.CHAT:
      return LuSend;
    case AppIconType.LEAD:
      return GrCircleAlert;
    case AppIconType.DOCUMENT:
      return LuFolderOpen;
    case AppIconType.KNOWLEDGE_BASE:
      return LuDatabase;
    case AppIconType.SETTING:
      return LuSettings;
    default:
      return AiFillAccountBook;
  }
}
