export interface User {
  id: string;
  name: string;
  email: string;
  workloadScore: number;
  workloadCategory: 'Loose' | 'Moderate' | 'Hectic';
  availableCourses: string[];
}

export type ScheduleItemType = 'Class' | 'Lab' | 'Mentoring';

export interface ScheduleItem {
  id: string;
  subject: string;
  class: string;
  type: ScheduleItemType;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  startTime: string;
  endTime: string;
  duration: number; // in hours
}

export type RequestType = 'Leave' | 'Reassignment';
export type RequestStatus = 'Pending' | 'Approved' | 'Rejected';

export interface CollegeRequest {
  id: string;
  userId: string;
  facultyName: string;
  type: RequestType;
  status: RequestStatus;
  reason: string;
  submittedAt: Date;
  // For leave requests
  startDate?: Date;
  endDate?: Date;
  // For reassignment requests
  reassignmentDetails?: {
    course: string;
    reason: string;
  };
}

export interface FacultyWorkload {
  id: string;
  name: string;
  workloadScore: number;
  courses: string[];
}
