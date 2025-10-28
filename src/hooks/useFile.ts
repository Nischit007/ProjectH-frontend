import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import React from 'react';

export default function useFile() {
  const { getApi } = ApiClient();
  const getFileData = async (file: string) => {
    try {
      const res = await getApi(ApiEndPoints.file.get_file(file));
      const base64String = res?.data;
      return `data:image/png;base64,${base64String}`;
    } catch (error) {
      return undefined;
    }
  };
  return { getFileData };
}
