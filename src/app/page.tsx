import { db } from "@/db";
import { activities } from "@/db/schema";
import ActivityDashboardShell from "@/components/ActivityDashboardShell";

export const revalidate = 0; // Ensures data stays purely live

export default async function Home() {
  // Fetch initial activity list straight from the database
  const list = await db.select().from(activities);
  
  // Sort activities chronologically by start time
  const sortedList = list.sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <main className="max-w-5xl mx-auto p-6 md:p-12 space-y-8">
      <div className="border-b pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Activity Scheduler</h1>
        <p className="text-sm text-gray-500 mt-1">Manage, update, and track daily tasks smoothly.</p>
      </div>

      <ActivityDashboardShell initialActivities={sortedList} />
    </main>
  );
}