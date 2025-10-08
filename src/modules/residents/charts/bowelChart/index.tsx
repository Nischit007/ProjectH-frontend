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
  type IBowel,
  type IResident,
  type ITableColumns,
} from '@/interfaces';
import {
  BowelColorLabels,
  BowelContinenceStatusLabels,
  BowelOdourLabels,
  BowelQuantityLabels,
  BowelTypeLabels,
  BowelUrgencyLabels,
} from '@/utils';
import { useChartApi } from '@/apiHooks';

import EditBowelRecord from './EditBowelRecord';

export default function BowelChart({ resident }: { resident: IResident }) {
  const [isEdit, setEdit] = useState('');

  const { getListHander, listState, list } = useChartApi();

  useEffect(() => {
    getListHander(Chart.BOWEL, resident?.id);
  }, []);
  const TableColum: ITableColumns<ChartGeneric<IBowel>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Continence Status',
      render: (value, record) => {
        return (
          <div>
            {BowelContinenceStatusLabels[record?.data?.continence_status]}
          </div>
        );
      },
    },

    {
      title: 'Type of Bowel Movement',
      render: (value, record) => {
        return (
          <div>
            {BowelTypeLabels[record?.data?.type]}-{''}{' '}
            {record?.data?.classification}
          </div>
        );
      },
    },

    {
      title: 'Quantity',
      render: (value, record) => {
        return <div> {BowelQuantityLabels[record?.data?.quantity]}</div>;
      },
    },

    {
      title: 'Colour',
      render: (value, record) => {
        return <div> {BowelColorLabels[record?.data?.color]}</div>;
      },
    },

    {
      title: 'Odour',
      render: (value, record) => {
        return <div> {BowelOdourLabels[record?.data?.odour]}</div>;
      },
    },

    {
      title: 'Urgency',
      render: (value, record) => {
        return <div> {BowelUrgencyLabels[record?.data?.urgency]}</div>;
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
            description={record?.user?.designation}
            fullName={record?.user?.full_name}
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
    <div className="hide-scroll flex h-full flex-col gap-2 overflow-scroll rounded-md bg-white p-4">
      <div className="flex items-center justify-end">
        <EditBowelRecord resident={resident} />
      </div>
      <div className="overflow-x-scroll">
        <MyTable
          data={list[Chart.BOWEL] || []}
          isLoading={listState == AsyncState.LOADING}
          columns={TableColum}
        />
      </div>
      {isEdit && (
        <EditBowelRecord
          onClose={() => setEdit('')}
          edit_id={isEdit}
          resident={resident}
        />
      )}
    </div>
  );
}
