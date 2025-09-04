import { useState } from 'react';
import { Skeleton } from 'antd';

import { Formik, Form, type FormikHelpers } from 'formik';

import {
  AppIcon,
  Colors,
  NoteCategory,
  UserRole,
  type ApiCallbackFunction,
  type INote,
  type INoteComment,
} from '@/interfaces';
import {
  getIconsHandler,
  NoteCategoryLabels,
  dateFormatter,
  UserRoleLabels,
  getResidentNameWithTitle,
} from '@/utils';
import {
  EntityCard,
  FavToggle,
  MoreOptionMenu,
  MyButton,
  MyInput,
  MyTag,
} from '@/components';

interface NoteProps {
  note?: INote;
  renderContext?: 'resident' | 'notes';
  isLoading?: boolean;
  onComment?: (
    payload: { note_id: string; comment: string; comment_id: string },
    cb: ApiCallbackFunction
  ) => Promise<void>;
  onEdit?: (
    note_id: string,
    payload: any,
    cb?: ApiCallbackFunction
  ) => Promise<void>;
}

export default function NoteComponent({
  note,
  renderContext,
  isLoading,
  onComment,
  onEdit,
}: NoteProps) {
  const [editComment, setEditComment] = useState('');
  const [showCommentInput, setCommentInput] = useState(false);
  const MessageIcon = getIconsHandler(AppIcon.CHAT);
  const CategoryComponent = (
    <MyTag
      value={note?.category}
      viewMode
      size="small"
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

  const editCommentDetails = (() => {
    return note?.note_comments?.find((e) => e?.id == editComment);
  })();

  const onCommentSubmit = async (
    values: { comment: string },
    helpers: FormikHelpers<any>
  ) => {
    helpers?.setSubmitting(true);
    typeof onComment == 'function' &&
      (await onComment(
        {
          note_id: note?.id as string,
          comment: values?.comment,
          comment_id: editComment,
        },
        {
          onSuccess: async () => {
            helpers?.resetForm({});
            setEditComment('');
          },
        }
      ));
    helpers?.setSubmitting(false);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Skeleton.Avatar active />
          <Skeleton.Input size="small" />
        </div>
        <Skeleton paragraph={{ rows: 2 }} />
      </div>
    );
  }
  return (
    <div className="flex w-full flex-col gap-2 rounded-xl bg-white p-4 shadow-xs">
      {renderContext == 'notes' && (
        <div className="flex items-center justify-between">
          <EntityCard
            subTitle="Resident"
            fullName={getResidentNameWithTitle(note?.resident)}
            profile={note?.resident?.photo}
          />
          {CategoryComponent}
        </div>
      )}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          {renderContext == 'resident' && CategoryComponent}
        </div>
        <div>
          <p className={`text-text-primary text-base`}>
            {note?.note && (
              <span
                className={`${note?.flagged && 'line-through blur-[0.7px]'}`}
              >
                {note?.note}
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
            <FavToggle
              isFav={note?.is_favouriate}
              onChange={async (state) => {
                typeof onEdit == 'function' &&
                  onEdit(note?.id as string, {
                    is_favouriate: state,
                  });
              }}
            />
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
        <div className="text-text-secondary text-xs">
          {note?.flagged ? 'Flagged by ' : ''}
          {note?.flagged?.user?.username || note?.user?.username} -{' '}
          {UserRoleLabels[note?.flagged?.user?.designations as UserRole] ||
            UserRoleLabels[note?.user?.designations as UserRole]}{' '}
          on{' '}
          {dateFormatter(note?.flagged?.date || note?.date, { showTime: true })}
        </div>
      </div>
      {(showCommentInput || editComment) && (
        <Formik
          enableReinitialize
          initialValues={{
            comment: editCommentDetails ? editCommentDetails?.comment : '',
          }}
          onSubmit={onCommentSubmit}
        >
          {({ isSubmitting }) => {
            return (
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
                  loading={isSubmitting}
                  htmlType="submit"
                  variant="outlined"
                  iconType={AppIcon.CHAT}
                />
              </Form>
            );
          }}
        </Formik>
      )}
      {!!note?.note_comments?.length && (
        <div className="flex flex-col gap-1">
          {note?.note_comments?.map((comment, key) => {
            return (
              <CommentCard
                onEdit={(id) => setEditComment(id)}
                comment={comment}
                key={key}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

function CommentCard({
  comment,
  onEdit,
}: {
  comment: INoteComment;
  onEdit: (id: string) => void;
}) {
  return (
    <div className="flex flex-col rounded-md bg-gray-50 p-1 px-3">
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="text-text-primary font-medium">
          {comment?.user?.username} -{' '}
          {UserRoleLabels[comment?.user?.designations as UserRole]}
        </div>
        <div className="text-text-secondary flex items-center gap-2 text-xs">
          {dateFormatter(comment?.created_at, { showTime: true })}
          <MoreOptionMenu
            size="small"
            varient="text"
            menu={[
              {
                label: 'Edit',
                onClick: () => {
                  onEdit(comment?.id);
                },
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
