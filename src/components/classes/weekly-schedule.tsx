import type { ScheduleItem } from '@/lib/types';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

interface WeeklyScheduleProps {
  schedule: ScheduleItem[];
}

const daysOfWeek: ScheduleItem['day'][] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const timeSlots = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
];

export function WeeklySchedule({ schedule }: WeeklyScheduleProps) {
  const scheduleGrid: (ScheduleItem | null)[][] = Array(timeSlots.length)
    .fill(null)
    .map(() => Array(daysOfWeek.length).fill(null));

  schedule.forEach(item => {
    const dayIndex = daysOfWeek.indexOf(item.day);
    const startIndex = timeSlots.indexOf(item.startTime);
    if (dayIndex !== -1 && startIndex !== -1) {
      for (let i = 0; i < item.duration; i++) {
        if (startIndex + i < timeSlots.length) {
          scheduleGrid[startIndex + i][dayIndex] = item;
        }
      }
    }
  });

  const getCardForSlot = (item: ScheduleItem | null, row: number, col: number) => {
    if (!item) return null;
    
    // Check if this is the starting slot for the item
    const startTimeIndex = timeSlots.indexOf(item.startTime);
    if (startTimeIndex !== row) return null;

    const colorVariants = {
      'Class': 'bg-blue-100 border-blue-200 text-blue-800 dark:bg-blue-900/50 dark:border-blue-700 dark:text-blue-200',
      'Lab': 'bg-green-100 border-green-200 text-green-800 dark:bg-green-900/50 dark:border-green-700 dark:text-green-200',
      'Mentoring': 'bg-purple-100 border-purple-200 text-purple-800 dark:bg-purple-900/50 dark:border-purple-700 dark:text-purple-200',
    }

    return (
      <div
        className={`absolute inset-0 m-0.5 rounded-lg p-2 overflow-hidden text-xs border ${colorVariants[item.type]}`}
        style={{ height: `calc(${item.duration * 100}% - 4px)` }}
      >
        <p className="font-bold truncate">{item.subject}</p>
        <p className="truncate">{item.class}</p>
        <Badge variant="outline" className="mt-1 bg-white/50 dark:bg-black/20">{item.type}</Badge>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-[auto_1fr_1fr_1fr_1fr_1fr] gap-1 text-sm">
      <div />
      {daysOfWeek.map(day => (
        <div key={day} className="text-center font-medium text-muted-foreground p-2">{day}</div>
      ))}

      {timeSlots.map((time, rowIndex) => (
        <>
          <div className="text-right font-medium text-muted-foreground p-2 pr-4">{time}</div>
          {daysOfWeek.map((day, colIndex) => (
            <div key={`${day}-${time}`} className="relative h-20 bg-muted/30 rounded-md">
              {getCardForSlot(scheduleGrid[rowIndex][colIndex], rowIndex, colIndex)}
            </div>
          ))}
        </>
      ))}
    </div>
  );
}
