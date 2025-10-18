// import { useField } from 'formik';
import type { UploadProps } from 'antd';
import { Upload } from 'antd';
import { getIconsHandler } from '@/utils';
import { AppIcon } from '@/interfaces';

import type { IInput } from '../interface';

const { Dragger } = Upload;

export default function FileUpload({ ...props }: IInput) {
  const UploadFileIcon = getIconsHandler(AppIcon.UPLOAD_FILE);
  // const [field, meta, helpers] = useField(props);

  //   TODO: update file logic
  const Props: UploadProps = {
    name: 'file',
    multiple: true,
    action: 'https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload',
    onChange(info) {
      const { status } = info.file;
      if (status !== 'uploading') {
        console.log(info.file, info.fileList, props);
      }
    },
    onDrop(e) {
      console.log('Dropped files', e.dataTransfer.files);
    },
  };

  return (
    <Dragger {...Props}>
      <div className="flex flex-col gap-2">
        <div className="text-brand-blue flex justify-center text-4xl">
          <UploadFileIcon />
        </div>
        <div>
          <p className="font-medium">
            Click or drag file to this area to upload
          </p>
          <p className="text-text-secondary text-xs">
            JPEG, PNG, PDF format, up to 10MB
          </p>
        </div>
      </div>
    </Dragger>
  );
}
