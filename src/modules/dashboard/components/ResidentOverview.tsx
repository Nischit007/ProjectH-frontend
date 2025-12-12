import { useState } from 'react';
import { Link } from 'react-router';
import { PageLinks } from '@/constants';

interface ResidentStats {
  total: number;
  active: number;
  hospital: number;
  social_leave: number;
  high_risk: number;
  medication_due: number;
  assessments_overdue: number;
  bed_capacity: number;
  occupancy_rate: number;
}

export default function ResidentOverview() {
  const [stats] = useState<ResidentStats>({
    total: 120,
    active: 108,
    hospital: 8,
    social_leave: 4,
    high_risk: 12,
    medication_due: 5,
    assessments_overdue: 3,
    bed_capacity: 130,
    occupancy_rate: 92.3,
  });

  const statCards = [
    {
      label: 'Total Residents',
      value: stats.total,
      link: PageLinks.RESIDENT.LIST,
    },
    { label: 'Active', value: stats.active, link: PageLinks.RESIDENT.LIST },
    {
      label: 'In Hospital',
      value: stats.hospital,
      alert: true,
      link: PageLinks.RESIDENT.LIST,
    },
    {
      label: 'Social Leave',
      value: stats.social_leave,
      link: PageLinks.RESIDENT.LIST,
    },
    {
      label: 'High Risk',
      value: stats.high_risk,
      alert: stats.high_risk > 10,
      link: PageLinks.RESIDENT.LIST,
    },
    {
      label: 'Medication Due',
      value: stats.medication_due,
      alert: stats.medication_due > 0,
      link: PageLinks.RESIDENT.LIST,
    },
    {
      label: 'Assessments Overdue',
      value: stats.assessments_overdue,
      alert: stats.assessments_overdue > 0,
      link: PageLinks.RESIDENT.LIST,
    },
  ];

  return (
    <div className="flex flex-col rounded-lg bg-white p-6 shadow">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Resident Overview
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-sm">Occupancy:</span>
          <span className="text-xl font-bold">{stats.occupancy_rate}%</span>
          <span className="text-xs">
            ({stats.total}/{stats.bed_capacity} beds)
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
        {statCards.map((stat, idx) => (
          <Link
            key={idx}
            to={stat.link}
            className="relative rounded-lg border border-gray-300 bg-white p-4 transition-all hover:border-gray-400 hover:shadow-md"
          >
            {stat.alert && (
              <div className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-blue-600 bg-white text-xs font-bold text-blue-600">
                !
              </div>
            )}
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="mt-1 text-xs text-gray-600">{stat.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
