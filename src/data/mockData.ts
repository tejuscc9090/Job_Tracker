import { Job } from '../types/Job';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    applicationLink: 'https://techcorp.com/careers/frontend-dev',
    status: 'Interview Scheduled',
    notes: 'Great company culture, remote work options available',
    dateApplied: '2024-01-15',
    interviewDate: '2024-01-25',
    salary: '$120,000 - $150,000'
  },
  {
    id: '2',
    title: 'Full Stack Developer',
    company: 'StartupXYZ',
    location: 'New York, NY',
    applicationLink: 'https://startupxyz.com/jobs/fullstack',
    status: 'Applied',
    notes: 'Early stage startup, equity compensation package',
    dateApplied: '2024-01-20',
    followUpDate: '2024-01-27',
    salary: '$90,000 - $120,000'
  },
  {
    id: '3',
    title: 'React Developer',
    company: 'Digital Solutions',
    location: 'Remote',
    applicationLink: 'https://digitalsolutions.com/careers',
    status: 'Offer Received',
    notes: 'Fully remote position, excellent benefits package',
    dateApplied: '2024-01-10',
    salary: '$110,000 - $130,000'
  },
  {
    id: '4',
    title: 'Software Engineer',
    company: 'BigTech Corp',
    location: 'Seattle, WA',
    applicationLink: 'https://bigtech.com/jobs/swe',
    status: 'Rejected',
    notes: 'Competitive process, good interview experience',
    dateApplied: '2024-01-05',
    salary: '$140,000 - $180,000'
  },
  {
    id: '5',
    title: 'Frontend Engineer',
    company: 'InnovateLab',
    location: 'Austin, TX',
    applicationLink: 'https://innovatelab.com/careers/frontend',
    status: 'Applied',
    notes: 'Innovative projects, great work-life balance',
    dateApplied: '2024-01-22',
    followUpDate: '2024-01-30',
    salary: '$100,000 - $125,000'
  },
  {
    id: '6',
    title: 'Web Developer',
    company: 'CreativeStudio',
    location: 'Los Angeles, CA',
    applicationLink: 'https://creativestudio.com/jobs',
    status: 'Interview Scheduled',
    notes: 'Focus on creative web projects and user experience',
    dateApplied: '2024-01-18',
    interviewDate: '2024-01-28',
    salary: '$85,000 - $105,000'
  }
];