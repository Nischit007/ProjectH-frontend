export interface FallRisk {
  date: Date;
  recent_falls: number;
  medications: number;
  psychological: number;
  cognitive_status: number;

  //   risk factor
  vision: boolean;
  transfers: boolean;
  mobility: boolean;
  behaviours: boolean;
  activities_of_daily_living: boolean;
  environment: boolean;
  nutrition: boolean;
  continence: boolean;
  other: string;

  // fall history
  fall_history: {
    last_fall: Date;
    fall_type: string;
    how: string;
    where: string;
  }[];

  // action plan
  strategies: string[];
}
