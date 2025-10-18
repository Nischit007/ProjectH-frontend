import { Formik, Form } from 'formik';
import { MyButton, MyInput, MyTag } from '@/components';

import { Charts } from '@/constants';
import { useOptionApi } from '@/apiHooks';
import { decodeFloorOptions, decodeResidentOptions } from '@/utils';
import {
  AppIcon,
  type ReportFilterInterface,
  SystemModule,
} from '@/interfaces';

export default function FilterComponent({
  onSubmit,
}: {
  onSubmit: (values: ReportFilterInterface) => void;
}) {
  const initialValue = {
    charts: [],
    floors: [],
    forms: [],
    modules: [],
    residents: [],
    date: [],
    room_no: '',
  } as ReportFilterInterface;
  const {
    floor: { list: floorList },
    resident: { list: residentList },
  } = useOptionApi();
  return (
    <Formik
      initialValues={initialValue}
      onSubmit={(values) => {
        onSubmit(values);
      }}
    >
      {({ values, setFieldValue }) => {
        const canSelectFloors = !values?.residents?.length;
        const canSelectResident = !values?.floors?.length;
        const canSelectCharts = values?.modules?.some(
          (e) => e == SystemModule.CHART
        );
        return (
          <Form className="flex items-end gap-2 py-5">
            <div className="flex flex-col gap-2">
              <span className="text-sm">Modules</span>
              <MyTag
                value={values?.modules}
                multipleValue
                onChange={(e) => {
                  setFieldValue('modules', e);
                }}
                placeholder="Select modules"
                styles={{
                  minWidth: 280,
                }}
                maxTagCount={2}
                options={[
                  {
                    label: 'Tasks',
                    value: SystemModule.TASK,
                  },
                  {
                    label: 'Incidents',
                    value: SystemModule.INCIDENT,
                  },
                  {
                    label: 'Notes',
                    value: SystemModule.NOTE,
                  },
                  {
                    label: 'Charts',
                    value: SystemModule.CHART,
                  },
                  {
                    label: 'Forms',
                    value: SystemModule.FORM,
                  },
                ]}
              />
            </div>

            {canSelectCharts && (
              <div className="flex flex-col gap-2">
                <span className="text-sm">Charts</span>
                <MyTag
                  value={values?.charts}
                  multipleValue
                  onChange={(e) => {
                    setFieldValue('charts', e);
                  }}
                  placeholder="Select charts"
                  styles={{
                    minWidth: 250,
                    maxWidth: 250,
                  }}
                  maxTagCount={1}
                  options={Charts.map((e) => ({
                    label: e?.name,
                    value: e?.key,
                  }))}
                />
              </div>
            )}
            {canSelectResident && (
              <div className="flex flex-col gap-2">
                <span className="text-sm">Residents</span>
                <MyTag
                  value={values?.residents}
                  multipleValue
                  onChange={(e) => {
                    setFieldValue('residents', e);
                  }}
                  placeholder="Select residents"
                  styles={{
                    minWidth: 280,
                  }}
                  maxTagCount={1}
                  options={decodeResidentOptions(residentList)}
                />
              </div>
            )}
            {canSelectFloors && (
              <div className="flex flex-col gap-2">
                <span className="text-sm">Floors</span>
                <MyTag
                  value={values?.floors}
                  multipleValue
                  onChange={(e) => {
                    setFieldValue('floors', e);
                  }}
                  placeholder="Select floors"
                  styles={{
                    minWidth: 150,
                    maxWidth: 200,
                  }}
                  maxTagCount={1}
                  options={decodeFloorOptions(floorList)}
                />
              </div>
            )}
            <MyInput name="date" label="Date" inputType="date-range" />
            <MyButton
              name="Apply Filter"
              iconType={AppIcon.FILTER}
              htmlType="submit"
              size="middle"
              color="primary"
            />
          </Form>
        );
      }}
    </Formik>
  );
}
