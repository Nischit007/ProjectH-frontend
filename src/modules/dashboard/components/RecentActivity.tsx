import { useState } from 'react';
import { Link } from 'react-router';
import { PageLinks } from '@/constants';

interface Activity {
  id: string;
  type: string;
  action: string;
  resident_name: string;
  staff_name: string;
  timestamp: string;
  icon: string;
}

export default function RecentActivity() {
  const [activities] = useState<Activity[]>([
    {
      id: '1',
      type: 'MEDICATION',
      action: 'Administered Metformin 500mg',
      resident_name: 'John Smith',
      staff_name: 'Sarah Wilson, RN',
      timestamp: '5 min ago',
      icon: '💊',
    },
    {
      id: '2',
      type: 'ASSESSMENT',
      action: 'Completed Fall Risk Assessment',
      resident_name: 'Mary Johnson',
      staff_name: 'Dr. David Lee',
      timestamp: '12 min ago',
      icon: '📋',
    },
    {
      id: '3',
      type: 'INCIDENT',
      action: 'Reported Fall Incident',
      resident_name: 'Robert Brown',
      staff_name: 'Lisa Chen, RN',
      timestamp: '28 min ago',
      icon: '⚠️',
    },
    {
      id: '4',
      type: 'CARE_PLAN',
      action: 'Updated Care Plan',
      resident_name: 'Patricia Davis',
      staff_name: 'Dr. Michael Torres',
      timestamp: '45 min ago',
      icon: '📝',
    },
    {
      id: '5',
      type: 'VITALS',
      action: 'Recorded BP: 142/88 mmHg',
      resident_name: 'James Wilson',
      staff_name: 'Karen Martinez, LPN',
      timestamp: '1h ago',
      icon: '❤️',
    },
    {
      id: '6',
      type: 'WOUND',
      action: 'Updated Wound Assessment (Stage 2)',
      resident_name: 'Elizabeth Taylor',
      staff_name: 'Sarah Wilson, RN',
      timestamp: '1h ago',
      icon: '🩹',
    },
  ]);

  const getTypeColor = (type: string) => {
    return 'font-semibold';
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Recent Activity
      </h2>

      <div className="max-h-[400px] space-y-3 overflow-y-auto">
        {activities.map((activity) => (
          <Link
            key={activity.id}
            to={PageLinks.RESIDENT.LIST}
            className="block rounded-lg border border-gray-200 p-3 transition-all hover:border-gray-300 hover:shadow-sm"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{activity.icon}</span>
              <div className="min-w-0 flex-1">
                <div
                  className={`text-sm font-semibold ${getTypeColor(activity.type)}`}
                >
                  {activity.action}
                </div>
                <div className="mt-1 text-xs text-gray-600">
                  {activity.resident_name}
                </div>
                <div className="mt-1 text-xs text-gray-500">
                  by {activity.staff_name}
                </div>
              </div>
              <span className="text-xs whitespace-nowrap text-gray-400">
                {activity.timestamp}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-4 border-t border-gray-200 pt-3">
        <Link
          to={PageLinks.NOTE.LIST}
          className="text-primary hover:text-primary/80 text-sm font-medium"
        >
          View Full Activity Log →
        </Link>
      </div>
    </div>
  );
}
