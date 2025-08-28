import { useState } from 'react';

import { FormType } from '@/interfaces';
import { Forms } from '@/constants';
import { FormTypeLabel } from '@/utils';
import { MyButton, MyModal, MyTag } from '@/components';
import { FormRenders } from './helpers';

export default function EditForm() {
  const [open, setOpen] = useState(false);
  const [selectedForm, setSelectedForm] = useState<FormType>(
    FormType.ORAL_HEALTH_ASSESSMENT_TOOL
  );

  return (
    <>
      <div className="border-layout-border flex items-center gap-2 rounded-md border bg-gray-100 p-1">
        <MyTag
          styles={{
            minWidth: 200,
          }}
          value={selectedForm}
          onChange={(e: any) => setSelectedForm(e)}
          options={Forms?.map((e) => ({
            label: e?.name,
            value: e?.key,
          }))}
        />
        <MyButton
          onClick={() => setOpen(true)}
          name="Create"
          size="middle"
          color="primary"
        />
      </div>
      {open && (
        <MyModal
          width={799}
          className="bg-gray-50"
          onCancel={() => setOpen(false)}
          title={`Create ${FormTypeLabel[selectedForm] || ''}`}
        >
          {FormRenders(selectedForm)}
        </MyModal>
      )}
    </>
  );
}
