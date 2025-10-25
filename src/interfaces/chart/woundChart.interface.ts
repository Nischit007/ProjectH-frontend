import type { IResident } from '../resident.interface';
import type { IUser } from '../user.interface';

export enum BodyDiagram {
  FRONT = 'front',
  BACK = 'back',
  LEFT = 'left',
  RIGHT = 'right',
  ARM = 'arm',
  TOE = 'toe',
  FINGER = 'finger',
}

export enum WoundType {
  SKIN_TEAR = 'skin_tear',
  IAD = 'incontinence_associated_dermatitis',
  PRESSURE_INJURY = 'pressure_injury',
  OTHER = 'other',
}
export enum WoundStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
}
export interface IWound {
  id: string;
  date: Date;
  wound_type: WoundType;
  status: WoundStatus;
  resident: Partial<IResident>;
  wound_classification?: string;
  location: {
    diagram: BodyDiagram;
    x: number; // x position on diagram
    y: number; // y position on diagram
    label: string; // selectd position label
  };
  additional_information: string;
}
export enum Wound_PainType {
  NO_PAIN = 'no_pain',
  CONSTANT = 'constant',
  DRESSING_CHANGE = 'dressing_change',
}

export enum Wound_ExudateLevel {
  DRY = 'dry',
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export enum Wound_ExudateType {
  THIN_WATERY = 'thin_watery',
  CLOUDY = 'cloudy',
  THICK = 'thick',
  PURULENT = 'purulent',
  CLEAR = 'clear',
  PINK_RED = 'pink_red',
}

export enum Wound_InfectionLocalType {
  INCREASED_PAIN = 'increased_pain',
  ERYTHEMA = 'erythema',
  OEDEMA = 'oedema',
  LOCAL_WARMTH = 'local_warmth',
  INCREASED_EXUDATE = 'increased_exudate',
  DELAYED_HEALING = 'delayed_healing',
  FRIABLE_GRANULATION_TISSUE = 'friable_granulation_tissue',
  MALODOUR = 'malodour',
  POCKETING = 'pocketing',
}

export enum Wound_InfectionSpreadingType {
  INCREASED_ERYTHEMA = 'increased_erythema',
  PYREXIA = 'pyrexia',
  ABSCESS_PUS = 'abscess_pus',
  WOUND_BREAKDOWN = 'wound_breakdown',
  CELLULITIS = 'cellulitis',
  GENERAL_MALAISE = 'general_malaise',
  RAISED_WBC_COUNT = 'raised_wbc_count',
  LYMPHANGITIS = 'lymphangitis',
}

export enum WoundRecordStatus {
  FIRST_VISIT = 'first_visit',
  DETERIORATING = 'deteriorating',
  STATIC = 'static',
  IMPROVING = 'improving',
}

export interface IWoundRecord {
  id: string;
  date: Date;
  size: {
    length: number;
    width: number;
    depth: number;
  };
  pain_level: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  pain_type: Wound_PainType;
  status: WoundRecordStatus;
  wound_bed_assessment: {
    tissue_type: {
      necrotic: number;
      granulating: number;
      sloughy: number;
      epithelialising: number;
    };
    exudate: {
      level: Wound_ExudateLevel;
      type: Wound_ExudateType[];
    };
    infection: {
      local: Wound_InfectionLocalType[];
      spreading: Wound_InfectionSpreadingType[];
    };
    swab_taken: boolean;
    swab_result: string;
  };
  wound_edge_assessment: {
    maceration: boolean;
    undermining: boolean;
    dehydration: boolean;
    rolled_edges: boolean;
  };
  periwound_skin_assessment: {
    maceration: number;
    excoriation: number;
    dry_skin: number;
    hyperkeratosis: number;
    callus: number;
    eczema: number;
  };
  management_goals: {
    wound_edge_assessment: string[];
    wound_bed_assessment: string[];
    periwound_skin_assessment: string[];
    other_goal: string;
  };
  follow_up: {
    next_visit: Date;
    next_visit_objective: string;
    reassessment: Date;
    referral: {
      required: boolean;
      user: string;
      date: Date;
    };
  };
  user: Partial<IUser>;
}
