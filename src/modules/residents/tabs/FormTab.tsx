import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import { Params } from '@/interfaces';
import { useFormApi, useResidentApi } from '@/apiHooks';

import { EditForm, FormList } from '@/contents/form';

export default function FormTab() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);

  const { id } = useParams<Params>();

  const { list, listState, getListHander } = useFormApi();
  const { details: resident } = useResidentApi();
  const fetchHandler = () => {
    getListHander({ resident_id: id });
  };

  useEffect(() => {
    if (!id) return;
    fetchHandler();
  }, [id]);

  return (
    <div className="hide-scrollbar flex h-full flex-col gap-2 overflow-scroll rounded-md bg-white p-4">
      <div className="flex items-center justify-end">
        <EditForm
          onEditSuccess={() => {
            fetchHandler();
          }}
          resident={resident}
        />
      </div>
      <FormList
        list={list}
        listState={listState}
        resident={resident}
        selectedKeys={selectedKeys}
        setSelectedKey={(keys) => setSelectedKey(keys)}
      />
    </div>
  );
}
