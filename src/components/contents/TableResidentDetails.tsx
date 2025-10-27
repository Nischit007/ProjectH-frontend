import type { IResident } from '@/interfaces';
import React from 'react';
import { EntityCard } from '../ui';
import { getResidentNameWithTitle } from '@/utils';

export default function TableResidentDetails({
  resident,
}: {
  resident: Partial<IResident>;
}) {
  return (
    <EntityCard
      description={`Floor: ${resident?.floor?.name || 'N/A'}  Room: ${resident?.room || 'N/A'}`}
      fullName={getResidentNameWithTitle(resident)}
      profile={resident?.photo}
    />
  );
}
