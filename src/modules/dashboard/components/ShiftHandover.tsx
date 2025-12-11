import { useState } from 'react';

interface HandoverItem {
  id: number;
  resident_name: string;
  category: 'Medical' | 'Behavioral' | 'Family' | 'Care';
  message: string;
  time: string;
  priority: 'HIGH' | 'NORMAL';
  acknowledged: boolean;
}

export default function ShiftHandover() {
  const [items] = useState<HandoverItem[]>([
    {
      id: 1,
      resident_name: 'John Smith',
      category: 'Medical',
      message: 'New wound dressing applied, monitor for signs of infection',
      time: '14:30',
      priority: 'HIGH',
      acknowledged: false,
    },
    {
      id: 2,
      resident_name: 'Mary Johnson',
      category: 'Family',
      message: 'Daughter visiting tomorrow 10am, requested update on mobility',
      time: '13:45',
      priority: 'NORMAL',
      acknowledged: true,
    },
    {
      id: 3,
      resident_name: 'Robert Davis',
      category: 'Behavioral',
      message: 'Refused lunch, agitated during afternoon activities',
      time: '13:15',
      priority: 'HIGH',
      acknowledged: false,
    },
    {
      id: 4,
      resident_name: 'Patricia Williams',
      category: 'Care',
      message: 'Physiotherapy session completed, good progress noted',
      time: '11:30',
      priority: 'NORMAL',
      acknowledged: true,
    },
  ]);

  const [stats] = useState({
    unacknowledged: 2,
    total_today: 15,
    next_shift: 'Evening (3pm-11pm)',
  });

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold">Shift Handover</h2>

      <div className="mb-4 rounded-lg border-2 border-blue-600 bg-blue-50 p-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Unacknowledged</div>
            <div className="text-xs text-gray-600">{stats.next_shift}</div>
          </div>
          <div className="text-3xl font-bold">{stats.unacknowledged}</div>
        </div>
      </div>

      <div className="max-h-[280px] space-y-2 overflow-y-auto">
        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-lg border p-3 ${!item.acknowledged ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}
          >
            <div className="mb-1 flex items-start justify-between">
              <div className="flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-sm font-semibold">
                    {item.resident_name}
                  </span>
                  <span
                    className={`rounded border px-2 py-0.5 text-xs ${
                      item.priority === 'HIGH'
                        ? 'border-blue-600 font-semibold'
                        : 'border-gray-300'
                    }`}
                  >
                    {item.category}
                  </span>
                </div>
                <div className="text-xs text-gray-600">{item.message}</div>
              </div>
              <div className="text-xs text-gray-500">{item.time}</div>
            </div>
            {!item.acknowledged && (
              <div className="mt-2 text-xs font-semibold text-blue-600">
                ⚠️ Needs Acknowledgment
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 text-xs text-gray-600">
        {stats.total_today} handover items recorded today
      </div>
    </div>
  );
}
