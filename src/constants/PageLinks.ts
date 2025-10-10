export const PageLinks = {
  AUTH: {
    LOGIN: '/',
  },
  SYSTEM: {
    DASHBOARD: '/dashboard',
    CONFIGURATION: '/configurations',
  },
  USER: {
    LIST: '/users',
    CREATE: '/users/create',
    DETAILS: (id: string | number) => `/users/details/${id}`,
  },
  NOTE: {
    LIST: '/notes',
    CREATE: '/notes/create',
  },
  REPORT: {
    LIST: '/reports',
  },
  KNOWLEDGE_BASE: {
    LIST: '/knowledge-base',
  },
  TASK: {
    LIST: '/tasks',
    CREATE: '/tasks/create',
  },
  RESIDENT: {
    LIST: '/residents',
    CREATE: '/residents/create',
    DETAILS: (id: string | number) => `/residents/details/${id}`,
    EDIT: (id: string | number) => `/residents/edit/${id}`,
  },
  TENANT: {
    LIST: '/tenants',
    CREATE: '/tenants/create',
    DETAILS: (id: string | number) => `/tenants/details/${id}`,
    EDIT: (id: string | number) => `/tenants/edit/${id}`,
  },
  HOME: {
    LIST: '/homes',
    CREATE: '/homes/create',
    MANAGE_FLOOR: '/homes/floor',
    EDIT: (id: string | number) => `/homes/edit/${id}`,
  },
  INCIDENT: {
    LIST: '/incidents',
    EDIT: (id: string) => `/incidents/edit/${id}`,
    VIEW: (id: string) => `/incidents/view/${id}`,
    CREATE: '/incidents/create',
  },
  DOCUMENT: {
    LIST: '/documents',
    CREATE: '/documents/create',
    EDIT: (id: string) => `/documents/edit/${id}`,
  },
};
