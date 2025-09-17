export const ApiEndPoints = {
  auth: {
    post_login: '/v1/auth/login',
    post_superAdminLogin: '/v1/auth/super-admin/login',
    get_curret: '/v1/api/users/current',
    post_switchHome: (home: string) => `/v1/api/users/switch-home/${home}`,
  },
  user: {
    post_create: '/v1/api/users/register',
    get_list: '/v1/api/users',
    post_assignHome: '/v1/api/users/assign-home',
  },
  tenant: {
    post_create: '/v1/api/tenants',
    get_list: '/v1/api/tenants',
  },
  home: {
    post_create: '/v2/api/homes',
    get_list: '/v2/api/homes',
  },
  resident: {
    get_list: (tenant_id: string) => `/resident/v1/tenant/${tenant_id}`,
    get_details: (id: string) => `/resident/v1/resident/${id}`,
    post_create: `/resident/v1`,
    put_details: (id: string) => `/resident/v1/resident/${id}`,
  },
  note: {
    get_list: (tenant_id: string) => `/note/v1/tenant/${tenant_id}`,
    get_details: (id: string) => `/note/v1/note/${id}`,
    post_create: `/note/v1`,
    put_details: (id: string, tenant_id: string) =>
      `/note/v1/note/${id}/tenant/${tenant_id}`,
    post_comment: (note_id: string) => `/note/v1/note-comments/note/${note_id}`,
    put_comment: (id: string) => `/note/v1/note-comments/${id}`,
  },
};
