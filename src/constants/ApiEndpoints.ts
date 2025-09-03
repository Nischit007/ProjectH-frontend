export const ApiEndPoints = {
  auth: {
    post_login: '/users/auth/login',
    get_curret: '/users/getLoginUserDetails',
  },
  user: {
    post_create: '/users/auth/register',
    get_list: '/users',
  },
  resident: {
    get_list: (tenant: string) => `/resident/v1/tenant/${tenant}`,
    get_details: (tenant: string, id: string) =>
      `/resident/v1/resident/${id}/tenant/${tenant}`,
    post_create: (tenant: string) => `/resident/v1/tenant/${tenant}`,
    put_details: (id: string) => `/resident/v1/resident/${id}`,
  },
};
