import { Behavior, DeliriumIndicators, LeftArm, LeftEye, LeftEyeSize, LeftLeg, RightArm, RightEye, RightEyeSize, RightLeg, Speech, type NeurologicalChart } from "@/interfaces";



export const neurological: NeurologicalChart[] = [
    {
        date: new Date('2023-10-01T08:00:00'),
        eye_opening: 4,
        verbal_response: 5,
        motor_response: 6,
        total: 15,
        right_eye_size: RightEyeSize.THREE,
        left_eye_size: LeftEyeSize.SIX,
        right_eye_reaction: RightEye.NORMAL,
        left_eye_reaction: LeftEye.NORMAL,
        right_arm: RightArm.NORMAL,
        left_arm: LeftArm.NORMAL,
        right_leg: RightLeg.NORMAL,
        left_leg: LeftLeg.NORMAL,
        speech: Speech.CLEAR,
        behavior: Behavior.ALERT,
        delirium_indicators: DeliriumIndicators.NONE,
        notes: 'Neurological chart is done',
        user: {
            full_name:'Chis Hemsworth',
            designation:'Registered Nurse',
          },
      },
      {
        date: new Date('2023-10-02T10:30:00'),
        eye_opening: 3,
        verbal_response: 3,
        motor_response: 4,
        total: 10,
        right_eye_size: RightEyeSize.THREE,
        left_eye_size: LeftEyeSize.SIX,
        right_eye_reaction: RightEye.SLOW,
        left_eye_reaction: LeftEye.SLOW,
        right_arm: RightArm.WEAK,
        left_arm: LeftArm.BASELINE,
        right_leg: RightLeg.BASELINE,
        left_leg: LeftLeg.WEAK,
        speech: Speech.SLURRED,
        behavior: Behavior.DROWSY,
        delirium_indicators: DeliriumIndicators.FLUCTUATING_ATTENTION,
        notes: 'Neurological chart is done',
        user: {
            full_name:'Chis Hemsworth',
            designation:'Registered Nurse',
          },
      },

]