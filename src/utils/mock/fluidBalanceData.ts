import type { IFluidBalanceList } from '@/interfaces';

export const fluidBalanceList: IFluidBalanceList[] = [
  {
    id: '1',
    date: new Date('2025-08-25'),
    day: {
      total_intake: 1200,
      total_output: 900,
      balance: 300,
    },
    night: {
      total_intake: 800,
      total_output: 700,
      balance: 100,
    },
  },
  {
    id: '2',
    date: new Date('2025-08-26'),
    day: {
      total_intake: 1500,
      total_output: 1100,
      balance: 400,
    },
    night: {
      total_intake: 950,
      total_output: 1000,
      balance: -50,
    },
  },
];
