import type { IFormSummary } from "@/interfaces";

export const allForms: IFormSummary[] = [
    {
      id: 1,
      form_title: "Oral Health Assessment",
      conducted_by: { full_name: "Will Smith", designation: "Manager" },
      conducted_date: new Date('2025-08-13'),
      last_update: new Date('2025-08-13'),
    },
    {
      id: 2,
      form_title: "Behavioural Support Plan",
      conducted_by: { full_name: "Chris Hemsworth", designation: "Registered Nurse" },
      conducted_date: new Date('2025-08-12'),
      last_update: new Date('2025-08-12'),
    },
    {
      id: 3,
      form_title: "Falls Risk Assessment",
      conducted_by: { full_name: "Endru Garfield", designation: "Registered Nurse" },
      conducted_date: new Date('2025-08-10'),
      last_update: new Date('2025-08-10'),
    },
  ];
  