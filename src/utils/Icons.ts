import type { AppIconType } from '@/interfaces';
import { AiFillAccountBook } from 'react-icons/ai';

export function getIconsHandler(icon?: AppIconType) {
  switch (icon) {
    default:
      return AiFillAccountBook;
  }
}
