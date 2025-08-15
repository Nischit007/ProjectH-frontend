import * as yup from 'yup';
import {
  BowelContinenceStatus,
  BowelOdour,
  BowelQuantity,
  BowelUrgency,
  Color,
  Type,
  type IBowel,
} from '@/interfaces';

export const BowelRecordFormik = {
  initialValues: (value?: IBowel) => ({
    id: value?.id,
    date: value?.date || new Date(),
    bowel_opened_today: value?.bowel_opened_today || false,
    continence_status:
      value?.continence_status || BowelContinenceStatus.CONTINENT,
    type: value?.type || Type.TYPE_1,
    quantity: value?.quantity || BowelQuantity.LESS_THAN_QUARTER_CUP,
    color: value?.color || Color.BROWN,
    odour: value?.odour || BowelOdour.NORMAL,
    urgency: value?.urgency || BowelUrgency.NONE,
  }),

  validationSchema: yup.object().shape({
    date: yup.string().required(' '),
  }),
};
