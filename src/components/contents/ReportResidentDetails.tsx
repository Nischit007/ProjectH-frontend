import { EntityImage } from '@/components';
import type { IResident } from '@/interfaces';
import { calculateAge, dateFormatter, getResidentNameWithTitle } from '@/utils';

export default function ResidentDetails({
  resident,
}: {
  resident: Partial<IResident>;
}) {
  const age = calculateAge(resident?.birth_date);
  const Details = [
    {
      label: 'Birth date',
      value: resident?.birth_date
        ? `${dateFormatter(resident?.birth_date)} ${resident?.birth_date ? `(${age?.years || 0} yrs ${age?.days || 0} days)` : ''} `
        : 'N/A',
    },
    {
      label: 'Sex',
      value: resident?.gender,
    },
    {
      label: 'Floor',
      value: resident?.floor?.name,
    },
    {
      label: 'Room',
      value: resident?.room,
    },
  ];
  return (
    <div className="border-layout-border grid grid-cols-3 gap-4 rounded-md border bg-white p-3">
      <div className="border-layout-border col-span-1 flex items-center gap-2 border-r">
        <EntityImage
          fullName={resident?.first_name}
          profile={resident?.photo}
          size="medium"
        />
        <span className="text-base font-medium">
          {getResidentNameWithTitle(resident)}
        </span>
      </div>

      <div className="col-span-2 grid w-full grid-cols-2">
        {Details?.map((e, key) => (
          <div className="flex items-center gap-2 text-sm" key={key}>
            <div>{e?.label}:</div>
            <div>{e?.value || 'N/A'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
