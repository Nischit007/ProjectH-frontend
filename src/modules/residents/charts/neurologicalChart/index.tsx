import { useEffect, useState } from 'react';

import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyTable,
} from '@/components';
import {
  AsyncState,
  Chart,
  type ChartGeneric,
  type IResident,
  type ITableColumns,
  type NeurologicalChart,
} from '@/interfaces';
import {
  BehaviorLabels,
  DeliriumIndicatorsLabels,
  EyeReactionLabel,
  StrengthLabel,
  SpeechLabels,
} from '@/utils';
import { useChartApi } from '@/apiHooks';
import EditNeurological from './EditNeurological';
import { OptionLabel } from './helpers';

export default function Neurological({ resident }: { resident: IResident }) {
  const [isEdit, setEdit] = useState('');

  const { getListHander, listState, list } = useChartApi();

  useEffect(() => {
    getListHander(Chart.NEUROLOGICAL, resident?.id);
  }, []);

  const TableColum: ITableColumns<ChartGeneric<NeurologicalChart>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Eye Opening',
      render: (value, record) => {
        return (
          <div>{OptionLabel?.eyeOpen[record?.data?.eye_opening] || 'N/A'}</div>
        );
      },
    },

    {
      title: 'Verbal Response',
      render: (value, record) => {
        return (
          <div>
            {OptionLabel?.verbalResponse[record?.data?.verbal_response] ||
              'N/A'}
          </div>
        );
      },
    },

    {
      title: 'Motor Response',
      render: (value, record) => {
        return (
          <div>
            {' '}
            {OptionLabel?.motorResponse[record?.data?.motor_response] || 'N/A'}
          </div>
        );
      },
    },
    {
      title: 'Right Eye Size',
      render: (value, record) => {
        return <div> {record?.data?.right_eye_size}mm</div>;
      },
    },
    {
      title: 'Left Eye Size',
      render: (value, record) => {
        return <div> {record?.data?.left_eye_size}mm</div>;
      },
    },

    {
      title: 'Right Eye',
      render: (value, record) => {
        return <div> {EyeReactionLabel[record?.data?.right_eye_reaction]}</div>;
      },
    },

    {
      title: 'Left Eye',
      render: (value, record) => {
        return <div> {EyeReactionLabel[record?.data?.left_eye_reaction]}</div>;
      },
    },

    {
      title: 'Right Arm',
      render: (value, record) => {
        return <div> {StrengthLabel[record?.data?.right_arm]}</div>;
      },
    },

    {
      title: 'Left Arm',
      render: (value, record) => {
        return <div>{StrengthLabel[record?.data?.left_arm]}</div>;
      },
    },

    {
      title: 'Right Leg',
      render: (value, record) => {
        return <div>{StrengthLabel[record?.data?.right_leg]}</div>;
      },
    },

    {
      title: 'Left Leg',
      render: (value, record) => {
        return <div>{StrengthLabel[record?.data?.left_leg]}</div>;
      },
    },

    {
      title: 'Speech',
      render: (value, record) => {
        return <div>{SpeechLabels[record?.data?.speech]}</div>;
      },
    },

    {
      title: 'Behavior',
      render: (value, record) => {
        return <div>{BehaviorLabels[record?.data?.behavior]}</div>;
      },
    },

    {
      title: 'Delirium Indicators',
      render: (value, record) => {
        return (
          <div>
            {DeliriumIndicatorsLabels[record?.data?.delirium_indicators]}
          </div>
        );
      },
    },

    {
      title: 'Additional Comments',
      render: (value, record) => {
        return <ExpandableText text={record?.data?.notes} />;
      },
    },

    {
      title: 'Staff Name',
      render: (value, record) => {
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={record?.data?.user?.designation}
            fullName={record?.data?.user?.full_name}
          />
        );
      },
    },

    {
      title: 'Actions',
      render: (value, record) => {
        return (
          <div className="flex items-center gap-2">
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    setEdit(record?.id);
                  },
                },
                {
                  label: 'Archive',
                  onClick: () => {},
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  return (
    <div className="flex h-full flex-col gap-2 rounded-md bg-white p-4">
      <div className="flex items-center justify-end">
        <EditNeurological resident={resident} />
      </div>
      <div className="overflow-x-scroll">
        <MyTable
          data={list[Chart.NEUROLOGICAL] || []}
          isLoading={listState == AsyncState.LOADING}
          columns={TableColum}
        />
      </div>
      {isEdit && (
        <EditNeurological
          onClose={() => setEdit('')}
          edit_id={isEdit}
          resident={resident}
        />
      )}
    </div>
  );
}
