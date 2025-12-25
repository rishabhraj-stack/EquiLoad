import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { WeeklySchedule } from "@/components/classes/weekly-schedule";
import { userSchedule } from "@/lib/mock-data";

export default function ClassesPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Classes & Schedule</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Weekly Timetable</CardTitle>
          <CardDescription>Your teaching schedule for the current week.</CardDescription>
        </CardHeader>
        <CardContent>
          <WeeklySchedule schedule={userSchedule} />
        </CardContent>
      </Card>
    </>
  );
}
