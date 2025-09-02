import { AppConstant } from '@/interfaces';

export const getAccessToken = () => {
  return localStorage.getItem(AppConstant.ACCESS_TOKEN);
};

export const setAccessToken = (token: string) => {
  if (!token) return;
  return localStorage.setItem(AppConstant.ACCESS_TOKEN, `Bearer ${token}`);
};
