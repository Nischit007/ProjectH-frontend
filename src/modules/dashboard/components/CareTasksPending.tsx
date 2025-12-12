import { Link } from 'react-router';
import { PageLinks } from '@/constants';

interface CareTask {
  id: string;
  residentName: string;
  taskType: string;
  scheduledTime: string;
  priority: 'URGENT' | 'HIGH' | 'NORMAL';
  category: string;
}

export default function CareTasksPending() {
  const tasks: CareTask[] = [
    {
      id: '1',
      residentName: 'Margaret Brown',
      taskType: 'Shower assistance',
      scheduledTime: '9:00 AM',
      priority: 'URGENT',
      category: 'Personal Care',
    },
    {
      id: '2',
      residentName: 'David Wilson',
      taskType: 'Physio exercise',
      scheduledTime: '10:30 AM',
      priority: 'HIGH',
      category: 'Therapy',
    },
    {
      id: '3',
      residentName: 'Helen Taylor',
      taskType: 'Podiatry appointment',
      scheduledTime: '11:00 AM',
      priority: 'NORMAL',
      category: 'Appointment',
    },
    {
      id: '4',
      residentName: 'James Anderson',
      taskType: 'Dressing change',
      scheduledTime: '2:00 PM',
      priority: 'HIGH',
      category: 'Clinical',
    },
    {
      id: '5',
      residentName: 'Susan Clark',
      taskType: 'Group activity',
      scheduledTime: '3:00 PM',
      priority: 'NORMAL',
      category: 'Activities',
    },
  ];

  const summary = {
    total: 28,
    urgent: 4,
    overdue: 2,
    completed: 15,
    pending: 13,
  };

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg border border-gray-200 bg-white p-6 shadow">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Care Tasks Pending
        </h2>
        <Link
          to={PageLinks.TASK.LIST}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          View All
        </Link>
      </div>

      <div className="mb-4 grid grid-cols-5 gap-2">
        <div className="rounded border border-gray-200 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">{summary.total}</div>
          <div className="text-xs text-gray-500">Total Today</div>
        </div>
        <div className="rounded border-2 border-blue-600 bg-blue-50 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.urgent}
          </div>
          <div className="text-xs text-gray-600">Urgent</div>
        </div>
        <div className="rounded border border-gray-200 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.pending}
          </div>
          <div className="text-xs text-gray-500">Pending</div>
        </div>
        <div className="rounded border border-gray-200 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.completed}
          </div>
          <div className="text-xs text-gray-500">Completed</div>
        </div>
        <div className="rounded border-2 border-blue-600 bg-blue-50 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.overdue}
          </div>
          <div className="text-xs text-gray-600">Overdue</div>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto">
        {tasks.map((task) => (
          <Link
            key={task.id}
            to={PageLinks.TASK.LIST}
            className={`block rounded-lg border p-3 transition-all hover:shadow-md ${
              task.priority === 'URGENT'
                ? 'border-2 border-blue-600 bg-blue-50'
                : task.priority === 'HIGH'
                  ? 'border-blue-400 bg-white'
                  : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">
                    {task.residentName}
                  </span>
                  <span className="text-xs text-gray-500">
                    {task.scheduledTime}
                  </span>
                </div>
                <div className="mt-1 text-sm text-gray-700">
                  {task.taskType}
                </div>
                <div className="mt-1 text-xs text-gray-500">
                  {task.category}
                </div>
              </div>
              <div
                className={`rounded px-2 py-1 text-xs font-medium ${
                  task.priority === 'URGENT'
                    ? 'border-2 border-blue-600 bg-white text-blue-700'
                    : task.priority === 'HIGH'
                      ? 'border border-blue-500 bg-white text-blue-600'
                      : 'border border-gray-300 bg-white text-gray-600'
                }`}
              >
                {task.priority}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {summary.overdue > 0 && (
        <div className="mt-3 rounded border-2 border-blue-600 bg-blue-50 p-2 text-sm text-gray-700">
          ⚠️ {summary.overdue} tasks overdue - requires immediate attention
        </div>
      )}
    </div>
  );
}
