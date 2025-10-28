import type { UploadProps } from 'antd';
import { memo, useEffect, useMemo, useState } from 'react';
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
  const fieldValue = useMemo(() => {
    return field?.value;
  }, [field?.value]);

  const Props: UploadProps = {
    name: field?.name,
    multiple: isMultiple,
    beforeUpload: () => false, // block automatic request
    onChange: handleChange,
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

  if (isViewMode && (!field?.value || !field?.value?.length)) {
    return <div className="rounded-sm bg-gray-100 p-2 px-3 text-sm">N/A</div>;
  }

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
      <CustomItemRender
        fieldValue={fieldValue}
        isViewMode={isViewMode}
        renderImage={!!props?.renderImage}
        setValue={helpers?.setValue}
      />
    </>
  ) : (
    <CustomItemRender
      fieldValue={fieldValue}
      isViewMode={isViewMode}
      renderImage={!!props?.renderImage}
      setValue={helpers?.setValue}
    />
  );
}

const CustomItemRender = memo(
  ({
    fieldValue,
    isViewMode,
    setValue,
    renderImage,
  }: {
    fieldValue: string | string[];
    isViewMode: boolean;
    renderImage: boolean;
    setValue: (payload: string | string[]) => void;
  }) => {
    if (Array.isArray(fieldValue)) {
      return (
        <div className="mt-2 flex flex-col gap-1">
          {fieldValue?.map((e: string, key) => {
            return (
              <FileRender
                isViewMode={isViewMode}
                key={key}
                file={e}
                onRemove={() => {
                  if (!Array.isArray(fieldValue)) return;
                  const tempValue = fieldValue?.filter(
                    (_, index) => index == key
                  );
                  setValue(tempValue);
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
        renderImage={renderImage}
        file={fieldValue}
        onRemove={() => setValue('')}
      />
    );
  }
);

const FileRender = memo(
  ({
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
    const DownloadIcon = getIconsHandler(AppIcon.DOWNLOAD);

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
    const onDownload = async () => {
      const rawFile = await getFileData(file);
      if (!rawFile) return;
      const link = document.createElement('a');
      link.href = rawFile;
      link.download = file;
      link.click();
    };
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
    if (!file) {
      return <></>;
    }
    return (
      <div className="border-layout-border flex items-center justify-between gap-5 rounded-md border p-2">
        <div>
          <DocumentCard fileName={file} title={file} />
        </div>
        <div className="flex items-center gap-2">
          <div className="cursor-pointer text-lg">
            <DownloadIcon onClick={onDownload} />
          </div>
          {!isViewMode && (
            <div className="cursor-pointer text-lg text-red-500">
              <DeleteIcon onClick={() => onRemove()} />
            </div>
          )}
        </div>
      </div>
    );
  }
);
