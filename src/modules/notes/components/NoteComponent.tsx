import { PiPaperPlane } from 'react-icons/pi';
import { Formik, Form } from 'formik';
import { SlStar } from 'react-icons/sl';
import { PiPaperPlaneTiltLight, PiDotsThreeOutlineFill } from 'react-icons/pi';

import type { INote } from '@/interfaces/note.interface';
import { EntityCard, MyInput } from '@/components';

interface NoteProps {
  note: INote;
}

export default function NoteComponent({ note }: NoteProps) {
  return (
    <div className="mb-4 h-auto w-full max-w-full rounded-xl border-0 bg-white px-4 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <EntityCard
          fullName={note?.resident?.full_name}
          profile={note?.resident?.photo}
        />
        <div className="rounded-sm border border-gray-200 p-1">
          <h3 className="truncate text-sm font-bold">{note?.category}</h3>
        </div>
      </div>

      <div className="mt-3">
        <p className="text-justify text-sm break-words">{note?.description}</p>
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="flex cursor-pointer items-center gap-x-3">
              <PiPaperPlane size={14} />
              <span className="text-sm font-light">comment</span>
              <SlStar size={14} />
              <PiDotsThreeOutlineFill size={14} />
            </span>
          </div>
          <div className="text-sm font-bold">
            Written by: {note?.user?.full_name} on
          </div>
        </div>

        <div className="mt-2 flex items-center gap-x-2">
          <Formik
            initialValues={{ comment: '' }}
            onSubmit={(values) => {
              console.log('Comment submitted:', values.comment);
            }}
          >
            <Form className="min-w-0 flex-1">
              <MyInput
                name="comment"
                inputType="text"
                placeholder="Write a Comment..."
                className="w-full max-w-full"
              />
            </Form>
          </Formik>

          <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300">
            <PiPaperPlaneTiltLight size={14} className="shrink-0" />
          </div>
        </div>

        <div className="mt-2 px-2">
          <h3 className="text-sm font-bold">Comments</h3>
          <div className="mt-3">
            {/* <p className="text-justify text-sm break-words">
          {item?.comment}
        </p> */}
          </div>
        </div>
      </div>
    </div>
  );
}
