import React from 'react';
import { Job, JobStatus } from '../types/Job';
import { Briefcase, Clock, CheckCircle, XCircle, Target, TrendingUp } from 'lucide-react';

interface DashboardProps {
  jobs: Job[];
}

const Dashboard: React.FC<DashboardProps> = ({ jobs }) => {
  const totalApplications = jobs.length;
  const appliedJobs = jobs.filter(job => job.status === 'Applied').length;
  const interviewsScheduled = jobs.filter(job => job.status === 'Interview Scheduled').length;
  const offersReceived = jobs.filter(job => job.status === 'Offer Received').length;
  const rejectedJobs = jobs.filter(job => job.status === 'Rejected').length;
  
  const successRate = totalApplications > 0 ? ((offersReceived / totalApplications) * 100).toFixed(1) : '0';
  const responseRate = totalApplications > 0 ? (((interviewsScheduled + offersReceived + rejectedJobs) / totalApplications) * 100).toFixed(1) : '0';

  const upcomingInterviews = jobs.filter(job => 
    job.interviewDate && new Date(job.interviewDate) > new Date()
  ).length;

  const upcomingFollowUps = jobs.filter(job => 
    job.followUpDate && new Date(job.followUpDate) > new Date()
  ).length;

  const recentApplications = jobs
    .sort((a, b) => new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime())
    .slice(0, 5);

  const statusStats = [
    { status: 'Applied' as JobStatus, count: appliedJobs, color: 'bg-blue-500', lightColor: 'bg-blue-100' },
    { status: 'Interview Scheduled' as JobStatus, count: interviewsScheduled, color: 'bg-yellow-500', lightColor: 'bg-yellow-100' },
    { status: 'Offer Received' as JobStatus, count: offersReceived, color: 'bg-green-500', lightColor: 'bg-green-100' },
    { status: 'Rejected' as JobStatus, count: rejectedJobs, color: 'bg-red-500', lightColor: 'bg-red-100' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Track your job search progress and stay organized</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Applications</p>
              <p className="text-3xl font-bold text-gray-900">{totalApplications}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Briefcase className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Interviews Scheduled</p>
              <p className="text-3xl font-bold text-gray-900">{interviewsScheduled}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Success Rate</p>
              <p className="text-3xl font-bold text-gray-900">{successRate}%</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Target className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Response Rate</p>
              <p className="text-3xl font-bold text-gray-900">{responseRate}%</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Application Status Distribution */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Application Status Overview</h3>
          <div className="space-y-4">
            {statusStats.map(({ status, count, color, lightColor }) => (
              <div key={status} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-4 h-4 rounded-full ${color} mr-3`}></div>
                  <span className="text-gray-700">{status}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-lg font-semibold text-gray-900 mr-3">{count}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${color}`}
                      style={{ 
                        width: totalApplications > 0 ? `${(count / totalApplications) * 100}%` : '0%' 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-yellow-600 mr-3" />
                  <span className="text-gray-700">Interviews</span>
                </div>
                <span className="font-semibold text-yellow-700">{upcomingInterviews}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-3" />
                  <span className="text-gray-700">Follow-ups</span>
                </div>
                <span className="font-semibold text-blue-700">{upcomingFollowUps}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Applications</h3>
            <div className="space-y-3">
              {recentApplications.map(job => (
                <div key={job.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{job.title}</p>
                    <p className="text-gray-600 text-xs">{job.company}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    job.status === 'Applied' ? 'bg-blue-100 text-blue-700' :
                    job.status === 'Interview Scheduled' ? 'bg-yellow-100 text-yellow-700' :
                    job.status === 'Offer Received' ? 'bg-green-100 text-green-700' :
                    job.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;