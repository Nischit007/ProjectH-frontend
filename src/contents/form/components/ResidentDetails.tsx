import type { IResident } from '@/interfaces';
import { calculateAge, dateFormatter, getResidentNameWithTitle } from '@/utils';

import { EntityImage } from '../../../components/ui';

export default function ResidentProfle({
  resident,
}: {
  resident: Partial<IResident>;
}) {
  return (
    <div className="flex items-start gap-4 rounded-md bg-white p-3">
      <EntityImage
        fullName={resident?.full_name || resident?.first_name}
        profile={resident?.photo}
        size="large"
      />
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-base font-medium">
            {getResidentNameWithTitle(resident)}
          </span>
        </div>
        <div className="text-text-secondary flex flex-col text-sm">
          <span>
            Birth date:{' '}
            {resident?.birth_date ? (
              <span className="text-text-primary">
                {dateFormatter(resident?.birth_date)} (
                {calculateAge(resident?.birth_date)?.years || 0}yrs{' '}
                {calculateAge(resident?.birth_date)?.days || 0})
              </span>
            ) : (
              <></>
            )}
          </span>
          <div className="flex items-center gap-10">
            <span>
              Room: <span className="text-text-primary">{resident?.room}</span>
            </span>
            <span>
              Level: <span className="text-text-primary">{resident?.room}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
