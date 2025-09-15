import React, { useState, useMemo } from 'react';
import { Job } from '../types/Job';
import { Calendar, Clock, CheckCircle, Plus, Bell, AlertCircle } from 'lucide-react';

interface RemindersProps {
  jobs: Job[];
  onUpdateJob: (job: Job) => void;
}

interface Reminder {
  id: string;
  type: 'followUp' | 'interview';
  jobId: string;
  jobTitle: string;
  company: string;
  date: string;
  isOverdue: boolean;
  daysUntil: number;
}

const Reminders: React.FC<RemindersProps> = ({ jobs, onUpdateJob }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'upcoming' | 'overdue'>('all');
  const [showAddReminder, setShowAddReminder] = useState(false);
  const [newReminderJob, setNewReminderJob] = useState('');
  const [newReminderType, setNewReminderType] = useState<'followUp' | 'interview'>('followUp');
  const [newReminderDate, setNewReminderDate] = useState('');

  const reminders = useMemo(() => {
    const allReminders: Reminder[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    jobs.forEach(job => {
      // Follow-up reminders
      if (job.followUpDate) {
        const followUpDate = new Date(job.followUpDate);
        followUpDate.setHours(0, 0, 0, 0);
        const daysUntil = Math.ceil((followUpDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        
        allReminders.push({
          id: `${job.id}-followup`,
          type: 'followUp',
          jobId: job.id,
          jobTitle: job.title,
          company: job.company,
          date: job.followUpDate,
          isOverdue: daysUntil < 0,
          daysUntil
        });
      }

      // Interview reminders
      if (job.interviewDate) {
        const interviewDate = new Date(job.interviewDate);
        interviewDate.setHours(0, 0, 0, 0);
        const daysUntil = Math.ceil((interviewDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        
        allReminders.push({
          id: `${job.id}-interview`,
          type: 'interview',
          jobId: job.id,
          jobTitle: job.title,
          company: job.company,
          date: job.interviewDate,
          isOverdue: daysUntil < 0,
          daysUntil
        });
      }
    });

    return allReminders.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [jobs]);

  const filteredReminders = useMemo(() => {
    switch (selectedFilter) {
      case 'upcoming':
        return reminders.filter(r => !r.isOverdue && r.daysUntil >= 0);
      case 'overdue':
        return reminders.filter(r => r.isOverdue);
      default:
        return reminders;
    }
  }, [reminders, selectedFilter]);

  const upcomingCount = reminders.filter(r => !r.isOverdue && r.daysUntil >= 0).length;
  const overdueCount = reminders.filter(r => r.isOverdue).length;
  const todayCount = reminders.filter(r => r.daysUntil === 0).length;

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    
    const job = jobs.find(j => j.id === newReminderJob);
    if (!job) return;

    const updatedJob = {
      ...job,
      [newReminderType === 'followUp' ? 'followUpDate' : 'interviewDate']: newReminderDate
    };

    onUpdateJob(updatedJob);
    
    // Reset form
    setNewReminderJob('');
    setNewReminderDate('');
    setShowAddReminder(false);
  };

  const removeReminder = (reminder: Reminder) => {
    const job = jobs.find(j => j.id === reminder.jobId);
    if (!job) return;

    const updatedJob = {
      ...job,
      [reminder.type === 'followUp' ? 'followUpDate' : 'interviewDate']: undefined
    };

    onUpdateJob(updatedJob);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDaysText = (daysUntil: number) => {
    if (daysUntil === 0) return 'Today';
    if (daysUntil === 1) return 'Tomorrow';
    if (daysUntil === -1) return 'Yesterday';
    if (daysUntil > 0) return `In ${daysUntil} days`;
    return `${Math.abs(daysUntil)} days ago`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Reminders</h1>
        <p className="text-gray-600">Stay on top of your follow-ups and interviews</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Reminders</p>
              <p className="text-3xl font-bold text-gray-900">{reminders.length}</p>
            </div>
            <Bell className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Due Today</p>
              <p className="text-3xl font-bold text-orange-600">{todayCount}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-orange-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Upcoming</p>
              <p className="text-3xl font-bold text-green-600">{upcomingCount}</p>
            </div>
            <Clock className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Overdue</p>
              <p className="text-3xl font-bold text-red-600">{overdueCount}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div className="flex space-x-2">
            {[
              { key: 'all', label: 'All Reminders', count: reminders.length },
              { key: 'upcoming', label: 'Upcoming', count: upcomingCount },
              { key: 'overdue', label: 'Overdue', count: overdueCount }
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setSelectedFilter(key as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedFilter === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>
          
          <button
            onClick={() => setShowAddReminder(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Reminder
          </button>
        </div>
      </div>

      {/* Reminders List */}
      <div className="space-y-4">
        {filteredReminders.map(reminder => (
          <div
            key={reminder.id}
            className={`bg-white rounded-xl p-6 shadow-sm border transition-all hover:shadow-md ${
              reminder.isOverdue 
                ? 'border-red-200 bg-red-50' 
                : reminder.daysUntil === 0 
                  ? 'border-orange-200 bg-orange-50'
                  : 'border-gray-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-lg ${
                  reminder.type === 'interview' 
                    ? 'bg-yellow-100 text-yellow-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {reminder.type === 'interview' ? (
                    <Calendar className="h-5 w-5" />
                  ) : (
                    <Clock className="h-5 w-5" />
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {reminder.type === 'interview' ? 'Interview' : 'Follow-up'} - {reminder.jobTitle}
                  </h3>
                  <p className="text-gray-600">{reminder.company}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <p className="text-sm text-gray-500">
                      {formatDate(reminder.date)}
                    </p>
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                      reminder.isOverdue 
                        ? 'bg-red-100 text-red-700' 
                        : reminder.daysUntil === 0 
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-green-100 text-green-700'
                    }`}>
                      {getDaysText(reminder.daysUntil)}
                    </span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => removeReminder(reminder)}
                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Mark as complete"
              >
                <CheckCircle className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredReminders.length === 0 && (
        <div className="text-center py-12">
          <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {selectedFilter === 'overdue' ? 'No overdue reminders' :
             selectedFilter === 'upcoming' ? 'No upcoming reminders' :
             'No reminders set'}
          </h3>
          <p className="text-gray-600 mb-4">
            {selectedFilter === 'all' ? 'Add reminders to stay on top of your job search activities.' : ''}
          </p>
        </div>
      )}

      {/* Add Reminder Modal */}
      {showAddReminder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Add New Reminder</h3>
            <form onSubmit={handleAddReminder} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Application</label>
                <select
                  value={newReminderJob}
                  onChange={(e) => setNewReminderJob(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select a job...</option>
                  {jobs.map(job => (
                    <option key={job.id} value={job.id}>
                      {job.title} - {job.company}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reminder Type</label>
                <select
                  value={newReminderType}
                  onChange={(e) => setNewReminderType(e.target.value as 'followUp' | 'interview')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="followUp">Follow-up</option>
                  <option value="interview">Interview</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={newReminderDate}
                  onChange={(e) => setNewReminderDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddReminder(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reminders;