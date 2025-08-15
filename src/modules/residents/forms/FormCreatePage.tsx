import { useState } from 'react';
import { MyButton, MyInput, MyModal } from '@/components';
import { AppIcon, BowelContinenceStatus } from '@/interfaces';

export default function FormCreatePage() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div>
        <MyButton
          iconType={AppIcon.ADD}
          size="middle"
          color="primary"
          onClick={() => setOpen(true)}
          name="Create New"
        />
      </div>
      {open && (
        <MyModal
          onCancel={() => setOpen(false)}
          title="Add Bowel Record"
        ></MyModal>
      )}
    </>
  );
}
