import { useEffect, useMemo } from 'react';

import { useAuditApi } from '@/apiHooks';
import { MyModal, ReportLoader } from '@/components';
import { SystemModule, type Audit, type StepController } from '@/interfaces';
import { dateFormatter } from '@/utils';
import { Timeline } from 'antd';

export default function AuditModal({
  type,
  id,
  onClose,
  stepController,
}: {
  type: SystemModule;
  id: string;
  stepController?: StepController;
  onClose: () => void;
}) {
  const { getListHander, list, listState } = useAuditApi();

  useEffect(() => {
    getListHander(type, id);
  }, [id, type]);
  const reverseList = useMemo(() => {
    const tempData = [...(list || [])];
    return tempData?.reverse();
  }, [list]);

  const Title = (() => {
    switch (type) {
      case SystemModule.CHART:
        return 'Chart';
      case SystemModule.FORM:
        return 'Form';
      case SystemModule.DOCUMENT:
        return 'Document';
      case SystemModule.NOTE:
        return 'Note';
      case SystemModule.INCIDENT:
        return 'Incident';
      case SystemModule.TASK:
        return 'Task';
      default:
        return '';
    }
  })();

  const RecordTitle = (type: Audit['revisionType']) => {
    switch (type) {
      case 'ADD':
        return 'Added a record';
      case 'MOD':
        return 'Modified a record';
      default:
        return 'Unknown action';
    }
  };

  return (
    <MyModal
      stepConroller={stepController}
      title={`${Title} Version History`}
      onCancel={() => onClose()}
    >
      <div className="flex flex-col gap-2">
        <ReportLoader list={list} loadingState={listState} />
        <Timeline
          mode="left"
          items={reverseList?.map((e, index) => {
            const currentVersion = index == 0;
            return {
              color: currentVersion ? 'blue' : 'gray',
              children: (
                <div className="flex flex-col">
                  {currentVersion && (
                    <span className="text-brand-blue font-medium">
                      Current Version
                    </span>
                  )}
                  <span className="text-base font-medium">
                    {RecordTitle(e?.revisionType)}{' '}
                  </span>
                  <span className="text-text-secondary text-sm">
                    {e?.entity?.user?.full_name} at{' '}
                    {dateFormatter(e?.revisionTimestamp, { showTime: true })}
                  </span>
                </div>
              ),
            };
          })}
        />
      </div>
    </MyModal>
  );
}
