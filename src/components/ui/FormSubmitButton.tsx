import MyButton from './MyButton';

interface FormSubmitButtonProps {
  submitButton?: {
    label?: string;
    hide?: boolean;
    loading?: boolean;
  };
  discardButton?: {
    label?: string;
    hide?: boolean;
    onClick?: () => void;
  };
}

export default function FormSubmitButton({
  discardButton,
  submitButton,
}: FormSubmitButtonProps) {
  return (
    <div className="border-layout-border flex items-center justify-end gap-2 border-t pt-4">
      {!discardButton?.hide && typeof discardButton?.onClick === 'function' && (
        <MyButton
          onClick={() =>
            typeof discardButton?.onClick === 'function' &&
            discardButton.onClick()
          }
          name={discardButton?.label || 'Discard'}
          variant="outlined"
        />
      )}
      {!submitButton?.hide && (
        <MyButton
          loading={submitButton?.loading}
          htmlType="submit"
          name={submitButton?.label || 'Submit'}
          color="primary"
        />
      )}
    </div>
  );
}
