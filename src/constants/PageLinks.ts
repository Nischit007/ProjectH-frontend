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
    EDIT: (id: string) => `/users/edit/${id}`,
    DETAILS: (id: string) => `/users/details/${id}`,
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
  },
  DOCUMENT: {
    LIST: '/documents',
    CREATE: '/documents/create',
    EDIT: (id: string) => `/documents/edit/${id}`,
  },
};
