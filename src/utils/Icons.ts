import { AiFillAccountBook, AiOutlineCloudUpload } from 'react-icons/ai';
import {
  FaChromecast,
  FaChevronDown,
  FaChevronUp,
  FaFileWord,
  FaRegFileExcel,
} from 'react-icons/fa';
import {
  FiMonitor,
  FiAlertTriangle,
  FiUser,
  FiEdit3,
  FiDownload,
} from 'react-icons/fi';
import { LuSend, LuDatabase, LuFolderOpen, LuSettings } from 'react-icons/lu';
import {
  FaRegNoteSticky,
  FaFilePdf,
  FaFile,
  FaRegFileLines,
} from 'react-icons/fa6';
import { GrCircleAlert, GrTime } from 'react-icons/gr';
import { TbHome2, TbNotes, TbUserScreen } from 'react-icons/tb';
import { RiMenuFold2Line } from 'react-icons/ri';
import { HiOutlineDotsHorizontal, HiOutlineDotsVertical } from 'react-icons/hi';
import { HiArrowSmallRight } from 'react-icons/hi2';
import { TiStarOutline, TiStar } from 'react-icons/ti';
import { MdBalance, MdDeleteOutline, MdLogout, MdNoFood } from 'react-icons/md';
import { PiBrain } from 'react-icons/pi';

import {
  IoClose,
  IoEyeOutline,
  IoSearchOutline,
  IoTimeOutline,
  IoAddOutline,
  IoPrintSharp,
  IoFilter,
  IoRestaurant,
  IoArchiveOutline,
  IoSaveOutline,
} from 'react-icons/io5';
import { GiBackPain, GiBowels, GiHeartPlus } from 'react-icons/gi';
import { IoMdPulse } from 'react-icons/io';
import { FaCheck } from 'react-icons/fa';

import { AppIcon } from '@/interfaces';

export function getIconsHandler(icon?: AppIcon) {
  switch (icon) {
    case AppIcon.MENU:
      return RiMenuFold2Line;
    case AppIcon.SAVE:
      return IoSaveOutline;
    case AppIcon.DOWNLOAD:
      return FiDownload;
    case AppIcon.ARCHIVE:
      return IoArchiveOutline;
    case AppIcon.FILTER:
      return IoFilter;
    case AppIcon.EXCEL:
      return FaRegFileExcel;
    case AppIcon.HOME:
      return TbHome2;
    case AppIcon.UPLOAD_FILE:
      return AiOutlineCloudUpload;
    case AppIcon.ABBEY_PAIN:
      return GiBackPain;
    case AppIcon.PRINT:
      return IoPrintSharp;
    case AppIcon.CLOSE:
      return IoClose;
    case AppIcon.EDIT:
      return FiEdit3;
    case AppIcon.SUCCESS:
      return FaCheck;
    case AppIcon.TIMELINE:
      return GrTime;
    case AppIcon.TIME:
      return IoTimeOutline;
    case AppIcon.SEARCH:
      return IoSearchOutline;
    case AppIcon.DOWN:
      return FaChevronDown;
    case AppIcon.DELETE:
      return MdDeleteOutline;
    case AppIcon.UP:
      return FaChevronUp;
    case AppIcon.FILE:
      return FaFile;
    case AppIcon.STAR_FILL:
      return TiStar;
    case AppIcon.STAR_OUTLINE:
      return TiStarOutline;
    case AppIcon.EYE:
      return IoEyeOutline;
    case AppIcon.ADD:
      return IoAddOutline;
    case AppIcon.RIGHT:
      return HiArrowSmallRight;
    case AppIcon.HORIZONTAL_DOT:
      return HiOutlineDotsHorizontal;
    case AppIcon.VERTICAL_DOT:
      return HiOutlineDotsVertical;
    case AppIcon.DASHBOARD:
      return FiMonitor;
    case AppIcon.REPORT:
      return FaChromecast;
    case AppIcon.NOTE:
      return FaRegNoteSticky;
    case AppIcon.TASK:
      return TbNotes;
    case AppIcon.RESIDENT:
      return TbUserScreen;
    case AppIcon.CHAT:
      return LuSend;
    case AppIcon.LEAD:
      return GrCircleAlert;
    case AppIcon.DOCUMENT:
      return LuFolderOpen;
    case AppIcon.KNOWLEDGE_BASE:
      return LuDatabase;
    case AppIcon.SETTING:
      return LuSettings;
    case AppIcon.INCIDENT:
      return FiAlertTriangle;
    case AppIcon.BOWEL:
      return GiBowels;
    case AppIcon.VITAL_SIGN:
      return IoMdPulse;
    case AppIcon.WOUND_CHART:
      return GiHeartPlus;
    case AppIcon.LOGOUT:
      return MdLogout;
    case AppIcon.PDF:
      return FaFilePdf;
    case AppIcon.WORD:
      return FaFileWord;
    case AppIcon.PROFILE:
      return FiUser;
    case AppIcon.NEUROLOGICAL:
      return PiBrain;
    case AppIcon.FILECOVER:
      return FaRegFileLines;
    case AppIcon.FLUID_BALANCE:
      return MdBalance;
    case AppIcon.FLUID_INTAKE:
      return IoRestaurant;
    case AppIcon.FOOD_FLUIDS:
      return MdNoFood;
    default:
      return AiFillAccountBook;
  }
}
