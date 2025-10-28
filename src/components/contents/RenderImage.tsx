import { useFile } from '@/hooks';
import { useEffect, useState } from 'react';

export default function RenderImage({
  file,
  className,
}: {
  file: string;
  className: string;
}) {
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);
  const [rawFile, setRawFile] = useState<string | undefined>();
  const { getFileData } = useFile();
  useEffect(() => {
    (async () => {
      if (!file) {
        setLoading(false);
        return;
      }
      setLoading(true);
      const fileRes = await getFileData(file);
      if (!fileRes) {
        setError(true);
      }
      setRawFile(fileRes);
      setLoading(false);
    })();
  }, [file]);

  if (isLoading || isError) {
    return <div className={className}></div>;
  }

  return (
    <img
      alt={file}
      onError={() => setError(true)}
      src={rawFile}
      className={className}
    />
  );
}
