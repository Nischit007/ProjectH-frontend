import type { UploadProps } from 'antd';
import { useEffect, useState } from 'react';
import { useField } from 'formik';
import { Upload } from 'antd';

import { getIconsHandler } from '@/utils';
import { AppIcon } from '@/interfaces';
import { ApiClient } from '@/services';
import { ApiEndPoints } from '@/constants';
import { DocumentCard } from '@/components';
import { useAuthorization, useFile } from '@/hooks';

import type { UploadChangeParam } from 'antd/es/upload';

import type { IInput } from '../interface';

const { Dragger } = Upload;

export default function FileUpload({ ...props }: IInput) {
  const UploadFileIcon = getIconsHandler(AppIcon.UPLOAD_FILE);
  const [field, meta, helpers] = useField(props);
  const { setAppLoading } = useAuthorization();
  const { postFormApi } = ApiClient();
  const isMultiple = Array.isArray(field?.value);
  const isViewMode = !!props?.isViewMode;
  const handleChange = async (info: UploadChangeParam) => {
    try {
      if (info?.file.status == 'removed') return;
      const file: any = info.file;
      console.log(info);
      if (!file) return;

      const formData = new FormData();
      formData.append('file', file);
      setAppLoading(true);
      const res = await postFormApi(ApiEndPoints.file.post_upload, formData);
      const uploadedFilePath = res?.data;
      helpers.setValue(
        isMultiple
          ? [...(field?.value || []), uploadedFilePath]
          : uploadedFilePath
      );
    } catch (error) {
      console.error(error);
    } finally {
      setAppLoading(false);
    }
  };

  const CustomItemRender = () => {
    if (Array.isArray(field?.value)) {
      return (
        <div className="mt-2 flex flex-col gap-1">
          {field?.value?.map((e: string, key) => {
            return (
              <FileRender
                isViewMode={isViewMode}
                key={key}
                file={e}
                onRemove={() => {
                  if (!Array.isArray(field?.value)) return;
                  const tempValue = field?.value?.filter(
                    (_, index) => index == key
                  );
                  helpers.setValue(tempValue);
                }}
              />
            );
          })}
        </div>
      );
    }
    return (
      <FileRender
        isViewMode={isViewMode}
        renderImage={props?.renderImage}
        file={field?.value}
        onRemove={() => helpers.setValue('')}
      />
    );
  };

  const Props: UploadProps = {
    name: field?.name,
    multiple: isMultiple,
    beforeUpload: () => false, // block automatic request
    onChange: handleChange,
    onRemove: (file) => {
      console.log(file, 'removed');
    },
    itemRender: () => {
      return false;
    },
    accept: props?.renderImage ? `.jpeg,.png,.jpg` : '',
    fileList: field?.value
      ? isMultiple
        ? field?.value
        : [field?.value]
      : undefined,
  };

  return isMultiple || !field?.value ? (
    <>
      {!isViewMode && (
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
      )}
      <CustomItemRender />
    </>
  ) : (
    <CustomItemRender />
  );
}

const FileRender = ({
  file,
  onRemove,
  renderImage,
  isViewMode,
}: {
  file: string;
  onRemove: () => void;
  renderImage?: boolean;
  isViewMode: boolean;
}) => {
  const DeleteIcon = getIconsHandler(AppIcon.DELETE);
  const [imageFile, setImageFile] = useState<string | undefined>('');
  const [isFileLoading, setFileLoading] = useState(false);
  const { getFileData } = useFile();

  useEffect(() => {
    if (!renderImage || !file) return;
    (async () => {
      setFileLoading(true);
      const rawFile = await getFileData(file);
      setImageFile(rawFile);
      setFileLoading(false);
    })();
  }, [renderImage, file]);
  if (renderImage && imageFile) {
    return (
      <div className="border-layout-border relative rounded-md border border-dashed">
        {!isViewMode && (
          <div className="absolute top-2 right-2">
            <div className="cursor-pointer rounded-md bg-gray-100 p-2 text-lg text-red-500">
              <DeleteIcon onClick={() => onRemove()} />
            </div>
          </div>
        )}
        <img
          className="h-full max-h-[200px] w-full object-contain"
          src={imageFile}
          alt={file}
        />
      </div>
    );
  }
  if (isFileLoading) {
    return (
      <div className="bg-layout-background min-h-[200px] rounded-md"></div>
    );
  }
  return (
    <div className="border-layout-border flex items-center justify-between rounded-md border p-2">
      <div>
        <DocumentCard fileName={file} title={file} />
      </div>
      {!isViewMode && (
        <div className="cursor-pointer text-lg text-red-500">
          <DeleteIcon onClick={() => onRemove()} />
        </div>
      )}
    </div>
  );
};
