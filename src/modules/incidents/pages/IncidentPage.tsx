import { useEffect, useState } from 'react';
import { Outlet } from 'react-router';

import { FilterComponent, MyButton, PageLayout } from '@/components';

import { useIncidentApi } from '@/apiHooks';
import { EditIncidentForm, IncidentTable } from '@/contents/incident';
import { AppIcon, type FilterInterface } from '@/interfaces';
import { convertFilterToListQuery } from '@/utils';
import { exportIncidentToExcel } from '@/utils/excel/exportIncident';

export default function IncidentPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const { getListHander, list, listState } = useIncidentApi();

  const fetchHandler = (query?: FilterInterface) => {
    getListHander(convertFilterToListQuery(query));
  };

  useEffect(() => {
    fetchHandler();
  }, []);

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
            onSubmit={(values) => fetchHandler(values)}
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
        </div>
      }
    >
      <div className="hide-scrollbar h-full w-full overflow-scroll rounded-lg bg-white p-4">
        <IncidentTable
          list={list}
          selectedKeys={selectedKeys}
          onEditSuccess={fetchHandler}
          setSelectedKey={(keys) => setSelectedKey(keys)}
          listState={listState}
          pagination={{
            pageSize: 10,
          }}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
