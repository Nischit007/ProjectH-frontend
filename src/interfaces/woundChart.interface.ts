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

export interface IWound {
  id: string;
  date: Date;
  wound_type: WoundType;
  wound_classification?: string;
  location: {
    diagram: BodyDiagram;
    x: number; // x position on diagram
    y: number; // y position on diagram
    label: string; // selectd position label
  };
  additional_information: string;
}
