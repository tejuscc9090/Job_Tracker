import React, { useMemo } from 'react';
import { Job, JobStatus } from '../types/Job';
import { TrendingUp, Target, Clock, Award, Calendar, MapPin, Building } from 'lucide-react';

interface InsightsProps {
  jobs: Job[];
}

interface ChartData {
  label: string;
  value: number;
  color: string;
}

const Insights: React.FC<InsightsProps> = ({ jobs }) => {
  const stats = useMemo(() => {
    const total = jobs.length;
    const applied = jobs.filter(job => job.status === 'Applied').length;
    const interviews = jobs.filter(job => job.status === 'Interview Scheduled').length;
    const offers = jobs.filter(job => job.status === 'Offer Received').length;
    const rejected = jobs.filter(job => job.status === 'Rejected').length;
    
    const successRate = total > 0 ? ((offers / total) * 100) : 0;
    const responseRate = total > 0 ? (((interviews + offers + rejected) / total) * 100) : 0;
    const interviewRate = total > 0 ? ((interviews / total) * 100) : 0;
    
    return {
      total,
      applied,
      interviews,
      offers,
      rejected,
      successRate,
      responseRate,
      interviewRate
    };
  }, [jobs]);

  const statusData: ChartData[] = [
    { label: 'Applied', value: stats.applied, color: '#3b82f6' },
    { label: 'Interview Scheduled', value: stats.interviews, color: '#f59e0b' },
    { label: 'Offer Received', value: stats.offers, color: '#10b981' },
    { label: 'Rejected', value: stats.rejected, color: '#ef4444' },
  ];

  const locationData = useMemo(() => {
    const locations = jobs.reduce((acc, job) => {
      const location = job.location;
      acc[location] = (acc[location] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(locations)
      .map(([location, count]) => ({ label: location, value: count, color: '#6366f1' }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [jobs]);

  const companyData = useMemo(() => {
    const companies = jobs.reduce((acc, job) => {
      const company = job.company;
      acc[company] = (acc[company] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(companies)
      .map(([company, count]) => ({ label: company, value: count, color: '#8b5cf6' }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [jobs]);

  const monthlyData = useMemo(() => {
    const months = jobs.reduce((acc, job) => {
      const date = new Date(job.dateApplied);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      acc[monthKey] = (acc[monthKey] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const sortedMonths = Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6);

    return sortedMonths.map(([month, count]) => ({
      label: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      value: count,
      color: '#06b6d4'
    }));
  }, [jobs]);

  const PieChart = ({ data, title }: { data: ChartData[]; title: string }) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let cumulativePercentage = 0;

    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
        <div className="flex items-center justify-center">
          <div className="relative w-48 h-48">
            <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
              {data.map((item, index) => {
                const percentage = total > 0 ? (item.value / total) * 100 : 0;
                const strokeDasharray = `${percentage} ${100 - percentage}`;
                const strokeDashoffset = -cumulativePercentage;
                cumulativePercentage += percentage;
                
                return (
                  <circle
                    key={index}
                    cx="50"
                    cy="50"
                    r="15.915"
                    fill="transparent"
                    stroke={item.color}
                    strokeWidth="8"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-300"
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{total}</div>
                <div className="text-xs text-gray-500">Total</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center">
                <div
                  className="w-3 h-3 rounded-full mr-3"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-700">{item.label}</span>
              </div>
              <div className="text-sm font-medium text-gray-900">
                {item.value} ({total > 0 ? Math.round((item.value / total) * 100) : 0}%)
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const BarChart = ({ data, title }: { data: ChartData[]; title: string }) => {
    const maxValue = Math.max(...data.map(item => item.value));

    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={index} className="flex items-center">
              <div className="w-24 text-sm text-gray-700 text-right mr-4 truncate">
                {item.label}
              </div>
              <div className="flex-1">
                <div className="flex items-center">
                  <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                    <div
                      className="h-6 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                      style={{
                        width: maxValue > 0 ? `${(item.value / maxValue) * 100}%` : '0%',
                        backgroundColor: item.color
                      }}
                    >
                      <span className="text-white text-xs font-medium">
                        {item.value}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Insights & Analytics</h1>
        <p className="text-gray-600">Analyze your job search performance and trends</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Success Rate</p>
              <p className="text-3xl font-bold text-green-600">{stats.successRate.toFixed(1)}%</p>
              <p className="text-xs text-gray-500 mt-1">Offers / Applications</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Award className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Response Rate</p>
              <p className="text-3xl font-bold text-blue-600">{stats.responseRate.toFixed(1)}%</p>
              <p className="text-xs text-gray-500 mt-1">Companies Responded</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Interview Rate</p>
              <p className="text-3xl font-bold text-yellow-600">{stats.interviewRate.toFixed(1)}%</p>
              <p className="text-xs text-gray-500 mt-1">Interviews Scheduled</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Target className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Avg. Time</p>
              <p className="text-3xl font-bold text-purple-600">
                {jobs.length > 0 ? Math.round(
                  jobs.reduce((sum, job) => {
                    const daysSinceApplied = Math.floor(
                      (new Date().getTime() - new Date(job.dateApplied).getTime()) / (1000 * 60 * 60 * 24)
                    );
                    return sum + daysSinceApplied;
                  }, 0) / jobs.length
                ) : 0}d
              </p>
              <p className="text-xs text-gray-500 mt-1">Since Application</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <PieChart data={statusData} title="Application Status Distribution" />
        <BarChart data={monthlyData} title="Applications by Month" />
        <BarChart data={locationData} title="Top Locations" />
        <BarChart data={companyData} title="Applications by Company" />
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Insights</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-blue-100 p-2 rounded-lg mr-4">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Application Velocity</p>
                <p className="text-sm text-gray-600">
                  You've applied to {jobs.length} positions
                  {jobs.length > 0 && ` with an average of ${(jobs.length / Math.max(1, 
                    Math.ceil((new Date().getTime() - Math.min(...jobs.map(j => new Date(j.dateApplied).getTime()))) / (1000 * 60 * 60 * 24 * 7))
                  )).toFixed(1)} applications per week`}
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-green-100 p-2 rounded-lg mr-4">
                <Target className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Conversion Funnel</p>
                <p className="text-sm text-gray-600">
                  From {stats.total} applications → {stats.interviews} interviews → {stats.offers} offers
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-yellow-100 p-2 rounded-lg mr-4">
                <Calendar className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Peak Activity</p>
                <p className="text-sm text-gray-600">
                  Most applications submitted in {
                    monthlyData.length > 0 
                      ? monthlyData.reduce((max, current) => current.value > max.value ? current : max).label
                      : 'N/A'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Recommendations</h3>
          <div className="space-y-4">
            {stats.responseRate < 20 && (
              <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                <p className="font-medium text-red-900">Low Response Rate</p>
                <p className="text-sm text-red-700">
                  Consider tailoring your applications more specifically to each role
                </p>
              </div>
            )}
            
            {stats.interviewRate < 10 && stats.total > 5 && (
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                <p className="font-medium text-orange-900">Few Interviews</p>
                <p className="text-sm text-orange-700">
                  Review your resume and cover letter to better highlight relevant skills
                </p>
              </div>
            )}
            
            {stats.successRate > 0 && stats.successRate < 5 && stats.total > 10 && (
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <p className="font-medium text-blue-900">Interview Performance</p>
                <p className="text-sm text-blue-700">
                  Consider practicing interview skills and researching companies more thoroughly
                </p>
              </div>
            )}
            
            {stats.successRate >= 15 && (
              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <p className="font-medium text-green-900">Great Success Rate!</p>
                <p className="text-sm text-green-700">
                  You're performing well. Keep up the current strategy!
                </p>
              </div>
            )}

            {jobs.length < 5 && (
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                <p className="font-medium text-gray-900">Build Your Pipeline</p>
                <p className="text-sm text-gray-700">
                  Add more job applications to get better insights and increase your opportunities
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {jobs.length === 0 && (
        <div className="text-center py-12">
          <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No data to analyze</h3>
          <p className="text-gray-600">Add some job applications to see insights and analytics.</p>
        </div>
      )}
    </div>
  );
};

export default Insights;