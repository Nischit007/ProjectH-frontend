import { useState } from 'react';
import { Skeleton } from 'antd';

import { Formik, Form, type FormikHelpers } from 'formik';
import * as yup from 'yup';
import { AppIcon, type INote, type INoteComment } from '@/interfaces';
import {
  getIconsHandler,
  dateFormatter,
  getResidentNameWithTitle,
  getNoteCategoryOptions,
  getUserWithDesignation,
} from '@/utils';
import {
  EntityCard,
  FavToggle,
  MoreOptionMenu,
  MyButton,
  MyInput,
  MyModal,
  MyTag,
} from '@/components';
import { useNoteApi } from '@/apiHooks';

interface NoteProps {
  note?: INote;
  renderContext?: 'resident' | 'notes';
  isLoading?: boolean;
  onSuccess: () => void;
  onVersionHistory?: (id: string) => void;
}

export default function NoteComponent({
  note,
  renderContext,
  isLoading,
  onSuccess,
  onVersionHistory,
}: NoteProps) {
  const [openFlagError, setOpenFlagError] = useState(false);
  const { flagErrorHandler, createCommentHandler, editHandler } = useNoteApi();
  const [editComment, setEditComment] = useState('');
  const [showCommentInput, setCommentInput] = useState(false);
  const MessageIcon = getIconsHandler(AppIcon.CHAT);
  const CategoryComponent = (
    <MyTag
      value={note?.category}
      viewMode
      size="small"
      options={getNoteCategoryOptions()}
    />
  );

  const onEditField = async (payload: Partial<INote>) => {
    await editHandler(payload, {
      onSuccess: async () => {
        onSuccess();
      },
    });
  };
  const editCommentDetails = (() => {
    return note?.note_comments?.find((e) => e?.id == editComment);
  })();

  const onCommentSubmit = async (
    values: { comment: string },
    helpers: FormikHelpers<any>
  ) => {
    helpers?.setSubmitting(true);
    await createCommentHandler(
      note?.id as string,
      {
        comment: values?.comment,
      },
      {
        onSuccess: async () => {
          helpers?.resetForm({});
          helpers?.setSubmitting(false);
          typeof onSuccess == 'function' && onSuccess();
        },
      }
    );
  };

  const onFlagErrorHandler = async (message: string) => {
    await flagErrorHandler(
      {
        id: note?.id,
        note: message,
      },
      {
        onSuccess: async () => {
          setOpenFlagError(false);
          onSuccess();
        },
      }
    );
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
    <div className="border-layout-border flex w-full flex-col gap-2 rounded-xl border border-dotted bg-white p-4 shadow-xs">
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
            {note?.error_flag && (
              <span
                className={`${note?.error_flag && 'line-through blur-[0.5px]'}`}
              >
                {note?.error_note}
              </span>
            )}
            <span> {note?.note}</span>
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
              isFav={note?.is_favourite}
              onChange={(state) => {
                onEditField({
                  id: note?.id,
                  is_favourite: state,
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
                hide: note?.error_flag,
                onClick: () => {
                  setOpenFlagError(true);
                },
              },
              {
                label: 'Version History',
                onClick: () => {
                  typeof onVersionHistory == 'function' &&
                    onVersionHistory(note?.id as string);
                },
              },
              {
                label: note?.is_archive ? 'Unarchive' : 'Archive',
                onClick: () => {
                  onEditField({
                    id: note?.id,
                    is_archive: !note?.is_archive,
                  });
                },
              },
            ]}
          />
        </div>
        <div className="text-text-secondary text-xs">
          {getUserWithDesignation(note?.user)} on{' '}
          {dateFormatter(note?.date, { showTime: true })}
        </div>
      </div>
      {openFlagError && (
        <FlagErrorModal
          onEdit={onFlagErrorHandler}
          onClose={() => setOpenFlagError(false)}
        />
      )}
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
}: {
  comment: INoteComment;
  onEdit: (id: string) => void;
}) {
  if (!comment?.comment) {
    return <></>;
  }
  return (
    <div className="flex flex-col rounded-md bg-gray-50 p-2 px-3">
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="text-text-primary font-medium">
          {getUserWithDesignation(comment?.user)}
        </div>
        <div className="text-text-secondary flex items-center gap-2 text-xs">
          {dateFormatter(comment?.created_at, { showTime: true })}
          {/* <MoreOptionMenu
            size="small"
            varient="text"
            menu={[
              // {
              //   label: 'Edit',
              //   onClick: () => {
              //     onEdit(comment?.id);
              //   },
              // },
              {
                label: 'Delete',
                onClick: () => {},
              },
            ]}
          /> */}
        </div>
      </div>
      <p className="text-sm">{comment?.comment}</p>
    </div>
  );
}

function FlagErrorModal({
  onEdit,
  onClose,
}: {
  onEdit: (message: string) => void;
  onClose: () => void;
}) {
  return (
    <MyModal
      centered
      mask
      onCancel={() => onClose()}
      title="Submit Corrected Note"
    >
      <Formik
        validationSchema={yup.object().shape({
          message: yup.string().required(' '),
        })}
        initialValues={{ message: '' }}
        onSubmit={(value) => onEdit(value?.message)}
      >
        <Form className="flex flex-col gap-2">
          <MyInput
            name="message"
            label="Correct Note (Please enter the accurate information)"
            inputType="text-area"
          />
          <MyButton
            size="middle"
            color="primary"
            htmlType="submit"
            name="Submit"
          />
        </Form>
      </Formik>
    </MyModal>
  );
}
