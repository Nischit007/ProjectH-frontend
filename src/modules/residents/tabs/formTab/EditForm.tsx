import { useState } from 'react';

import { MyButton, MyModal, MyTag } from '@/components';
import { FormType } from '@/interfaces';
import { Forms } from '@/constants';
import { FormTypeLabel } from '@/utils';

import { MobilityTransferAssessment } from '../../forms';

export default function EditForm() {
  const [open, setOpen] = useState(false);
  const [selectedForm, setSelectedForm] = useState<FormType>(
    FormType.MOBILITY_AND_TRANSFER_ASSESSMENT
  );

  const FormRender = (() => {
    switch (selectedForm) {
      case FormType.MOBILITY_AND_TRANSFER_ASSESSMENT:
        return <MobilityTransferAssessment />;
      default:
        return <MobilityTransferAssessment />;
    }
  })();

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
          onCancel={() => setOpen(false)}
          title={`Create ${FormTypeLabel[selectedForm] || ''}`}
        >
          {FormRender}
        </MyModal>
      )}
    </>
  );
}
