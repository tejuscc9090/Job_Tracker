import React, { useState } from 'react';
import { Job, JobStatus } from '../types/Job';
import { CheckCircle, Clock, XCircle, AlertCircle, ArrowRight } from 'lucide-react';

interface StatusTrackerProps {
  jobs: Job[];
  onUpdateJob: (job: Job) => void;
}

const StatusTracker: React.FC<StatusTrackerProps> = ({ jobs, onUpdateJob }) => {
  const [selectedJob, setSelectedJob] = useState<string>('');

  const statusFlow: JobStatus[] = ['Applied', 'Interview Scheduled', 'Offer Received'];
  const finalStatuses: JobStatus[] = ['Rejected', 'Withdrawn'];

  const getStatusIcon = (status: JobStatus) => {
    switch (status) {
      case 'Applied':
        return <Clock className="h-5 w-5 text-blue-600" />;
      case 'Interview Scheduled':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case 'Offer Received':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'Rejected':
        return <XCircle className="h-5 w-5 text-red-600" />;
      case 'Withdrawn':
        return <XCircle className="h-5 w-5 text-gray-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: JobStatus) => {
    switch (status) {
      case 'Applied':
        return 'border-blue-200 bg-blue-50 text-blue-700';
      case 'Interview Scheduled':
        return 'border-yellow-200 bg-yellow-50 text-yellow-700';
      case 'Offer Received':
        return 'border-green-200 bg-green-50 text-green-700';
      case 'Rejected':
        return 'border-red-200 bg-red-50 text-red-700';
      case 'Withdrawn':
        return 'border-gray-200 bg-gray-50 text-gray-700';
      default:
        return 'border-gray-200 bg-gray-50 text-gray-700';
    }
  };

  const updateJobStatus = (job: Job, newStatus: JobStatus) => {
    onUpdateJob({ ...job, status: newStatus });
  };

  const getProgressPercentage = (status: JobStatus) => {
    const index = statusFlow.indexOf(status);
    if (index === -1) return status === 'Rejected' || status === 'Withdrawn' ? 100 : 0;
    return ((index + 1) / statusFlow.length) * 100;
  };

  const groupedJobs = jobs.reduce((acc, job) => {
    if (!acc[job.status]) acc[job.status] = [];
    acc[job.status].push(job);
    return acc;
  }, {} as Record<JobStatus, Job[]>);

  const selectedJobData = jobs.find(job => job.id === selectedJob);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Status Tracker</h1>
        <p className="text-gray-600">Track and update the status of your job applications</p>
      </div>

      {/* Status Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {[...statusFlow, ...finalStatuses].map(status => {
          const count = groupedJobs[status]?.length || 0;
          return (
            <div
              key={status}
              className={`p-4 rounded-xl border-2 ${getStatusColor(status)} transition-all hover:shadow-md`}
            >
              <div className="flex items-center justify-between mb-2">
                {getStatusIcon(status)}
                <span className="text-2xl font-bold">{count}</span>
              </div>
              <p className="text-sm font-medium">{status}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Job List */}
        <div className="lg:col-span-2 space-y-6">
          {Object.entries(groupedJobs).map(([status, statusJobs]) => (
            <div key={status} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                {getStatusIcon(status as JobStatus)}
                <span className="ml-2">{status} ({statusJobs.length})</span>
              </h3>
              <div className="space-y-3">
                {statusJobs.map(job => (
                  <div
                    key={job.id}
                    className={`p-4 rounded-lg border transition-all cursor-pointer hover:shadow-sm ${
                      selectedJob === job.id
                        ? 'border-blue-300 bg-blue-50'
                        : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                    }`}
                    onClick={() => setSelectedJob(job.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{job.title}</h4>
                        <p className="text-sm text-gray-600">{job.company}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Applied: {new Date(job.dateApplied).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="ml-4">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${getProgressPercentage(job.status)}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 text-center mt-1">
                          {Math.round(getProgressPercentage(job.status))}%
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Status Update Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            
            {selectedJobData ? (
              <div>
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900">{selectedJobData.title}</h4>
                  <p className="text-sm text-gray-600">{selectedJobData.company}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Current Status: <span className="font-medium">{selectedJobData.status}</span>
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-700 mb-3">Update Status:</p>
                  {[...statusFlow, ...finalStatuses]
                    .filter(status => status !== selectedJobData.status)
                    .map(status => (
                      <button
                        key={status}
                        onClick={() => updateJobStatus(selectedJobData, status)}
                        className={`w-full p-3 rounded-lg border text-left transition-all hover:shadow-sm ${getStatusColor(status)} hover:border-opacity-70`}
                      >
                        <div className="flex items-center">
                          {getStatusIcon(status)}
                          <span className="ml-2 text-sm font-medium">{status}</span>
                          <ArrowRight className="h-4 w-4 ml-auto" />
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                Select a job application to update its status
              </p>
            )}
          </div>

          {/* Status Legend */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Legend</h3>
            <div className="space-y-3">
              {[...statusFlow, ...finalStatuses].map(status => (
                <div key={status} className="flex items-center">
                  {getStatusIcon(status)}
                  <span className="ml-3 text-sm text-gray-700">{status}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="text-sm font-medium text-blue-900 mb-2">Progress Tracking</h4>
              <p className="text-xs text-blue-700">
                The progress bar shows your advancement through the typical interview process. 
                Final statuses (Rejected/Withdrawn) show as 100% complete.
              </p>
            </div>
          </div>
        </div>
      </div>

      {jobs.length === 0 && (
        <div className="text-center py-12">
          <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No applications to track</h3>
          <p className="text-gray-600">Add some job applications to start tracking their progress.</p>
        </div>
      )}
    </div>
  );
};

export default StatusTracker;