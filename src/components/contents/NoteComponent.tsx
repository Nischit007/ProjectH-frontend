import { useState } from 'react';
import { Formik, Form } from 'formik';

import {
  AppIcon,
  Colors,
  NoteCategory,
  type INote,
  type INoteComment,
} from '@/interfaces';
import { getIconsHandler, NoteCategoryLabels, dateFormatter } from '@/utils';
import {
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyInput,
  MyTag,
} from '@/components';

interface NoteProps {
  note: INote;
  renderContext?: 'resident' | 'notes';
}

export default function NoteComponent({ note, renderContext }: NoteProps) {
  const MessageIcon = getIconsHandler(AppIcon.CHAT);
  const StarIcon = getIconsHandler(AppIcon.STAR_OUTLINE);
  const [showCommentInput, setCommentInput] = useState(false);
  const CategoryComponent = (
    <MyTag
      value={note?.category}
      options={[
        {
          label: NoteCategoryLabels[NoteCategory.CLINICAL],
          value: NoteCategory.CLINICAL,
          color: Colors.BLUE,
        },
        {
          label: NoteCategoryLabels[NoteCategory.MEDICAL],
          value: NoteCategory.MEDICAL,
          color: Colors.AMBER,
        },
        {
          label: NoteCategoryLabels[NoteCategory.PSYCHOLOGICAL],
          value: NoteCategory.PSYCHOLOGICAL,
          color: Colors.CYAN,
        },
      ]}
    />
  );

  return (
    <div className="flex w-full flex-col gap-2 rounded-xl bg-white p-4 shadow-xs">
      {renderContext == 'notes' && (
        <div className="flex items-center justify-between">
          <EntityCard
            subTitle="Resident"
            fullName={note?.resident?.full_name}
            profile={note?.resident?.photo}
          />
          {CategoryComponent}
        </div>
      )}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-medium">{note?.title}</h1>
          {renderContext == 'resident' && CategoryComponent}
        </div>
        <div>
          <p className={`text-text-primary text-sm`}>
            {note?.description && (
              <span
                className={`${note?.flagged && 'line-through blur-[0.7px]'}`}
              >
                {note?.description}
              </span>
            )}
            {note?.flagged?.description && (
              <span> {note?.flagged?.description}</span>
            )}
          </p>
        </div>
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
                label: 'Flag as error',
                hide: !!note?.flagged,
                onClick: () => {},
              },
              {
                label: 'Archive',
                onClick: () => {},
              },
            ]}
          />
        </div>
        <div className="text-text-secondary text-sm">
          {note?.flagged ? 'Flagged by ' : ''}
          {note?.flagged?.user?.fullName || note?.user?.fullName} -{' '}
          {note?.flagged?.user?.designations || note?.user?.designations} on{' '}
          {dateFormatter(note?.flagged?.date || note?.date, { showTime: true })}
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
        <div className="mt-1 flex flex-col gap-2">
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
    <div className="flex flex-col gap-1 rounded-md bg-gray-50 p-2">
      <div className="flex items-center justify-between gap-2 text-sm">
        <div className="text-text-primary font-medium">
          {comment?.user?.fullName} - {comment?.user?.designations}
        </div>
        <div className="text-text-secondary flex items-center gap-2">
          {dateFormatter(comment?.date, { showTime: true })}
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
      <p className="text-sm">{comment?.comment}</p>
    </div>
  );
}
