export const PageLinks = {
  AUTH: {
    LOGIN: '/',
  },
  SYSTEM: {
    DASHBOARD: '/dashboard',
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
  INCIDENT: {
    LIST: '/incidents',
    CREATE: '/incidents/create',
  },
  DOCUMENT: {
    LIST: '/documents',
    CREATE: '/documents/create',
  },
};
