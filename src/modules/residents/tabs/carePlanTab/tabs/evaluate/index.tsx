import { useEffect, useState } from 'react';
import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyTable,
  ExpandableText,
} from '@/components';
import {
  type ITableColumns,
  type ICareplanEvalutation,
  type IResident,
  AsyncState,
} from '@/interfaces';
import { useCarePlanEvaluatationApi } from '@/apiHooks';

import EditEvaluate from './EditEvaluate';
import { UserDesignationLabels } from '@/utils';

export default function CareplanEvaluationPage({
  resident,
}: {
  resident: IResident;
}) {
  const [isEdit, setEdit] = useState('');

  const { list, listState, getListHander } = useCarePlanEvaluatationApi();
  const TableColum: ITableColumns<ICareplanEvalutation>[] = [
    {
      title: 'Evaluation Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },

    {
      title: 'Next Evaluation Due',
      render: (value, record) => {
        return <DateFormatter date={record?.next_evaluation_due} />;
      },
    },

    {
      title: 'Note',
      render: (value, record) => {
        return <ExpandableText text={record?.note} />;
      },
    },

    {
      title: 'Staff',
      render: (value, record) => {
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={
              record?.user?.designation
                ? UserDesignationLabels[record?.user?.designation]
                : ''
            }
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
              ]}
            />
          </div>
        );
      },
    },
  ];
  useEffect(() => {
    getListHander(resident?.id);
  }, [resident]);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-end">
        <EditEvaluate resident={resident} />
      </div>
      <MyTable
        pagination={{
          pageSize: 10,
        }}
        data={list}
        isLoading={listState === AsyncState.LOADING}
        columns={TableColum}
      />
      {isEdit && (
        <EditEvaluate
          onClose={() => setEdit('')}
          edit_id={isEdit}
          resident={resident}
        />
      )}
    </div>
  );
}
