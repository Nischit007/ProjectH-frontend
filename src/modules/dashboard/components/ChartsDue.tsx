import { useState } from 'react';

interface ChartDue {
  id: number;
  resident_name: string;
  chart_type: string;
  frequency: string;
  last_completed: string;
  hours_overdue: number;
  priority: 'URGENT' | 'DUE' | 'UPCOMING';
}

export default function ChartsDue() {
  const [charts] = useState<ChartDue[]>([
    {
      id: 1,
      resident_name: 'John Smith',
      chart_type: 'Bowel Chart',
      frequency: 'Daily',
      last_completed: '2d ago',
      hours_overdue: 12,
      priority: 'URGENT',
    },
    {
      id: 2,
      resident_name: 'Mary Johnson',
      chart_type: 'Fluid Intake',
      frequency: 'Every 2h',
      last_completed: '3h ago',
      hours_overdue: 1,
      priority: 'DUE',
    },
    {
      id: 3,
      resident_name: 'Robert Davis',
      chart_type: 'Pain Chart',
      frequency: '4h',
      last_completed: '2h ago',
      hours_overdue: 0,
      priority: 'UPCOMING',
    },
    {
      id: 4,
      resident_name: 'Patricia Williams',
      chart_type: 'Blood Glucose',
      frequency: 'Pre-meals',
      last_completed: '5h ago',
      hours_overdue: 2,
      priority: 'DUE',
    },
  ]);

  const [stats] = useState({
    urgent: 3,
    due_today: 12,
    completion_rate: 94,
  });

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold">Charts & Observations</h2>

      <div className="mb-4 grid grid-cols-3 gap-2">
        <div className="rounded-lg border-2 border-blue-600 bg-blue-50 p-3 text-center">
          <div className="text-2xl font-bold">{stats.urgent}</div>
          <div className="text-xs">Urgent</div>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="text-2xl font-bold">{stats.due_today}</div>
          <div className="text-xs">Due Today</div>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="text-2xl font-bold">{stats.completion_rate}%</div>
          <div className="text-xs">Completed</div>
        </div>
      </div>

      <div className="max-h-[240px] space-y-2 overflow-y-auto">
        {charts.map((chart) => (
          <div
            key={chart.id}
            className={`rounded-lg border p-3 ${chart.priority === 'URGENT' ? 'border-2 border-blue-600 bg-blue-50' : ''}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm font-semibold">
                  {chart.resident_name}
                </div>
                <div className="text-xs text-gray-600">
                  {chart.chart_type} • {chart.frequency}
                </div>
                <div className="text-xs text-gray-600">
                  Last: {chart.last_completed}
                </div>
              </div>
              <div className="text-right">
                <span
                  className={`rounded border px-2 py-1 text-xs ${
                    chart.priority === 'URGENT'
                      ? 'border-blue-600 bg-blue-50 font-bold'
                      : chart.priority === 'DUE'
                        ? 'border-blue-400 bg-blue-50'
                        : 'border-gray-300'
                  }`}
                >
                  {chart.priority}
                </span>
                {chart.hours_overdue > 0 && (
                  <div className="mt-1 text-xs text-gray-600">
                    {chart.hours_overdue}h overdue
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
