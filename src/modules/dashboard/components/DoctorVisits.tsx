import { useState } from 'react';

interface DoctorVisit {
  id: number;
  doctor_name: string;
  specialty: string;
  residents: string[];
  scheduled_time: string;
  status: 'Scheduled' | 'In Progress' | 'Completed';
  notes_completed: boolean;
}

export default function DoctorVisits() {
  const [visits] = useState<DoctorVisit[]>([
    {
      id: 1,
      doctor_name: 'Dr. Sarah Williams',
      specialty: 'GP',
      residents: ['John Smith', 'Mary Johnson'],
      scheduled_time: '10:00 AM',
      status: 'Scheduled',
      notes_completed: false,
    },
    {
      id: 2,
      doctor_name: 'Dr. Michael Chen',
      specialty: 'Geriatrician',
      residents: ['Robert Davis'],
      scheduled_time: '2:00 PM',
      status: 'Scheduled',
      notes_completed: false,
    },
    {
      id: 3,
      doctor_name: 'Dr. Lisa Brown',
      specialty: 'Podiatrist',
      residents: ['Patricia Williams', 'James Wilson', 'Helen Murphy'],
      scheduled_time: '3:30 PM',
      status: 'Scheduled',
      notes_completed: false,
    },
  ]);

  const [stats] = useState({
    visits_today: 5,
    residents_to_see: 12,
    prescriptions_pending: 3,
  });

  return (
    <div className="flex min-h-[400px] flex-col rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold">Doctor Visits Today</h2>

      <div className="mb-4 grid grid-cols-3 gap-2">
        <div className="rounded-lg border p-3 text-center">
          <div className="text-2xl font-bold">{stats.visits_today}</div>
          <div className="text-xs">Visits</div>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="text-2xl font-bold">{stats.residents_to_see}</div>
          <div className="text-xs">Residents</div>
        </div>
        <div className="rounded-lg border-2 border-blue-600 bg-blue-50 p-3 text-center">
          <div className="text-2xl font-bold">
            {stats.prescriptions_pending}
          </div>
          <div className="text-xs">Pending Rx</div>
        </div>
      </div>

      <div className="max-h-[240px] space-y-2 overflow-y-auto">
        {visits.map((visit) => (
          <div key={visit.id} className="rounded-lg border p-3">
            <div className="mb-2 flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm font-semibold">{visit.doctor_name}</div>
                <div className="text-xs text-gray-600">
                  {visit.specialty} • {visit.scheduled_time}
                </div>
              </div>
              <span className="rounded border border-blue-600 bg-blue-50 px-2 py-1 text-xs">
                {visit.status}
              </span>
            </div>
            <div className="text-xs text-gray-600">
              <span className="font-semibold">Seeing:</span>{' '}
              {visit.residents.join(', ')}
            </div>
            {visit.residents.length > 0 && (
              <div className="mt-2 text-xs">
                {visit.residents.length} resident
                {visit.residents.length > 1 ? 's' : ''} scheduled
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border-2 border-blue-600 bg-blue-50 p-3">
        <div className="text-xs font-semibold">📋 Reminder</div>
        <div className="mt-1 text-xs">
          Ensure all medical notes documented within 24h
        </div>
      </div>
    </div>
  );
}
