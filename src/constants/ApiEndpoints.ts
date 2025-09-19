import type { FormType } from '@/interfaces';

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
  form: {
    get_list: (resident: string) => `/v1/api/forms/residents/${resident}`,
    get_type: (type: FormType) => `/v1/api/forms/formType/${type}`,
    get_details: (id: string) => `/v1/api/forms/${id}`,

    post_create: '/v1/api/forms',
    put_details: (id: string) => `/v1/api/forms/${id}`,
  },
  home: {
    post_create: '/v1/api/homes',
    get_list: '/v1/api/homes',
  },
  resident: {
    get_list: `/v1/api/residents`,
    get_details: (id: string) => `/v1/api/residents/${id}`,
    post_create: `/v1/api/residents`,
    put_details: (id: string) => `/v1/api/residents/${id}`,
  },
  floor: {
    get_list: `/v1/api/floors`,
  },
  note: {
    get_list: `/v1/api/notes`,
    get_details: (id: string) => `/v1/api/notes/${id}`,
    post_create: `/v1/api/notes`,
    put_details: (id: string) => `/v1/api/notes/${id}`,
    post_comment: (note_id: string) => `/v1/api/note-comments/notes/${note_id}`,
    put_comment: (id: string) => `/v1/note-comments/${id}`,
  },
};
