import { useState } from 'react';

interface MedicationStats {
  scheduled: number;
  administered: number;
  missed: number;
  refused: number;
  late: number;
  compliance_rate: number;
}

export default function MedicationCompliance() {
  const [stats] = useState<MedicationStats>({
    scheduled: 450,
    administered: 432,
    missed: 12,
    refused: 4,
    late: 2,
    compliance_rate: 96,
  });

  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Medication Compliance (Today)
      </h2>

      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium">Compliance Rate</span>
          <span className="text-2xl font-bold">{stats.compliance_rate}%</span>
        </div>
        <div className="h-4 w-full overflow-hidden rounded border">
          <div
            className="h-4 bg-blue-600 transition-all"
            style={{ width: `${stats.compliance_rate}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border p-4">
          <div className="text-2xl font-bold">{stats.administered}</div>
          <div className="text-xs">Administered</div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-2xl font-bold">{stats.scheduled}</div>
          <div className="text-xs">Total Scheduled</div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-2xl font-bold">{stats.missed}</div>
          <div className="text-xs">Missed</div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-2xl font-bold">{stats.refused}</div>
          <div className="text-xs">Refused</div>
        </div>
      </div>

      {(stats.missed > 0 || stats.late > 0) && (
        <div className="mt-4 rounded-lg border-2 border-blue-600 bg-blue-50 p-3">
          <div className="text-sm font-semibold">⚠️ Action Required</div>
          <div className="mt-1 text-xs">
            {stats.missed} missed & {stats.late} late medications need follow-up
          </div>
        </div>
      )}
    </div>
  );
}
