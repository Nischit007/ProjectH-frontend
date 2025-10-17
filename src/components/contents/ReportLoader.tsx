import { AsyncState } from '@/interfaces';

export default function ReportLoader({
  list,
  loadingState,
}: {
  loadingState: AsyncState;
  list: any[];
}) {
  if (loadingState == AsyncState.LOADING && !list?.length) {
    return (
      <div className="text-text-secondary text-center text-sm">Loading...</div>
    );
  }
  if (loadingState == AsyncState.ERROR) {
    return (
      <div className="text-text-secondary text-center text-sm">
        Something went wrong.
      </div>
    );
  }
  if (!list?.length) {
    return (
      <div className="text-text-secondary text-center text-sm">No data</div>
    );
  }

  return <></>;
}
