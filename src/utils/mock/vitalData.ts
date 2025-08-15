import { ConsciousState, OxygenTherapy, type IVitalSign } from "@/interfaces";


export const vitalSigns: IVitalSign[] = [
    {
      id: 1,
      date: new Date('2025-08-14'),
      temperature: 36.8,
      heart_rate: 78,
      respiratory_rate: 16,
      blood_pressure: {
        systolic: 118,
        diastolic: 76,
      },
      o2_saturation: 97,
      oxygen_therapy: OxygenTherapy.RA,
      o2_flow_rate: 0,
      weight: 72.5,
      bgl: 5.4,
      conscious_state: ConsciousState.ALERT,
      notes: 'Patient is stable and comfortable.',
      user: {
        full_name:'Chis Hemsworth',
        designation:'Registered Nurse',
      },
    },
    {
      id: 2,
      date: new Date('2025-08-14'),
      temperature: 37.2,
      heart_rate: 85,
      respiratory_rate: 18,
      blood_pressure: {
        systolic: 124,
        diastolic: 82,
      },
      o2_saturation: 95,
      oxygen_therapy: OxygenTherapy.HUDSON_MASK,
      o2_flow_rate: 3,
      weight: 80,
      bgl: 6.1,
      conscious_state: ConsciousState.VERBAL,
      notes: 'Slightly short of breath, oxygen therapy in use.',
      user: {
        full_name:'Chis Hemsworth',
        designation:'Registered Nurse',
      },
    },
    {
      id: 3,
      date: new Date('2025-08-14'),
      temperature: 38.5,
      heart_rate: 95,
      respiratory_rate: 20,
      blood_pressure: {
        systolic: 130,
        diastolic: 88,
      },
      o2_saturation: 92,
      oxygen_therapy: OxygenTherapy.NP,
      o2_flow_rate: 2,
      weight: 68.2,
      bgl: 7.0,
      conscious_state: ConsciousState.PAIN,
      notes: 'Fever present, reports chest discomfort.',
      user: {
        full_name:'Chis Hemsworth',
        designation:'Registered Nurse',
      },
    },
  ];