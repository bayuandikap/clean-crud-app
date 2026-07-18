'use client';

import { useActionState, useEffect, useState } from 'react';
import { createActivity, updateActivity } from '@/app/actions/activityActions';
import { Activity } from '@/db/schema';

interface ActivityFormProps {
  editingActivity: Activity | null;
  clearEdit: () => void;
}

export default function ActivityForm({ editingActivity, clearEdit }: ActivityFormProps) {
  // Local states to populate form controls during editing
  const [name, setName] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [remarks, setRemarks] = useState('');

  // Sync fields when user hits the edit button on an item
  useEffect(() => {
    if (editingActivity) {
      setName(editingActivity.name);
      setStartTime(editingActivity.startTime);
      setEndTime(editingActivity.endTime);
      setRemarks(editingActivity.remarks || '');
    } else {
      resetForm();
    }
  }, [editingActivity]);

  const resetForm = () => {
    setName('');
    setStartTime('');
    setEndTime('');
    setRemarks('');
    clearEdit();
  };

  // Dynamically switch which Server Action gets fired
  const actionToRun = editingActivity 
    ? updateActivity.bind(null, editingActivity.id) 
    : createActivity;

  const [state, formAction, isPending] = useActionState(actionToRun, {
    error: null,
    success: false,
  });

  // Reset form inputs down to default after a successful creation
  useEffect(() => {
    if (state?.success && !editingActivity) {
      resetForm();
    }
  }, [state]);

  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm h-fit space-y-4">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-lg font-semibold text-gray-800">
          {editingActivity ? 'Edit Activity' : 'Schedule New Activity'}
        </h2>
        {editingActivity && (
          <button onClick={resetForm} className="text-xs text-gray-400 hover:text-gray-600 underline">
            Cancel Edit
          </button>
        )}
      </div>
      
      <form action={formAction} className="space-y-4">
        {state?.error && (
          <div className="p-3 text-xs font-medium text-red-600 bg-red-50 rounded-lg">
            {state.error}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Activity Name</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g., Team Sync Meeting"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Start Time</label>
            <input
              type="time"
              name="startTime"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 uppercase mb-1">End Time</label>
            <input
              type="time"
              name="endTime"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Remarks (Optional)</label>
          <textarea
            name="remarks"
            rows={3}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Bring notes, links, etc..."
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-medium text-sm py-2 px-4 rounded-lg transition-colors"
        >
          {isPending ? 'Saving...' : editingActivity ? 'Update Entry' : 'Add to Schedule'}
        </button>
      </form>
    </div>
  );
}