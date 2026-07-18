'use client';

import { useState } from 'react';
import { Activity } from '@/db/schema';
import { deleteActivity } from '@/app/actions/activityActions';
import ActivityForm from './ActivityForm';

export default function ActivityDashboardShell({ initialActivities }: { initialActivities: Activity[] }) {
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Dynamic Entry Form */}
      <ActivityForm editingActivity={editingActivity} clearEdit={() => setEditingActivity(null)} />

      {/* Structured Interactive List */}
      <div className="md:col-span-2 space-y-4">
        <h2 className="text-lg font-semibold text-gray-800">Scheduled Routine ({initialActivities.length})</h2>

        {initialActivities.length === 0 ? (
          <div className="text-center p-12 border border-dashed rounded-xl bg-gray-50 text-gray-400">
            Your schedule is empty. Add your first event!
          </div>
        ) : (
          <div className="space-y-3">
            {initialActivities.map((act) => (
              <div key={act.id} className="bg-white border p-5 rounded-xl shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-indigo-200 transition-all">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{act.name}</h3>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 border border-indigo-100">
                      {act.startTime} - {act.endTime}
                    </span>
                  </div>
                  {act.remarks && (
                    <p className="text-xs text-gray-500 max-w-md bg-gray-50 p-2 rounded border border-gray-100 italic">
                      {act.remarks}
                    </p>
                  )}
                </div>

                {/* Operations Actions */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => setEditingActivity(act)}
                    className="text-xs font-medium text-gray-600 hover:text-indigo-600 bg-gray-100 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={async () => {
                      if(confirm("Delete this activity?")) {
                        await deleteActivity(act.id);
                        if (editingActivity?.id === act.id) setEditingActivity(null);
                      }
                    }}
                    className="text-xs font-medium text-red-600 hover:text-white hover:bg-red-600 bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}