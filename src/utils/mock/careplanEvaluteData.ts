import type { ICareplanEvalute } from "@/interfaces";

export const careplanEvaluations: ICareplanEvalute[] = [
    {
      id: 1,
      date: new Date("2025-08-01"),
      next_evaluation_due: new Date("2025-09-01"),
      note: "Resident showing improved mobility. Continue physiotherapy exercises.",
      user: {
        full_name: 'Rites Gaire',
        designation: 'Registered Nurse',
      },
    },
    {
      id: 2,
      date: new Date("2025-08-10"),
      next_evaluation_due: new Date("2025-09-10"),
      note: "Dietary changes well tolerated. Monitor hydration closely.",
      user: {
        full_name: 'Rites Gaire',
        designation: 'Registered Nurse',
      },
    },
]