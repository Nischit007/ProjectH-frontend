import { Link } from 'react-router';
import { PageLinks } from '@/constants';

interface FamilyContact {
  id: string;
  residentName: string;
  contactName: string;
  relationship: string;
  requestType: string;
  urgency: 'URGENT' | 'HIGH' | 'NORMAL';
  timestamp: string;
}

export default function FamilyRequests() {
  const requests: FamilyContact[] = [
    {
      id: '1',
      residentName: 'Margaret Brown',
      contactName: 'Sarah Brown',
      relationship: 'Daughter',
      requestType: 'Care plan update requested',
      urgency: 'HIGH',
      timestamp: '1 hour ago',
    },
    {
      id: '2',
      residentName: 'David Wilson',
      contactName: 'Emma Wilson',
      relationship: 'Wife',
      requestType: 'Dietary concerns - lactose intolerance',
      urgency: 'URGENT',
      timestamp: '2 hours ago',
    },
    {
      id: '3',
      residentName: 'Helen Taylor',
      contactName: 'Michael Taylor',
      relationship: 'Son',
      requestType: 'Request for mobility assessment',
      urgency: 'NORMAL',
      timestamp: '4 hours ago',
    },
    {
      id: '4',
      residentName: 'James Anderson',
      contactName: 'Lisa Anderson',
      relationship: 'Daughter',
      requestType: 'Visiting schedule change',
      urgency: 'NORMAL',
      timestamp: '6 hours ago',
    },
    {
      id: '5',
      residentName: 'Susan Clark',
      contactName: 'Robert Clark',
      relationship: 'Husband',
      requestType: 'Medication side effects concern',
      urgency: 'HIGH',
      timestamp: '8 hours ago',
    },
  ];

  const summary = {
    total: 12,
    urgent: 1,
    high: 3,
    pending: 8,
    resolved: 4,
  };

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg border border-gray-200 bg-white p-6 shadow">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Family Requests</h2>
        <Link
          to={PageLinks.RESIDENT.LIST}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          View All
        </Link>
      </div>

      <div className="mb-4 grid grid-cols-5 gap-2">
        <div className="rounded border border-gray-200 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">{summary.total}</div>
          <div className="text-xs text-gray-500">Total</div>
        </div>
        <div className="rounded border-2 border-blue-600 bg-blue-50 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.urgent}
          </div>
          <div className="text-xs text-gray-600">Urgent</div>
        </div>
        <div className="rounded border border-blue-400 bg-white p-2 text-center">
          <div className="text-xl font-bold text-gray-900">{summary.high}</div>
          <div className="text-xs text-gray-600">High</div>
        </div>
        <div className="rounded border border-gray-200 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.pending}
          </div>
          <div className="text-xs text-gray-500">Pending</div>
        </div>
        <div className="rounded border border-gray-200 p-2 text-center">
          <div className="text-xl font-bold text-gray-900">
            {summary.resolved}
          </div>
          <div className="text-xs text-gray-500">Resolved</div>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto">
        {requests.map((request) => (
          <Link
            key={request.id}
            to={PageLinks.RESIDENT.LIST}
            className={`block rounded-lg border p-3 transition-all hover:shadow-md ${
              request.urgency === 'URGENT'
                ? 'border-2 border-blue-600 bg-blue-50'
                : request.urgency === 'HIGH'
                  ? 'border-blue-400 bg-white'
                  : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">
                    {request.residentName}
                  </span>
                  <span className="text-xs text-gray-500">
                    {request.timestamp}
                  </span>
                </div>
                <div className="mt-1 text-sm text-gray-700">
                  {request.requestType}
                </div>
                <div className="mt-1 text-xs text-gray-500">
                  Contact: {request.contactName} ({request.relationship})
                </div>
              </div>
              <div
                className={`rounded px-2 py-1 text-xs font-medium ${
                  request.urgency === 'URGENT'
                    ? 'border-2 border-blue-600 bg-white text-blue-700'
                    : request.urgency === 'HIGH'
                      ? 'border border-blue-500 bg-white text-blue-600'
                      : 'border border-gray-300 bg-white text-gray-600'
                }`}
              >
                {request.urgency}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {summary.urgent > 0 && (
        <div className="mt-3 rounded border-2 border-blue-600 bg-blue-50 p-2 text-sm text-gray-700">
          ⚠️ {summary.urgent} urgent family request requires immediate response
        </div>
      )}
    </div>
  );
}
