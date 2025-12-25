import type { User, ScheduleItem, CollegeRequest, FacultyWorkload } from './types';
import { calculateWorkload } from './utils';

const baseSchedules: Omit<ScheduleItem, 'id'>[] = [
  { subject: 'Advanced Algorithms', class: 'CS 401', type: 'Class', day: 'Monday', startTime: '09:00', endTime: '11:00', duration: 2 },
  { subject: 'Operating Systems', class: 'CS 350', type: 'Class', day: 'Monday', startTime: '13:00', endTime: '14:00', duration: 1 },
  { subject: 'OS Lab', class: 'CS 350', type: 'Lab', day: 'Tuesday', startTime: '10:00', endTime: '12:00', duration: 2 },
  { subject: 'Intro to AI', class: 'CS 501', type: 'Class', day: 'Wednesday', startTime: '09:00', endTime: '10:00', duration: 1 },
  { subject: 'AI Lab', class: 'CS 501', type: 'Lab', day: 'Wednesday', startTime: '14:00', endTime: '17:00', duration: 3 },
  { subject: 'Database Systems', class: 'CS 305', type: 'Class', day: 'Thursday', startTime: '11:00', endTime: '12:00', duration: 1 },
  { subject: 'Senior Project', class: 'CS 499', type: 'Mentoring', day: 'Friday', startTime: '10:00', endTime: '12:00', duration: 2 },
];

export const userSchedule: ScheduleItem[] = baseSchedules.map((item, index) => ({
  id: `sched-${index + 1}`,
  ...item
}));

const workload = calculateWorkload(userSchedule);

export const mockUser: User = {
  id: 'user-1',
  name: 'Dr. Evelyn Reed',
  email: 'evelyn.reed@university.edu',
  workloadScore: workload.score,
  workloadCategory: workload.category,
  availableCourses: ['CS 101', 'CS 202', 'CS 305', 'CS 350']
};

export const mockRequests: CollegeRequest[] = [
  { id: 'req-1', userId: 'user-1', facultyName: 'Dr. Evelyn Reed', type: 'Leave', status: 'Approved', reason: 'Family emergency', submittedAt: new Date('2024-05-10'), startDate: new Date('2024-05-20'), endDate: new Date('2024-05-22') },
  { id: 'req-2', userId: 'user-1', facultyName: 'Dr. Evelyn Reed', type: 'Reassignment', status: 'Rejected', reason: 'Requesting to offload a course due to high workload.', submittedAt: new Date('2024-04-15'), reassignmentDetails: { course: 'CS 401', reason: 'Overlapping with research duties' } },
  { id: 'req-3', userId: 'user-1', facultyName: 'Dr. Evelyn Reed', type: 'Leave', status: 'Pending', reason: 'Attending a conference.', submittedAt: new Date('2024-06-01'), startDate: new Date('2024-07-10'), endDate: new Date('2024-07-15') },
];

export const allFacultyWorkloads: FacultyWorkload[] = [
  mockUser,
  { id: 'user-2', name: 'Dr. Alan Grant', workloadScore: 85, courses: ['BIO 101', 'BIO 203', 'BIO 450 Lab'] },
  { id: 'user-3', name: 'Dr. Ian Malcolm', workloadScore: 45, courses: ['MATH 240', 'STAT 301'] },
  { id: 'user-4', name: 'Dr. Ellie Sattler', workloadScore: 68, courses: ['BOT 200', 'BOT 310', 'BIO 101 Lab'] },
  { id: 'user-5', name: 'Dr. John Hammond', workloadScore: 30, courses: ['ENT 100'] },
  { id: 'user-6', name: 'Dr. Robert Muldoon', workloadScore: 75, courses: ['PE 101', 'PE 205', 'PE 300'] }
];
