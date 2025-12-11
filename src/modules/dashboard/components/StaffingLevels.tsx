import { useState } from 'react';

interface ShiftStaffing {
  shift: string;
  rn_current: number;
  rn_required: number;
  care_staff_current: number;
  care_staff_required: number;
  status: 'OK' | 'UNDERSTAFFED' | 'CRITICAL';
}

export default function StaffingLevels() {
  const [currentShift] = useState<ShiftStaffing>({
    shift: 'Day Shift (7am-3pm)',
    rn_current: 4,
    rn_required: 4,
    care_staff_current: 11,
    care_staff_required: 12,
    status: 'UNDERSTAFFED',
  });

  const [upcomingIssues] = useState({
    evening_understaffed: true,
    night_ok: true,
    sick_calls: 2,
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK':
        return 'border border-blue-400 bg-blue-50';
      case 'UNDERSTAFFED':
        return 'border-2 border-blue-600 bg-blue-50';
      case 'CRITICAL':
        return 'border-2 border-blue-600 bg-blue-50 font-bold';
      default:
        return 'border';
    }
  };

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Staffing Levels
      </h2>

      <div className="mb-4">
        <div className="mb-2 text-sm font-medium text-gray-700">
          {currentShift.shift}
        </div>
        <div
          className={`rounded-lg border-2 p-4 ${getStatusColor(currentShift.status)}`}
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="mb-2 text-xs font-semibold">
                Registered Nurses
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">
                  {currentShift.rn_current}
                </span>
                <span className="text-sm text-gray-600">
                  / {currentShift.rn_required} required
                </span>
              </div>
              {currentShift.rn_current >= currentShift.rn_required && (
                <span className="mt-1 inline-block text-xs">✓ Adequate</span>
              )}
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold">Care Staff</div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">
                  {currentShift.care_staff_current}
                </span>
                <span className="text-sm">
                  / {currentShift.care_staff_required} required
                </span>
              </div>
              {currentShift.care_staff_current <
                currentShift.care_staff_required && (
                <span className="mt-1 inline-block text-xs">
                  ⚠️ -
                  {currentShift.care_staff_required -
                    currentShift.care_staff_current}{' '}
                  short
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="rounded-lg border p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Evening Shift (3pm-11pm)</span>
            {upcomingIssues.evening_understaffed ? (
              <span className="rounded border-2 border-blue-600 bg-blue-50 px-2 py-1 text-xs font-semibold">
                Understaffed
              </span>
            ) : (
              <span className="rounded border border-blue-400 bg-blue-50 px-2 py-1 text-xs">
                OK
              </span>
            )}
          </div>
        </div>
        <div className="rounded-lg border p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Night Shift (11pm-7am)</span>
            {upcomingIssues.night_ok ? (
              <span className="rounded border border-blue-400 bg-blue-50 px-2 py-1 text-xs">
                OK
              </span>
            ) : (
              <span className="rounded border-2 border-blue-600 bg-blue-50 px-2 py-1 text-xs font-bold">
                Critical
              </span>
            )}
          </div>
        </div>
      </div>

      {upcomingIssues.sick_calls > 0 && (
        <div className="mt-4 rounded-lg border-2 border-blue-600 bg-blue-50 p-3">
          <div className="text-sm font-semibold">
            🤒 {upcomingIssues.sick_calls} Sick Calls Today
          </div>
          <div className="mt-1 text-xs">
            Coverage needed for upcoming shifts
          </div>
        </div>
      )}
    </div>
  );
}
