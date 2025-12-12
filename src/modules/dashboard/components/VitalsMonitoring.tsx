import { Link } from 'react-router';
import { PageLinks } from '@/constants';

interface VitalsAlert {
  id: string;
  residentName: string;
  vitalType: string;
  reading: string;
  normalRange: string;
  timeTaken: string;
  severity: 'CRITICAL' | 'WARNING' | 'NORMAL';
}

export default function VitalsMonitoring() {
  const alerts: VitalsAlert[] = [
    {
      id: '1',
      residentName: 'Patricia Williams',
      vitalType: 'Blood Pressure',
      reading: '168/95 mmHg',
      normalRange: '120/80',
      timeTaken: '20 mins ago',
      severity: 'CRITICAL',
    },
    {
      id: '2',
      residentName: 'George Martin',
      vitalType: 'Temperature',
      reading: '38.4°C',
      normalRange: '36.5-37.5°C',
      timeTaken: '45 mins ago',
      severity: 'WARNING',
    },
    {
      id: '3',
      residentName: 'Linda Harris',
      vitalType: 'Heart Rate',
      reading: '112 bpm',
      normalRange: '60-100 bpm',
      timeTaken: '1 hour ago',
      severity: 'WARNING',
    },
    {
      id: '4',
      residentName: 'Thomas White',
      vitalType: 'Blood Glucose',
      reading: '3.2 mmol/L',
      normalRange: '4.0-7.8 mmol/L',
      timeTaken: '2 hours ago',
      severity: 'CRITICAL',
    },
  ];

  const summary = {
    critical: 2,
    warning: 2,
    dueNow: 8,
    scheduled: 45,
  };

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg border border-gray-200 bg-white p-6 shadow">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Vitals Monitoring
        </h2>
        <Link
          to={PageLinks.NOTE.LIST}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          View All
        </Link>
      </div>

      <div className="mb-4 grid grid-cols-4 gap-2">
        <div className="rounded border-2 border-blue-600 bg-blue-50 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.critical}
          </div>
          <div className="text-xs text-gray-600">Critical</div>
        </div>
        <div className="rounded border border-blue-400 bg-white p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.warning}
          </div>
          <div className="text-xs text-gray-600">Warning</div>
        </div>
        <div className="rounded border-2 border-blue-600 bg-blue-50 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.dueNow}
          </div>
          <div className="text-xs text-gray-600">Due Now</div>
        </div>
        <div className="rounded border border-gray-200 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.scheduled}
          </div>
          <div className="text-xs text-gray-500">Scheduled</div>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto">
        {alerts.map((alert) => (
          <Link
            key={alert.id}
            to={PageLinks.NOTE.LIST}
            className={`block rounded-lg border p-3 transition-all hover:shadow-md ${
              alert.severity === 'CRITICAL'
                ? 'border-2 border-blue-600 bg-blue-50'
                : alert.severity === 'WARNING'
                  ? 'border-blue-400 bg-white'
                  : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">
                    {alert.residentName}
                  </span>
                  <span className="text-xs text-gray-500">
                    {alert.timeTaken}
                  </span>
                </div>
                <div className="mt-1 text-sm text-gray-700">
                  {alert.vitalType}
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-900">
                    {alert.reading}
                  </span>
                  <span className="text-xs text-gray-500">
                    Normal: {alert.normalRange}
                  </span>
                </div>
              </div>
              <div
                className={`rounded px-2 py-1 text-xs font-medium ${
                  alert.severity === 'CRITICAL'
                    ? 'border-2 border-blue-600 bg-white text-blue-700'
                    : alert.severity === 'WARNING'
                      ? 'border border-blue-500 bg-white text-blue-600'
                      : 'border border-gray-300 bg-white text-gray-600'
                }`}
              >
                {alert.severity}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {summary.critical > 0 && (
        <div className="mt-3 rounded border-2 border-blue-600 bg-blue-50 p-2 text-sm text-gray-700">
          ⚠️ {summary.critical} critical vitals require immediate clinical
          review
        </div>
      )}

      {summary.dueNow > 0 && (
        <div className="mt-2 rounded border-2 border-blue-600 bg-blue-50 p-2 text-sm text-gray-700">
          📊 {summary.dueNow} residents need vitals taken now
        </div>
      )}
    </div>
  );
}
