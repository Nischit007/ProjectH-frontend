import { MyButton } from '@/components';
import { AppIcon } from '@/interfaces';
import { dateFormatter, getIconsHandler } from '@/utils';
import React, { useState } from 'react';

interface Alert {
  id: string;
  title: string;
  type: 'INCIDENT' | 'PRESSURE_INJURY' | 'CLINICAL_CHART';
  description: string;
  date: Date;
  status: 'active' | 'unresolved';
}

export default function AlertSection() {
  const alertsData: Alert[] = [
    {
      id: 'a1',
      type: 'INCIDENT',
      title: 'Fall in Bathroom',
      description:
        'Resident slipped in the bathroom. No fractures, but bruising observed.',
      date: new Date(),
      status: 'active',
    },
    {
      id: 'a2',
      type: 'INCIDENT',
      title: 'Minor Head Injury',
      description:
        'Resident bumped head on cabinet while walking. Staff monitoring for dizziness.',
      date: new Date(),
      status: 'active',
    },
    {
      id: 'a3',
      type: 'PRESSURE_INJURY',
      title: 'Pressure Injury Stage 1',
      description: 'Redness observed on left heel. Monitoring initiated.',
      status: 'unresolved',
      date: new Date(),
    },
    {
      id: 'a4',
      type: 'CLINICAL_CHART',
      title: 'Fluid Monitoring Started',
      description:
        'Manager started fluid monitoring chart due to dehydration risk.',
      status: 'unresolved',
      date: new Date(),
    },
    {
      id: 'a5',
      type: 'CLINICAL_CHART',
      title: 'Behavior Monitoring Resolved',
      description: 'Behavior chart monitoring completed and closed by manager.',
      status: 'unresolved',
      date: new Date(),
    },
  ];
  return (
    <div className="overflow-scroll rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Alerts</span>
      </div>
      <div className="h-[150px] overflow-y-scroll">
        <div className="flex flex-col gap-1 p-3">
          {alertsData?.map((e, key) => {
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

  const Icon = (() => {
    switch (data.type) {
      default:
        return getIconsHandler(AppIcon.INCIDENT);
    }
  })();
  return (
    <div className="cursor-pointer overflow-hidden rounded-md">
      <div
        onClick={() => setOpen((e) => !e)}
        className={`flex items-center justify-between p-2 px-3 text-sm font-medium ${data?.status == 'active' ? 'bg-red-100' : 'bg-yellow-100'}`}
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
          className={`flex flex-col gap-1 bg-red-50 p-2 text-sm ${data?.status == 'active' ? 'bg-red-50' : 'bg-yellow-50'}`}
        >
          <p>{data?.description}</p>
          <div className="flex items-center justify-between">
            <MyButton
              name="Resolve"
              size="small"
              color="primary"
              variant="solid"
            />
            <span className="text-text-secondary text-left text-xs">
              {dateFormatter(data?.date, { showTime: true })}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
