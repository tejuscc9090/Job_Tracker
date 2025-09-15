import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import JobList from './components/JobList';
import AddJobForm from './components/AddJobForm';
import StatusTracker from './components/StatusTracker';
import Reminders from './components/Reminders';
import Insights from './components/Insights';
import { Job, JobStatus } from './types/Job';
import { mockJobs } from './data/mockData';

export type Page = 'dashboard' | 'jobs' | 'add' | 'tracker' | 'reminders' | 'insights';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<JobStatus | 'all'>('all');

  useEffect(() => {
    // Load mock data on app initialization
    setJobs(mockJobs);
  }, []);

  const addJob = (newJob: Omit<Job, 'id'>) => {
    const job: Job = {
      ...newJob,
      id: Date.now().toString()
    };
    setJobs(prev => [...prev, job]);
  };

  const updateJob = (updatedJob: Job) => {
    setJobs(prev => prev.map(job => job.id === updatedJob.id ? updatedJob : job));
  };

  const deleteJob = (jobId: string) => {
    setJobs(prev => prev.filter(job => job.id !== jobId));
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard jobs={jobs} />;
      case 'jobs':
        return (
          <JobList
            jobs={filteredJobs}
            onUpdateJob={updateJob}
            onDeleteJob={deleteJob}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
          />
        );
      case 'add':
        return <AddJobForm onAddJob={addJob} onSuccess={() => setCurrentPage('jobs')} />;
      case 'tracker':
        return <StatusTracker jobs={jobs} onUpdateJob={updateJob} />;
      case 'reminders':
        return <Reminders jobs={jobs} onUpdateJob={updateJob} />;
      case 'insights':
        return <Insights jobs={jobs} />;
      default:
        return <Dashboard jobs={jobs} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="pt-16">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;