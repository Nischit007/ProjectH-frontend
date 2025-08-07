import { useState } from 'react';
import { Formik, Form } from 'formik';

import { dateFormatter } from '@/utils/helpers';
import { AppIcon, type INote, type INoteComment } from '@/interfaces';
import { getIconsHandler, NoteCategoryLabels } from '@/utils';
import { EntityCard, MoreOptionMenu, MyButton, MyInput } from '@/components';

interface NoteProps {
  note: INote;
}

export default function NoteComponent({ note }: NoteProps) {
  const MessageIcon = getIconsHandler(AppIcon.CHAT);
  const StarIcon = getIconsHandler(AppIcon.STAR_OUTLINE);
  const [showCommentInput, setCommentInput] = useState(false);

  return (
    <div className="flex w-full flex-col gap-2 rounded-xl bg-white p-4 shadow-xs">
      <div className="flex items-center justify-between">
        <EntityCard
          subTitle="Patient"
          fullName={note?.resident?.full_name}
          profile={note?.resident?.photo}
        />
        <div className="border-layout-border rounded-sm border px-2 py-1 text-sm">
          {NoteCategoryLabels[note?.category]}
        </div>
      </div>
      <div>
        <h1 className="text-lg font-medium">{note?.title}</h1>
        <p className="text-text-primary text-sm">{note?.description}</p>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-text-secondary flex items-center gap-4">
          <button
            onClick={() => setCommentInput((e) => !e)}
            className="flex cursor-pointer items-center gap-2 text-sm"
          >
            <MessageIcon />
            <span>comment</span>
          </button>
          <button className="text-lg">
            <StarIcon />
          </button>

          <MoreOptionMenu
            size="small"
            varient="text"
            menu={[
              {
                label: 'Edit',
                onClick: () => {},
              },
              {
                label: 'Delete',
                onClick: () => {},
              },
            ]}
          />
        </div>
        <div className="text-text-secondary text-sm">
          {note?.user?.full_name} - {note?.user?.designation} on{' '}
          {dateFormatter(note?.date, { showTime: true })}
        </div>
      </div>
      {showCommentInput && (
        <Formik
          initialValues={{ comment: '' }}
          onSubmit={(values) => {
            console.log('Comment submitted:', values.comment);
          }}
        >
          <Form className="flex items-center gap-2">
            <div className="flex-1">
              <MyInput
                variant="filled"
                name="comment"
                inputSize="middle"
                inputType="text"
                placeholder="Write a comment..."
              />
            </div>

            <MyButton
              size="middle"
              isRounded
              htmlType="submit"
              variant="outlined"
              iconType={AppIcon.CHAT}
            />
          </Form>
        </Formik>
      )}
      {note?.comments?.length > 0 && (
        <div className="mt-1 flex flex-col gap-3">
          <span className="text-sm font-medium">
            Comments ({note?.comments?.length})
          </span>
          <div className="flex flex-col gap-3">
            {note?.comments?.map((comment, key) => {
              return <CommentCard comment={comment} key={key} />;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function CommentCard({ comment }: { comment: INoteComment }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="rounded-md bg-gray-50 p-2 text-sm">
        <p>{comment?.comment}</p>
      </div>
      <div className="flex items-center gap-2 px-2">
        <div className="text-text-secondary text-sm">
          {comment?.user?.full_name} - {comment?.user?.designation} on{' '}
          {dateFormatter(comment?.date, { showTime: true })}
        </div>
        <MoreOptionMenu
          size="small"
          varient="text"
          menu={[
            {
              label: 'Edit',
              onClick: () => {},
            },
            {
              label: 'Delete',
              onClick: () => {},
            },
          ]}
        />
      </div>
    </div>
  );
}
