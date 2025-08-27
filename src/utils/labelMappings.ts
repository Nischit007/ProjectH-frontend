import {
  NoteCategory,
  IncidentType,
  WoundType,
  WoundRecordStatus,
  BodyDiagram,
  DocumentCategory,
  BowelContinenceStatus,
  Type,
  BowelQuantity,
  Color,
  BowelOdour,
  BowelUrgency,
  OxygenTherapy,
  ConsciousState,
  FormType,
  IncidentSeverityLevel,
  EyeReaction,
  Strength,
  Speech,
  Behavior,
  DeliriumIndicators,
  TypeOfPain,
  BreakfastItem,
  TeaItem,
  LunchDinnerItem,
  Amount,
} from '@/interfaces';

export const NoteCategoryLabels: Record<NoteCategory, string> = {
  [NoteCategory.CLINICAL]: 'Clinical',
  [NoteCategory.MEDICAL]: 'Medical',
  [NoteCategory.PSYCHOLOGICAL]: 'Psychological',
};

export const IncidentTypeLabels: Record<IncidentType, string> = {
  [IncidentType.SKIN_WOUND]: 'Skin/Wound',
  [IncidentType.BEHAVIOURAL_PSYCHOLOGICAL]: 'Behavioural / Psychological',
  [IncidentType.FALL]: 'Fall',
  [IncidentType.ENVIRONMENTAL_FACILITY]: 'Environmental facility',
  [IncidentType.FINANCIAL_ADMINISTRATIVE]: 'Financial / Administrative',
  [IncidentType.MEDICATION]: 'Medication',
};

export const WoundTypeLabels: Record<WoundType, string> = {
  [WoundType.IAD]: 'IAD',
  [WoundType.OTHER]: 'Other',
  [WoundType.PRESSURE_INJURY]: 'Pressure Injury',
  [WoundType.SKIN_TEAR]: 'Skin Tear',
};

export const WoundRecordStatusLabels: Record<WoundRecordStatus, string> = {
  [WoundRecordStatus.FIRST_VISIT]: 'First Visit',
  [WoundRecordStatus.DETERIORATING]: 'Deteriorating',
  [WoundRecordStatus.IMPROVING]: 'Improving',
  [WoundRecordStatus.STATIC]: 'Static',
};

export const BodyDiagramLabels: Record<BodyDiagram, string> = {
  [BodyDiagram.ARM]: 'Arm',
  [BodyDiagram.BACK]: 'Back body',
  [BodyDiagram.FINGER]: 'Finger',
  [BodyDiagram.FRONT]: 'Front body',
  [BodyDiagram.TOE]: 'Toe',
  [BodyDiagram.RIGHT]: 'Right body',
  [BodyDiagram.LEFT]: 'Left body',
};
export const DocumentCategoryLabels: Record<DocumentCategory, string> = {
  [DocumentCategory.MEDICAL]: 'Medical',
  [DocumentCategory.CLINICAL]: 'Clinical',
};

export const BowelContinenceStatusLabels: Record<
  BowelContinenceStatus,
  string
> = {
  [BowelContinenceStatus.CONTINENT]: 'Continent',
  [BowelContinenceStatus.BOWEL_OPENED_ON_BEDPAN]: 'Bowel opened on bedpan',
  [BowelContinenceStatus.BOWEL_OPENED_DURING_SCHEDULED_TOILETING]:
    'Bowel opened during scheduled toileting',
  [BowelContinenceStatus.INCONTINENCE_INTO_PAD_BRIEF]:
    'Incontinence into pad/brief',
  [BowelContinenceStatus.INCONTINENCE_IN_BED_CLOTHING]:
    'Incontinence in bed/clothing',
  [BowelContinenceStatus.INCONTINENCE_OF_FAECES]: 'Incontinence of faeces',
  [BowelContinenceStatus.OTHER]: 'Other',
};

export const BowelTypeLabels: Record<Type, string> = {
  [Type.CONSTIPATION]: 'Constipation',
  [Type.NORMAL]: 'Normal',
  [Type.DIARRHEA]: 'Diarrhea',
};

export const BowelQuantityLabels: Record<BowelQuantity, string> = {
  [BowelQuantity.LESS_THAN_QUARTER_CUP]: 'Less than ¼ cup',
  [BowelQuantity.QUARTER_CUP]: '¼ cup',
  [BowelQuantity.HALF_CUP]: '½ cup',
  [BowelQuantity.THREE_QUARTER_CUP]: '¾ cup',
  [BowelQuantity.ONE_CUP]: '1 cup',
  [BowelQuantity.ONE_AND_HALF_CUPS]: '1½ cups',
  [BowelQuantity.TWO_CUPS_OR_MORE]: '2 cups or more',
};

export const BowelColorLabels: Record<Color, string> = {
  [Color.BROWN]: 'Brown',
  [Color.BLACK]: 'Black',
  [Color.GREEN]: 'Green',
  [Color.PALE]: 'Pale',
  [Color.RED]: 'Red',
};

export const BowelOdourLabels: Record<BowelOdour, string> = {
  [BowelOdour.NORMAL]: 'Normal',
  [BowelOdour.FOUL]: 'Foul',
  [BowelOdour.STRONG]: 'Strong',
  [BowelOdour.UNUSUALLY_OFFENSIVE]: 'Unusually Offensive',
  [BowelOdour.OTHER]: 'Other',
};

export const BowelUrgencyLabels: Record<BowelUrgency, string> = {
  [BowelUrgency.NONE]: 'None',
  [BowelUrgency.MILD]: 'Mild',
  [BowelUrgency.MODERATE]: 'Moderate',
  [BowelUrgency.SEVERE]: 'Severe',
  [BowelUrgency.ACCIDENTAL]: 'Accidental',
};

export const OxygenTherapyLabels: Record<OxygenTherapy, string> = {
  [OxygenTherapy.NP]: 'NP (Nasal Cannula)',
  [OxygenTherapy.HUDSON_MASK]: 'Hudson Mask',
  [OxygenTherapy.RA]: 'RA (Reservoir Cannula)',
  [OxygenTherapy.OTHER]: 'Other',
};

export const ConsciousStateLabel: Record<ConsciousState, string> = {
  [ConsciousState.ALERT]: 'Alert',
  [ConsciousState.PAIN]: 'Pain',
  [ConsciousState.UNRESPONSIVE]: 'Unresponsive',
  [ConsciousState.VERBAL]: 'Verbal',
};

export const FormTypeLabel: Record<FormType, string> = {
  [FormType.ORAL_HEALTH_ASSESSMENT_TOOL]: 'Oral Health Assessment Tool (OHAT)',
  [FormType.FALL_RISK_ASSESSMENT_TOOL]: 'Fall Risk Assessment Tool (FRAT)',
  [FormType.DE_MORTON_MOBILITY_INDEX]: 'de Morton Mobility Index (DEMMI)',
  [FormType.BRADEN_SCALE]: 'Braden Scale',
  [FormType.DELIRIUM_SCREEN]: 'Delirium Screening',
  [FormType.MINI_NUTRITIONAL_ASSESSMENT]:
    'MNA (Mini Nutritional Assessment - Long Form)',
  [FormType.THE_BARTHEL_INDEX]: 'The Barthel Index',
  [FormType.MOBILITY_AND_TRANSFER_ASSESSMENT]:
    'Mobility and Transfer Assessment',
  [FormType.BEHAVIOUR_SUPPORT_PLAN]:
    'Behaviour Support Plan (Restrictive Practice)',
  [FormType.SELF_ADMINISTRATION_OF_MEDICATION]:
    'Self-Administration of Medication (SAM)',
  [FormType.ABOUT_ME_ASSESSMENT]: 'About Me Assessment',
  [FormType.ADMISSION_AND_INTAKE]: 'Admission Intake Form',
};

export const IncidentSeverityLevelLabel: Record<IncidentSeverityLevel, string> =
  {
    [IncidentSeverityLevel.MILD]: 'Mild',
    [IncidentSeverityLevel.MODERATE]: 'Moderate',
    [IncidentSeverityLevel.NEAR_MISS]: 'Near Miss',
    [IncidentSeverityLevel.SEVERE]: 'Severe',
  };

export const EyeReactionLabel: Record<EyeReaction, string> = {
  [EyeReaction.NORMAL]: 'Normal',
  [EyeReaction.SLOW]: 'Slow',
  [EyeReaction.NO]: 'No',
};

export const StrengthLabel: Record<Strength, string> = {
  [Strength.NORMAL]: 'Normal',
  [Strength.BASELINE]: 'Baseline',
  [Strength.WEAK]: 'Weak',
  [Strength.NO]: 'No',
};

export const SpeechLabels: Record<Speech, string> = {
  [Speech.CLEAR]: 'Clear',
  [Speech.SLURRED]: 'Slurred',
  [Speech.INCOHERENT]: 'Incoherent',
  [Speech.NON_VERBAL]: 'Non-Verbal',
};

export const BehaviorLabels: Record<Behavior, string> = {
  [Behavior.ALERT]: 'Alert',
  [Behavior.DROWSY]: 'Drowsy',
  [Behavior.AGITATED]: 'Agitated',
  [Behavior.DISORIENTED]: 'Disoriented',
  [Behavior.LETHARGIC]: 'Lethargic',
  [Behavior.UNRESPONSIVE]: 'Unresponsive',
};

export const DeliriumIndicatorsLabels: Record<DeliriumIndicators, string> = {
  [DeliriumIndicators.NONE]: 'None',
  [DeliriumIndicators.FLUCTUATING_ATTENTION]: 'Fluctuating Attention',
  [DeliriumIndicators.ALTERED_PERCEPTION]: 'Altered Perception',
  [DeliriumIndicators.HALLUCINATIONS]: 'Hallucinations',
};
export const AbbeyTypeLabels: Record<TypeOfPain, string> = {
  [TypeOfPain.CHRONIC]: 'Chronic',
  [TypeOfPain.ACUTE]: 'Acute',
  [TypeOfPain.ACUTE_ON_CHRONIC]: 'Acute on Chronic',
};

export const BreakfastFoodItemLabels: Record<BreakfastItem, string> = {
  [BreakfastItem.CEREAL]: 'Cereal',
  [BreakfastItem.MILK]: 'Milk',
  [BreakfastItem.YOGHURT]: 'Yoghurt',
  [BreakfastItem.HOT_BREAKFAST]: 'Hot Breakfast',
  [BreakfastItem.BREAD]: 'Bread',
  [BreakfastItem.FRUIT]: 'Fruit',
  [BreakfastItem.JUICE]: 'Juice',
  [BreakfastItem.SUPPLEMENT]: 'Supplement',
 
};

export const TeaItemLabels: Record<TeaItem, string> = {
  [TeaItem.SNACK]: 'Snack',
  [TeaItem.JUICE_TEA_COFFEE]: 'Juice/Tea/Coffee',
  [TeaItem.SUPPLEMENT]: 'Supplement',
};

export const LunchDinnerItemLabels: Record<LunchDinnerItem, string> = {
  [LunchDinnerItem.SOUP]: 'Soup',
  [LunchDinnerItem.MEAT]: 'Meat',
  [LunchDinnerItem.POTATO_RICE]: 'Potato/Rice',
  [LunchDinnerItem.VEGIES_SALAD]: 'Vegies Salad',
  [LunchDinnerItem.BREAD]: 'Bread',
  [LunchDinnerItem.FRUIT]: 'Fruit',
  [LunchDinnerItem.DESSERT]: 'Dessert',
  [LunchDinnerItem.JUICE]: 'Juice',
  [LunchDinnerItem.SUPPLEMENT]: 'Supplement',
  [LunchDinnerItem.SANDWICH]: 'SandWich', 
};

export const AmountItemLabels: Record<Amount, string> = {
  [Amount.ONE]: 'All',
  [Amount.POINT_FIVE]: '1/2',
  [Amount.POINT_SEVEN_FIVE]: '3/4',
  [Amount.POINT_TWO_FIVE]: '1/4',
  [Amount.ZERO]: 'None',
};

