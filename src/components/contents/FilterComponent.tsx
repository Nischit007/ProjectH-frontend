import { useEffect } from 'react';
import { Formik, Form, useFormikContext } from 'formik';

import { ArchiveComponent, MyButton, MyInput, MyTag } from '@/components';
import { Charts } from '@/constants';
import { useOptionApi } from '@/apiHooks';
import { decodeFloorOptions, decodeResidentOptions } from '@/utils';
import { AppIcon, type FilterInterface, SystemModule } from '@/interfaces';
import { useAuthorization, useFilterContext } from '@/hooks';

const initialValue = {
  charts: [],
  floors: [],
  forms: [],
  modules: [],
  residents: [],
  date: [],
  room_no: '',
  is_archive: false,
} as FilterInterface;

export default function FilterComponent({
  onSubmit,
  filters,
  config,
}: {
  onSubmit?: (values: FilterInterface) => void;
  filters?: {
    charts?: boolean;
    floors?: boolean;
    forms?: boolean;
    modules?: boolean;
    residents?: boolean;
    dateRange?: boolean;
    room_no?: boolean;
    archive?: boolean;
  };
  config?: {
    hideLabel?: boolean;
  };
}) {
  const { setFilter } = useFilterContext();

  const {
    floor: { list: floorList },
    resident: { list: residentList },
  } = useOptionApi();
  const hideLabel = config?.hideLabel;

  const FilterHOC = ({
    label,
    children,
  }: {
    children: React.ReactNode;
    label: string;
  }) => {
    return (
      <div className="flex flex-col gap-2">
        {!hideLabel && <span className="text-sm">{label}</span>}
        {children}
      </div>
    );
  };

  useEffect(() => {
    // reinitialze the filter value in context
    setFilter(initialValue);
  }, []);
  return (
    <Formik
      initialValues={initialValue}
      onSubmit={(values) => {
        setFilter(values);
        typeof onSubmit === 'function' && onSubmit(values);
      }}
    >
      {({ values, setFieldValue }) => {
        const canSelectFloors = !values?.residents?.length;
        const canSelectResident = !values?.floors?.length;
        const canSelectCharts = values?.modules?.some(
          (e) => e == SystemModule.CHART
        );
        return (
          <Form className="flex items-end gap-2">
            <InitializeValue />
            {filters?.modules && (
              <FilterHOC label="Modules">
                <MyTag
                  value={values?.modules}
                  multipleValue
                  onChange={(e) => {
                    setFieldValue('modules', e);
                  }}
                  placeholder="Select modules"
                  styles={{
                    minWidth: 200,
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
              </FilterHOC>
            )}

            {canSelectCharts && filters?.charts && (
              <FilterHOC label="Charts">
                <MyTag
                  value={values?.charts}
                  multipleValue
                  onChange={(e) => {
                    setFieldValue('charts', e);
                  }}
                  placeholder="Select charts"
                  styles={{
                    minWidth: 250,
                  }}
                  maxTagCount={1}
                  options={Charts.map((e) => ({
                    label: e?.name,
                    value: e?.key,
                  }))}
                />
              </FilterHOC>
            )}
            {canSelectResident && filters?.residents && (
              <FilterHOC label="Residents">
                <MyTag
                  value={values?.residents}
                  multipleValue
                  onChange={(e) => {
                    setFieldValue('residents', e);
                  }}
                  placeholder="Select residents"
                  styles={{
                    minWidth: 180,
                  }}
                  maxTagCount={1}
                  options={decodeResidentOptions(residentList)}
                />
              </FilterHOC>
            )}
            {canSelectFloors && filters?.floors && (
              <FilterHOC label="Floors">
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
              </FilterHOC>
            )}
            {filters?.dateRange && (
              <MyInput
                name="date"
                label={hideLabel ? '' : 'Date'}
                inputType="date-range"
              />
            )}
            <MyButton
              variant="outlined"
              name="Apply Filter"
              iconType={AppIcon.FILTER}
              htmlType="submit"
              size="middle"
              color="primary"
            />
            {filters?.archive && <ArchiveComponent />}
          </Form>
        );
      }}
    </Formik>
  );
}

const InitializeValue = () => {
  const { setFilter } = useFilterContext();
  const { setValues } = useFormikContext();
  const { currentHome } = useAuthorization();

  useEffect(() => {
    setValues(initialValue);
    setFilter(initialValue);
    return () => {
      setFilter(initialValue);
    };
  }, [currentHome]);
  return <></>;
};
