import { useEffect, useState } from 'react';
import { Outlet, useLocation, useParams } from 'react-router';

import { useRouting } from '@/hooks';
import type { IResident, Params } from '@/interfaces';
import { EntityImage, MyTab, MyTag, PageLayout } from '@/components';
import {
  calculateAge,
  dateFormatter,
  getResidentNameWithTitle,
  getResidentStatusOptions,
} from '@/utils';
import { useResidentApi } from '@/apiHooks';

export default function EditResidentPage() {
  const { id } = useParams<Params>();
  const { getDetailsHander, details } = useResidentApi();
  const { getLastSegment } = useRouting();
  const [activeTab, setActiveTab] = useState('');
  const location = useLocation();
  useEffect(() => {
    const urlLastSegment = getLastSegment();
    const tabKey = urlLastSegment == id ? '' : urlLastSegment;
    setActiveTab(tabKey);
  }, [location]);

  useEffect(() => {
    if (!id) return;
    getDetailsHander(id);
  }, [id]);

  const PageTitle = (() => {
    switch (activeTab) {
      case 'forms':
        return 'Forms';
      case 'charts':
        return 'Charts';
      case 'notes':
        return 'Notes';
      case 'care-plan':
        return 'Care Plan';
      default:
        return 'Overview';
    }
  })();

  return (
    <PageLayout
      title={{
        moduleName: 'Residents',
        pageName: PageTitle,
      }}
    >
      <div className="hide-scrollbar flex h-full flex-col gap-4 overflow-scroll">
        <div className="grid grid-cols-[400px_auto] items-end gap-4">
          <ResidentProfle resident={details} />
          <MyTab
            isFullWidth
            control="routing"
            tabs={[
              {
                key: '',
                label: 'Overview',
              },
              {
                key: 'forms',
                label: 'Forms',
              },
              {
                key: 'charts',
                label: 'Charts',
              },
              {
                key: 'notes',
                label: 'Notes',
              },
              {
                key: 'care-plan',
                label: 'Care Plan',
              },
            ]}
            activeTab={activeTab}
          />
        </div>
        <Outlet />
      </div>
    </PageLayout>
  );
}

function ResidentProfle({ resident }: { resident: IResident }) {
  const age = calculateAge(resident?.birth_date);
  return (
    <div className="flex items-start gap-4 rounded-md bg-white p-3">
      <EntityImage
        fullName={resident?.first_name}
        profile={resident?.photo}
        size="large"
      />
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-base font-medium">
            {getResidentNameWithTitle(resident)}
          </span>
          <MyTag
            viewMode
            size="small"
            options={getResidentStatusOptions()}
            value={resident?.status}
          />
        </div>
        <div className="text-text-secondary flex flex-col text-sm">
          <span>
            Birth date:{' '}
            <span className="text-text-primary">
              {dateFormatter(resident?.birth_date)} ({age?.years} yrs{' '}
              {age?.days} days)
            </span>
          </span>
          <div className="flex items-center justify-between">
            <span>
              Floor:{' '}
              <span className="text-text-primary">{resident?.floor?.name}</span>
            </span>
            <span>
              Room: <span className="text-text-primary">{resident?.room}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
