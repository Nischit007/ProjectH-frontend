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
  type IAbbey,
  type IResident,
  type ITableColumns,
} from '@/interfaces';
import { AbbeyTypeLabels } from '@/utils';
import { useChartApi } from '@/apiHooks';
import { OptionLabels } from './helpers';
import EditAbbeyPain from './EditAbbeyPain';

export default function AbbeyPainChart({ resident }: { resident: IResident }) {
  const [isEdit, setEdit] = useState('');
  const { getListHander, listState, list } = useChartApi();

  useEffect(() => {
    getListHander(Chart.ABBEY, resident?.id);
  }, []);

  const TableColum: ITableColumns<ChartGeneric<IAbbey>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'Vocalisation',
      render: (value, record) => {
        return <div>{OptionLabels[record?.data?.vocalisation]}</div>;
      },
    },

    {
      title: 'Facial Expression',
      render: (value, record) => {
        return <div>{OptionLabels[record?.data?.facial_expression]}</div>;
      },
    },

    {
      title: 'Body Language Change',
      render: (value, record) => {
        return <div> {OptionLabels[record?.data?.body_language_change]}</div>;
      },
    },

    {
      title: 'Behavioural Change',
      render: (value, record) => {
        return <div> {OptionLabels[record?.data?.behavioural_change]}</div>;
      },
    },

    {
      title: 'Physiological Change',
      render: (value, record) => {
        return <div> {OptionLabels[record?.data?.physiological_change]}</div>;
      },
    },

    {
      title: 'Physical Change',
      render: (value, record) => {
        return <div> {OptionLabels[record?.data?.physical_change]}</div>;
      },
    },

    {
      title: 'Type of pain',
      render: (value, record) => {
        return <div> {AbbeyTypeLabels[record?.data?.type_of_pain]}</div>;
      },
    },

    {
      title: 'Action Taken',
      render: (value, record) => {
        return (
          <div className="flex flex-wrap gap-1">
            {record?.data?.action_taken?.map((e, key) => {
              return (
                <span className="bg-gray-200 px-2 whitespace-nowrap" key={key}>
                  {e}
                </span>
              );
            })}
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
            description={record?.user?.designation}
            fullName={record?.user?.full_name}
          />
        );
      },
    },

    {
      title: 'Actions',
      render: (values, record) => {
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
    <div className="h-full rounded-md bg-white p-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-end">
          <EditAbbeyPain resident={resident} />
        </div>
        <div className="overflow-x-scroll">
          <MyTable
            isLoading={listState == AsyncState.LOADING}
            data={list[Chart.ABBEY] || []}
            columns={TableColum}
          />
        </div>
        {isEdit && (
          <EditAbbeyPain
            onClose={() => setEdit('')}
            edit_id={isEdit}
            resident={resident}
          />
        )}
      </div>
    </div>
  );
}
