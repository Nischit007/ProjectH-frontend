import { useState } from 'react';
import dayjs from 'dayjs';

import { MyButton, ReportLoader } from '@/components';
import { AppIcon, type Alert } from '@/interfaces';
import { dateFormatter, getIconsHandler } from '@/utils';
import { useAlertApi } from '@/apiHooks';

export default function AlertSection() {
  const { list, listState } = useAlertApi();
  return (
    <div className="overflow-scroll rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Alerts</span>
      </div>
      <div className="h-[150px] overflow-y-scroll">
        <div className="flex flex-col gap-1 p-3">
          <ReportLoader list={list} loadingState={listState} />
          {list?.map((e, key) => {
            return <AlertCard data={e} key={key} />;
          })}
        </div>
      </div>
    </div>
  );
}

const AlertCard = ({ data }: { data: Alert }) => {
  const [isOpen, setOpen] = useState(false);
  const DownIcon = getIconsHandler(AppIcon.DOWN);
  const { getListHandler, resolveAlertHandler } = useAlertApi();

  const Icon = (() => {
    switch (data.type) {
      default:
        return getIconsHandler(AppIcon.INCIDENT);
    }
  })();

  const handleResolve = async () => {
    resolveAlertHandler(data?.id as string, {
      onSuccess: async () => {
        await getListHandler(data?.resident?.id as string);
      },
    });
  };

  const isActive =
    !data?.is_resolved && dayjs(data?.end_date).isBefore(new Date());
  return (
    <div className="cursor-pointer overflow-hidden rounded-md">
      <div
        onClick={() => setOpen((e) => !e)}
        className={`flex items-center justify-between p-2 px-3 text-sm font-medium ${!isActive ? 'bg-red-100' : 'bg-yellow-100'}`}
      >
        <div className="flex items-center gap-2">
          <Icon className="text-base" /> <span>{data?.title}</span>
        </div>
        <div className="text-text-secondary text-xs">
          <DownIcon className={`${isOpen ? '' : '-rotate-90'} `} />
        </div>
      </div>
      {isOpen && (
        <div
          className={`flex flex-col gap-1 bg-red-50 p-2 text-sm ${!isActive ? 'bg-red-50' : 'bg-yellow-50'}`}
        >
          <p>{data?.description}</p>
          <div className="flex items-center justify-between">
            {!data?.is_resolved && (
              <MyButton
                name="Resolve"
                size="small"
                color="primary"
                variant="solid"
                onClick={handleResolve}
              />
            )}
            <span className="text-text-secondary text-left text-xs">
              {dateFormatter(data?.date, { showTime: true })}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
