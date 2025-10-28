import React from 'react';
import { Form, Formik } from 'formik';
import { MyButton, MyInput } from '@/components';
import { useCarePlanApi } from '@/apiHooks';
import { useAppDispatch } from '@/hooks';
import { ResidentActions } from '@/store';
import { AppIcon, type CarePlan } from '@/interfaces';
import { dateFormatter, getUserWithDesignation } from '@/utils';

export default function CareplanCard({
  title,
  children,
  carePlan,
  comments,
  index,
}: {
  children: React.ReactElement;
  title: string;
  index: string;
  comments?: CarePlan<any>['comments'];
  carePlan: CarePlan<any>;
}) {
  const { editCommentHandler, details } = useCarePlanApi();
  const dispatch = useAppDispatch();
  const onCommentHandler = async (comment: string) => {
    await editCommentHandler(
      {
        form: carePlan?.forms?.id,
        comment,
        type: index,
      },
      {
        onSuccess: async (res) => {
          const formType = carePlan?.forms?.form_type;
          const tempState = { ...details[formType] };
          tempState.comments = [res?.data, ...(tempState?.comments || [])];
          dispatch(
            ResidentActions.setCarePlanDetails({
              type: formType,
              details: tempState,
            })
          );
        },
      }
    );
  };
  return (
    <div className="border-brand-blue bg-brand-blue/5 border">
      <div className="bg-brand-blue p-2 px-3">
        <h3 className="text-sm font-medium text-white">{title}</h3>
      </div>
      <div className="flex flex-col gap-2">
        <div className="p-2 px-3">{children}</div>
        <div className="border-brand-blue flex flex-col gap-4 border-t p-2">
          <CommentInput onSubmit={(comment) => onCommentHandler(comment)} />
          <div className="flex flex-col gap-2">
            {comments?.map((comment, key) => {
              return (
                <div
                  key={key}
                  className="flex flex-col rounded-sm bg-white p-2 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-medium capitalize">
                      {getUserWithDesignation(comment?.user)}
                    </span>
                    <span className="text-sm">
                      {dateFormatter(comment?.created_at, {
                        showTime: true,
                      })}
                    </span>
                  </div>
                  <span className="text-sm">{comment?.comment}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const CommentInput = ({
  onSubmit,
}: {
  onSubmit: (comment: string) => void;
}) => {
  return (
    <Formik
      enableReinitialize
      initialValues={{
        comment: '',
      }}
      onSubmit={(value, { setSubmitting, setFieldValue }) => {
        if (!value?.comment) return;
        onSubmit(value?.comment);
        setSubmitting(false);
        setFieldValue('comment', '');
      }}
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
              variant="dashed"
              iconType={AppIcon.CHAT}
            />
          </Form>
        );
      }}
    </Formik>
  );
};
