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
  },
  NOTE: {
    LIST: '/notes',
  },
  TASK: {
    LIST: '/tasks',
    CREATE: '/tasks/create',
  },
  RESIDENT: {
    LIST: '/residents',
    CREATE: '/residents/create',
    DETAILS: (id: string | number) => `/residents/details/${id}`,
  },
  INCIDENT: {
    LIST: '/incidents',
    CREATE: '/incidents/create',
  },
};
