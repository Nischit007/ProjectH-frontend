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
    bowel_opened: {
        bowel_opened_today: value?.bowel_opened?.bowel_opened_today || false,
        continence_status: value?.bowel_opened?.continence_status || BowelContinenceStatus.CONTINENT,
        type: value?.bowel_opened?.type || Type.TYPE_1, 
        quantity: value?.bowel_opened?.quantity || BowelQuantity.LESS_THAN_QUARTER_CUP, 
        color: value?.bowel_opened?.color || Color.BROWN,
        odour: value?.bowel_opened?.odour || BowelOdour.NORMAL, 
        urgency: value?.bowel_opened?.urgency || BowelUrgency.NONE, 
    },
  }),

  validationSchema: yup.object().shape({
    date: yup.string().required(' '),
  }),
};


