export type JobStatus = 
  | 'Applied'
  | 'Interview Scheduled'
  | 'Offer Received'
  | 'Rejected'
  | 'Withdrawn';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  applicationLink: string;
  status: JobStatus;
  notes: string;
  dateApplied: string;
  followUpDate?: string;
  interviewDate?: string;
  salary?: string;
}