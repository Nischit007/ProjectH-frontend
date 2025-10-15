import { useEffect, useState } from 'react';
import { Outlet } from 'react-router';

import { PageLayout } from '@/components';

import { useIncidentApi } from '@/apiHooks';
import { EditIncidentForm, IncidentTable } from '@/contents/incident';

export default function IncidentPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const { getListHander, list, listState } = useIncidentApi();

  const fetechDataHandler = () => {
    getListHander();
  };

  useEffect(() => {
    fetechDataHandler();
  }, []);

  return (
    <PageLayout
      title={{
        moduleName: 'Incidents',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <EditIncidentForm onSuccessHandler={fetechDataHandler} />
        </div>
      }
    >
      <div className="hide-scrollbar h-full w-full overflow-scroll rounded-lg bg-white p-4">
        <IncidentTable
          list={list}
          selectedKeys={selectedKeys}
          onEditSuccess={fetechDataHandler}
          setSelectedKey={(keys) => setSelectedKey(keys)}
          listState={listState}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
