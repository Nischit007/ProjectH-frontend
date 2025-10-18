import { useTaskApi } from '@/apiHooks';
import { ExpandableText, MyTable, MyTag } from '@/components';
import { AsyncState, type ITableColumns, type ITask } from '@/interfaces';
import { dateFormatter, getTaskStatusOptions, TaskColors } from '@/utils';

export default function TaskSection() {
  const { list, listState } = useTaskApi();
  const Columns: ITableColumns<ITask>[] = [
    {
      render: (val, record) => {
        return (
          <div
            style={{
              borderColor: TaskColors[record?.status],
            }}
            className="border-l-2 pl-2 text-xs"
          >
            <span className="font-sm text-sm">{record?.title}</span>
            <ExpandableText text={record?.description} />
          </div>
        );
      },
    },
    {
      render: (val, record) => {
        return (
          <div>
            <MyTag
              value={record?.status}
              viewMode
              size="small"
              options={getTaskStatusOptions()}
            />
          </div>
        );
      },
    },
    {
      render: (val, record) => {
        return (
          <div className="flex flex-col text-xs">
            <span className="font-medium whitespace-nowrap">
              {dateFormatter(record?.end_date, { showTime: true })}
            </span>
            <span className="text-text-secondary">Due date</span>
          </div>
        );
      },
    },
  ];
  return (
    <div className="overflow-hidden rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Tasks</span>
      </div>
      <div className="border-layout-border m-3 max-h-[40vh] overflow-y-scroll">
        <MyTable
          size="small"
          hideHeader
          columns={Columns}
          isLoading={listState == AsyncState.LOADING}
          data={list || []}
        />
      </div>
    </div>
  );
}
