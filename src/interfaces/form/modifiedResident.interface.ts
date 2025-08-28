
 export enum ModifiedPain {
    NO_PAIN = 'no_pain',
    MILD  = 'mild',
    MODERATE = 'moderate',
    SEVERE =  'severe',
  }

  
  export interface ModifiedResidentForm {
    pain_assessment:{
        pain_check: boolean;
        pain_type: string[];
        movement_observation: string[];
        have_any_pain: boolean;
        pain_location: string;
        how_bad_was_pain: ModifiedPain;
        comment: string;
    };

    detailed_pain_assessment:{
      about_all_pain: string[];
      pain_felt: string;
      worst_pain_experience: ModifiedPain;
      least_pain_experience: ModifiedPain;
      pain_right_now: ModifiedPain;
      comment: string;
    }

    pain_impact_on_walking_ability: 0 | 1 | 2 | 3;
    general_activity: 0 | 1 | 2 | 3;
    interactions_with_other_people: 0 | 1 | 2 | 3;
    comment: string;


    pain_management:{
        interventions_applied: string[];
        immediate_action_taken: string;
        effectiveness_of_the_interventions: string[];
        comment: string;
    }

  }
  