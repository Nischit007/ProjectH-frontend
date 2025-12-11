import { useState } from 'react';

interface WoundTracking {
  id: number;
  resident_name: string;
  wound_type: string;
  stage: string;
  location: string;
  days_since_assessment: number;
  requires_photo: boolean;
}

export default function WoundManagement() {
  const [wounds] = useState<WoundTracking[]>([
    {
      id: 1,
      resident_name: 'John Smith',
      wound_type: 'Pressure Injury',
      stage: 'Stage 2',
      location: 'Sacrum',
      days_since_assessment: 2,
      requires_photo: true,
    },
    {
      id: 2,
      resident_name: 'Mary Johnson',
      wound_type: 'Surgical',
      stage: 'Healing',
      location: 'Left Hip',
      days_since_assessment: 5,
      requires_photo: false,
    },
    {
      id: 3,
      resident_name: 'Robert Davis',
      wound_type: 'Skin Tear',
      stage: 'Category 2',
      location: 'Right Arm',
      days_since_assessment: 7,
      requires_photo: true,
    },
  ]);

  const [stats] = useState({
    total_active: 8,
    pressure_injuries: 3,
    overdue_assessments: 2,
    healing_on_track: 5,
  });

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold">Wound Management</h2>

      <div className="mb-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg border p-3 text-center">
          <div className="text-2xl font-bold">{stats.total_active}</div>
          <div className="text-xs">Active Wounds</div>
        </div>
        <div className="rounded-lg border-2 border-blue-600 bg-blue-50 p-3 text-center">
          <div className="text-2xl font-bold">{stats.overdue_assessments}</div>
          <div className="text-xs">Overdue Assessments</div>
        </div>
      </div>

      <div className="max-h-[280px] space-y-2 overflow-y-auto">
        {wounds.map((wound) => (
          <div
            key={wound.id}
            className={`rounded-lg border p-3 ${wound.requires_photo ? 'border-blue-600 bg-blue-50' : ''}`}
          >
            <div className="mb-1 flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm font-semibold">
                  {wound.resident_name}
                </div>
                <div className="text-xs text-gray-600">
                  {wound.wound_type} - {wound.stage}
                </div>
                <div className="text-xs text-gray-600">{wound.location}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold">
                  {wound.days_since_assessment}d
                </div>
                {wound.requires_photo && (
                  <div className="mt-1 text-xs text-blue-600">📷 Photo Due</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border p-3">
        <div className="flex items-center justify-between">
          <span className="text-sm">Healing On Track</span>
          <span className="text-xl font-bold">
            {stats.healing_on_track}/{stats.total_active}
          </span>
        </div>
      </div>
    </div>
  );
}
