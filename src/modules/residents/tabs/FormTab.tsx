import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import { Params } from '@/interfaces';
import { useFormApi, useResidentApi } from '@/apiHooks';

import { EditForm, FormList } from '@/contents/form';
import { useAppDispatch, useAppSelector, useFilterContext } from '@/hooks';
import { FormActions } from '@/store';
import { ArchiveComponent } from '@/components';

export default function FormTab() {
  const { id } = useParams<Params>();

  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const PAGE_ID = `resident_form_page_${id}`;

  const lastLoadedId = useAppSelector((state) => state.form.lastLoadedId);

  const { list, listState, getListHander } = useFormApi();
  const { details: resident } = useResidentApi();
  const { filter } = useFilterContext();
  const dispatch = useAppDispatch();
  const fetchHandler = () => {
    getListHander({ is_archive: filter?.is_archive, resident_id: id });
    dispatch(FormActions.setLastLoadedId(PAGE_ID));
  };

  useEffect(() => {
    // if (!id || PAGE_ID == lastLoadedId) return;

    fetchHandler();
  }, [id, lastLoadedId, PAGE_ID, filter]);

  return (
    <div className="hide-scrollbar flex h-full flex-col gap-2 overflow-scroll rounded-md bg-white p-4">
      <div className="flex items-center justify-end gap-2">
        <EditForm
          onEditSuccess={() => {
            fetchHandler();
          }}
          resident={resident}
        />
        <ArchiveComponent />
      </div>
      <FormList
        onSuccess={() => fetchHandler()}
        list={list}
        listState={listState}
        resident={resident}
        selectedKeys={selectedKeys}
        setSelectedKey={(keys) => setSelectedKey(keys)}
      />
    </div>
  );
}
