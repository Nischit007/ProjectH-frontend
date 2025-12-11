import { useState } from 'react';
import { Link } from 'react-router';

interface Incident {
  id: string;
  type: string;
  resident_name: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'OPEN' | 'UNDER_REVIEW' | 'CLOSED';
  reported_at: string;
}

export default function IncidentSummary() {
  const [incidents] = useState<Incident[]>([
    {
      id: 'INC-001',
      type: 'Fall',
      resident_name: 'John Smith',
      severity: 'CRITICAL',
      status: 'OPEN',
      reported_at: '2h ago',
    },
    {
      id: 'INC-002',
      type: 'Medication Error',
      resident_name: 'Mary Johnson',
      severity: 'HIGH',
      status: 'UNDER_REVIEW',
      reported_at: '4h ago',
    },
    {
      id: 'INC-003',
      type: 'Behavioral',
      resident_name: 'Robert Brown',
      severity: 'MEDIUM',
      status: 'OPEN',
      reported_at: '6h ago',
    },
  ]);

  const [stats] = useState({
    total_today: 5,
    open: 3,
    under_review: 1,
    closed: 1,
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'border-2 border-blue-600 bg-blue-50 font-bold';
      case 'HIGH':
        return 'border-2 border-blue-500 bg-blue-50';
      case 'MEDIUM':
        return 'border border-blue-400';
      default:
        return 'border';
    }
  };

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Incident Summary (Today)
      </h2>

      <div className="mb-4 grid grid-cols-4 gap-2">
        <div className="rounded-lg border p-3 text-center">
          <div className="text-xl font-bold">{stats.total_today}</div>
          <div className="text-xs">Total</div>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="text-xl font-bold">{stats.open}</div>
          <div className="text-xs">Open</div>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="text-xl font-bold">{stats.under_review}</div>
          <div className="text-xs">Under Review</div>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="text-xl font-bold">{stats.closed}</div>
          <div className="text-xs">Closed</div>
        </div>
      </div>

      <div className="space-y-2">
        {incidents.map((incident) => (
          <Link
            key={incident.id}
            to={`/incidents/${incident.id}`}
            className="block rounded-lg border border-gray-200 p-3 transition-all hover:border-gray-300 hover:shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm font-semibold text-gray-900">
                  {incident.type}
                </div>
                <div className="mt-1 text-xs text-gray-600">
                  {incident.resident_name}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span
                  className={`rounded-full border px-2 py-1 text-xs ${getSeverityColor(incident.severity)}`}
                >
                  {incident.severity}
                </span>
                <span className="text-xs text-gray-500">
                  {incident.reported_at}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {stats.open > 0 && (
        <div className="mt-4 rounded-lg border-2 border-blue-600 bg-blue-50 p-3">
          <div className="text-sm font-semibold">
            ⚠️ {stats.open} Open Incidents
          </div>
          <div className="mt-1 text-xs">
            Require immediate review and documentation
          </div>
        </div>
      )}
    </div>
  );
}
