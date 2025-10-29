import type { Chart, FormType } from '@/interfaces';

export const ApiEndPoints = {
  auth: {
    post_login: '/v1/auth/login',
    post_superAdminLogin: '/v1/auth/super-admin/login',
    get_curret: '/v1/api/users/current',
    post_switchHome: (home: string) => `/v1/api/users/switch-home/${home}`,
    patch_passwordChange: `/v1/api/users/change-password`,
  },
  file: {
    post_upload: '/v1/api/file/upload',
    get_file: (file: string) => `/v1/api/file/${file}`,
  },
  user: {
    post_create: '/v1/api/users/register',
    put_edit: (id: string) => `/v1/api/users/${id}`,
    get_list: '/v1/api/users',
    get_details: (id: string) => `/v1/api/users/${id}`,

    post_assignHome: '/v1/api/users/assign-home',
  },
  tenant: {
    post_create: '/v1/api/tenants',
    get_list: '/v1/api/tenants',
    get_details: (id: string) => `/v1/api/tenants/${id}`,
    put_details: (id: string) => `/v1/api/tenants/${id}`,
  },
  form: {
    get_list: `/v1/api/forms`,
    get_formType: (type: FormType) => `/v1/api/forms/formType/${type}`,
    get_details: (id: string) => `/v1/api/forms/${id}`,
    post_create: '/v1/api/forms',
    put_details: (id: string) => `/v1/api/forms/${id}`,
  },
  chart: {
    get_list: (type: Chart) => `/v1/api/charts/chartType/${type}`,
    get_details: (id: string) => `/v1/api/charts/${id}`,
    put_details: (id: string) => `/v1/api/charts/${id}`,
    post_create: '/v1/api/charts',

    // wound
    post_create_wound: '/v1/api/wounds',
    get_list_wound: `/v1/api/wounds`,
    get_details_wound: (id: string) => `/v1/api/wounds/${id}`,
    put_details_wound: (id: string) => `/v1/api/wounds/${id}`,

    // wound record
    post_create_woundRecord: (wound: string) =>
      `/v1/api/wound-records/wounds/${wound}`,
    get_list_woundRecord: (wound: string) =>
      `/v1/api/wound-records/wounds/${wound}`,
    get_details_woundRecord: (id: string) => `/v1/api/wound-records/${id}`,
    put_details_woundRecord: (id: string) => `/v1/api/wound-records/${id}`,
  },
  home: {
    post_create: '/v1/api/homes',
    put_edit: (id: string) => `v1/api/homes/${id}`,
    get_list: '/v1/api/homes',
    get_details: (id: string) => `v1/api/homes/${id}`,
  },
  alert: {
    get_list: (residentId: string) => `/v1/api/alerts/residents/${residentId}`,
    patch_update: (id: string) => `/v1/api/alerts/${id}/resolve`,
  },
  resident: {
    get_list: `/v1/api/residents`,
    get_details: (id: string) => `/v1/api/residents/${id}`,
    post_create: `/v1/api/residents`,
    put_details: (id: string) => `/v1/api/residents/${id}`,
    // recent screen
    get_residentScreen: (id: string) => `/v1/api/recent-screen/residents/${id}`,
    // preferences
    get_preference: (resident: string) =>
      `/v1/api/quick-charts/residents/${resident}`,
    put_preference: (id: string) => `/v1/api/quick-charts/${id}`,
  },
  handover: {
    get_current: (resident_id: string) =>
      `v1/api/handovers/recent/residents/${resident_id}`,
    get_list: (resident_id: string) =>
      `v1/api/handovers/residents/${resident_id}`,
    post_create: `/v1/api/handovers`,
  },
  carePlanEvaluation: {
    get_list: (resident: string) =>
      `/v1/api/careplan-evaluation/residents/${resident}`,
    get_details: (id: string) => `/v1/api/careplan-evaluation/${id}`,
    post_create: `/v1/api/careplan-evaluation`,
    put_details: (id: string) => `/v1/api/careplan-evaluation/${id}`,
  },
  carePlan: {
    get_list: (resident: string, form: FormType) =>
      `/v1/api/care-plan/formType/${form}/residents/${resident}`,
    post_comment: (form: string) => `/v1/api/care-plan/forms/${form}`,
    put_comment: (id: string) => `/v1/api/careplan-plan/${id}`,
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
    patch_flagError: (id: string) => `/v1/api/notes/${id}/flag-as-error`,
  },
  task: {
    get_list: `/v1/api/tasks`,
    get_details: (id: string) => `/v1/api/tasks/${id}`,
    post_create: `/v1/api/tasks`,
    put_details: (id: string) => `/v1/api/tasks/${id}`,
  },
  document: {
    get_list: `/v1/api/documents`,
    get_details: (id: string) => `/v1/api/documents/${id}`,
    post_create: `/v1/api/documents`,
    put_details: (id: string) => `/v1/api/documents/${id}`,
  },
  incident: {
    get_list: `/v1/api/incidents`,
    get_details: (id: string) => `/v1/api/incidents/${id}`,
    post_create: `/v1/api/incidents`,
    put_details: (id: string) => `/v1/api/incidents/${id}`,
  },
  audit: {
    get_chart: (id: string) => `/v1/api/audit/charts/${id}/revisions`,
    get_user: (id: string) => `/v1/api/audit/users/${id}/revisions`,
    get_wound: (id: string) => `/v1/api/audit/wounds/${id}/revisions`,
    get_document: (id: string) => `/v1/api/audit/documents/${id}/revisions`,
    get_form: (id: string) => `/v1/api/audit/forms/${id}/revisions`,
    get_note: (id: string) => `/v1/api/audit/notes/${id}/revisions`,
    get_resident: (id: string) => `/v1/api/audit/residents/${id}/revisions`,
    get_task: (id: string) => `/v1/api/audit/tasks/${id}/revisions`,
    get_incident: (id: string) => `/v1/api/audit/incidents/${id}/revisions`,
  },
};
