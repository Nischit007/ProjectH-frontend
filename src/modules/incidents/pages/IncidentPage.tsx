import { useEffect, useState } from 'react';
import { Outlet } from 'react-router';

import { AppIcon } from '@/interfaces';
import { useIncidentApi } from '@/apiHooks';
import { convertFilterToListQuery } from '@/utils';
import { exportIncidentToExcel } from '@/utils/excel';
import { useAuthorization, useFilterContext } from '@/hooks';
import {
  ArchiveComponent,
  FilterComponent,
  MyButton,
  PageLayout,
} from '@/components';
import { EditIncidentForm, IncidentTable } from '@/contents/incident';

export default function IncidentPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const { getListHander, list, listState } = useIncidentApi();
  const { filter } = useFilterContext();
  const { currentHome } = useAuthorization();

  const fetchHandler = () => {
    getListHander(convertFilterToListQuery(filter));
  };

  useEffect(() => {
    fetchHandler();
  }, [currentHome, filter]);

  return (
    <PageLayout
      title={{
        moduleName: 'Incidents',
        pageName: 'List',
      }}
      rightChildren={
        <div className="flex items-center gap-2">
          <FilterComponent
            config={{
              hideLabel: true,
            }}
            filters={{
              dateRange: true,
              residents: true,
              room_no: true,
              floors: true,
            }}
          />
          {list?.length > 0 && (
            <MyButton
              onClick={() => exportIncidentToExcel(list)}
              name="Export to XLSX"
              color="primary"
              iconType={AppIcon.EXCEL}
              variant="outlined"
              size="middle"
            />
          )}
          <EditIncidentForm onSuccessHandler={fetchHandler} />
          <ArchiveComponent />
        </div>
      }
    >
      <div className="hide-scrollbar h-full w-full overflow-x-scroll rounded-lg bg-white p-4">
        <IncidentTable
          list={list}
          selectedKeys={selectedKeys}
          onEditSuccess={fetchHandler}
          setSelectedKey={(keys) => setSelectedKey(keys)}
          listState={listState}
          pagination={{
            pageSize: 5,
          }}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
