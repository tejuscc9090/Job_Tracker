import React, { useState } from 'react';
import { Job, JobStatus } from '../types/Job';
import { Save, Plus } from 'lucide-react';

interface AddJobFormProps {
  onAddJob: (job: Omit<Job, 'id'>) => void;
  onSuccess: () => void;
}

const AddJobForm: React.FC<AddJobFormProps> = ({ onAddJob, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    applicationLink: '',
    status: 'Applied' as JobStatus,
    notes: '',
    dateApplied: new Date().toISOString().split('T')[0],
    followUpDate: '',
    interviewDate: '',
    salary: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Job title is required';
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.applicationLink.trim()) newErrors.applicationLink = 'Application link is required';
    if (!formData.dateApplied) newErrors.dateApplied = 'Application date is required';

    // Validate URLs
    if (formData.applicationLink && !isValidUrl(formData.applicationLink)) {
      newErrors.applicationLink = 'Please enter a valid URL';
    }

    // Validate dates
    if (formData.followUpDate && new Date(formData.followUpDate) < new Date(formData.dateApplied)) {
      newErrors.followUpDate = 'Follow-up date cannot be before application date';
    }

    if (formData.interviewDate && new Date(formData.interviewDate) < new Date(formData.dateApplied)) {
      newErrors.interviewDate = 'Interview date cannot be before application date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const jobData: Omit<Job, 'id'> = {
      ...formData,
      followUpDate: formData.followUpDate || undefined,
      interviewDate: formData.interviewDate || undefined,
      salary: formData.salary || undefined
    };

    onAddJob(jobData);
    onSuccess();
    
    // Reset form
    setFormData({
      title: '',
      company: '',
      location: '',
      applicationLink: '',
      status: 'Applied',
      notes: '',
      dateApplied: new Date().toISOString().split('T')[0],
      followUpDate: '',
      interviewDate: '',
      salary: ''
    });
    setErrors({});
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Add New Job Application</h1>
        <p className="text-gray-600">Fill in the details of your new job application</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Job Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Job Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.title ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="e.g., Senior Frontend Developer"
            />
            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
          </div>

          {/* Company */}
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
              Company *
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.company ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="e.g., TechCorp Inc."
            />
            {errors.company && <p className="mt-1 text-sm text-red-600">{errors.company}</p>}
          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
              Location *
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.location ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="e.g., San Francisco, CA or Remote"
            />
            {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
          </div>

          {/* Status */}
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
              Application Status
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Applied">Applied</option>
              <option value="Interview Scheduled">Interview Scheduled</option>
              <option value="Offer Received">Offer Received</option>
              <option value="Rejected">Rejected</option>
              <option value="Withdrawn">Withdrawn</option>
            </select>
          </div>

          {/* Application Link */}
          <div className="md:col-span-2">
            <label htmlFor="applicationLink" className="block text-sm font-medium text-gray-700 mb-2">
              Application Link *
            </label>
            <input
              type="url"
              id="applicationLink"
              name="applicationLink"
              value={formData.applicationLink}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.applicationLink ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="https://company.com/jobs/position"
            />
            {errors.applicationLink && <p className="mt-1 text-sm text-red-600">{errors.applicationLink}</p>}
          </div>

          {/* Date Applied */}
          <div>
            <label htmlFor="dateApplied" className="block text-sm font-medium text-gray-700 mb-2">
              Date Applied *
            </label>
            <input
              type="date"
              id="dateApplied"
              name="dateApplied"
              value={formData.dateApplied}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.dateApplied ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.dateApplied && <p className="mt-1 text-sm text-red-600">{errors.dateApplied}</p>}
          </div>

          {/* Salary */}
          <div>
            <label htmlFor="salary" className="block text-sm font-medium text-gray-700 mb-2">
              Salary Range (Optional)
            </label>
            <input
              type="text"
              id="salary"
              name="salary"
              value={formData.salary}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., $80,000 - $120,000"
            />
          </div>

          {/* Follow-up Date */}
          <div>
            <label htmlFor="followUpDate" className="block text-sm font-medium text-gray-700 mb-2">
              Follow-up Date (Optional)
            </label>
            <input
              type="date"
              id="followUpDate"
              name="followUpDate"
              value={formData.followUpDate}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.followUpDate ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.followUpDate && <p className="mt-1 text-sm text-red-600">{errors.followUpDate}</p>}
          </div>

          {/* Interview Date */}
          <div>
            <label htmlFor="interviewDate" className="block text-sm font-medium text-gray-700 mb-2">
              Interview Date (Optional)
            </label>
            <input
              type="date"
              id="interviewDate"
              name="interviewDate"
              value={formData.interviewDate}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                errors.interviewDate ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.interviewDate && <p className="mt-1 text-sm text-red-600">{errors.interviewDate}</p>}
          </div>

          {/* Notes */}
          <div className="md:col-span-2">
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Notes (Optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              value={formData.notes}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Add any additional notes about the position, company, or application process..."
            />
          </div>
        </div>

        <div className="flex justify-end space-x-4 mt-8">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Job Application
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddJobForm;