import { useState } from 'react';
import { Link } from 'react-router';
import { PageLinks } from '@/constants';

interface Alert {
  id: number;
  type: 'MEDICATION' | 'WOUND' | 'FALL_RISK' | 'VITALS' | 'INCIDENT';
  resident_name: string;
  resident_id: number;
  message: string;
  priority: 'URGENT' | 'HIGH' | 'NORMAL';
  time: string;
}

export default function CriticalAlerts() {
  const [alerts] = useState<Alert[]>([
    {
      id: 1,
      type: 'MEDICATION',
      resident_name: 'John Smith',
      resident_id: 1,
      message: 'Medication overdue 2 hours',
      priority: 'URGENT',
      time: '2 hours ago',
    },
    {
      id: 2,
      type: 'FALL_RISK',
      resident_name: 'Mary Johnson',
      resident_id: 2,
      message: 'Fall risk score increased',
      priority: 'HIGH',
      time: '4 hours ago',
    },
    {
      id: 3,
      type: 'WOUND',
      resident_name: 'Robert Davis',
      resident_id: 3,
      message: 'Wound assessment required',
      priority: 'HIGH',
      time: '5 hours ago',
    },
    {
      id: 4,
      type: 'VITALS',
      resident_name: 'Patricia Williams',
      resident_id: 4,
      message: 'BP reading abnormal',
      priority: 'URGENT',
      time: '1 hour ago',
    },
  ]);

  const priorityColors = {
    URGENT: 'border-2 border-blue-600 bg-blue-50 font-bold',
    HIGH: 'border-2 border-blue-500 bg-blue-50',
    NORMAL: 'border border-gray-300',
  };

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg bg-white p-6 shadow">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Critical Alerts</h2>
        <div className="flex h-6 w-6 animate-pulse items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
          {alerts.filter((a) => a.priority === 'URGENT').length}
        </div>
      </div>
      <div className="space-y-2">
        {alerts.map((alert) => (
          <Link
            key={alert.id}
            to={PageLinks.RESIDENT.DETAILS(alert.resident_id.toString())}
            className={`block rounded-lg border-l-4 p-3 transition-shadow hover:shadow-md ${priorityColors[alert.priority]}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm font-semibold">
                  {alert.resident_name}
                </div>
                <div className="mt-1 text-xs">{alert.message}</div>
              </div>
              <div className="text-xs opacity-60">{alert.time}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
