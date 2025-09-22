import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, MapPin, Calendar, DollarSign, Star, Globe } from 'lucide-react';

export const Analytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const periods = [
    { id: 'week', label: 'Last 7 Days' },
    { id: 'month', label: 'This Month' },
    { id: 'quarter', label: 'This Quarter' },
    { id: 'year', label: 'This Year' },
  ];

  const stats = {
    totalVisitors: { value: '45,678', change: '+12.5%', trend: 'up' },
    bookings: { value: '2,347', change: '+8.2%', trend: 'up' },
    revenue: { value: '₹18.4L', change: '+15.3%', trend: 'up' },
    satisfaction: { value: '4.7', change: '+0.2', trend: 'up' },
  };

  const topDestinations = [
    { name: 'Hundru Falls', visitors: 8456, revenue: '₹3.2L', growth: '+18%' },
    { name: 'Netarhat Hill Station', visitors: 6789, revenue: '₹2.8L', growth: '+22%' },
    { name: 'Betla National Park', visitors: 5432, revenue: '₹2.1L', growth: '+15%' },
    { name: 'Deoghar Temple', visitors: 4567, revenue: '₹1.9L', growth: '+12%' },
    { name: 'Tribal Villages', visitors: 3456, revenue: '₹1.4L', growth: '+25%' },
  ];

  const monthlyData = [
    { month: 'Jan', visitors: 3200, revenue: 12.5 },
    { month: 'Feb', visitors: 3800, revenue: 14.2 },
    { month: 'Mar', visitors: 4200, revenue: 16.8 },
    { month: 'Apr', visitors: 3900, revenue: 15.6 },
    { month: 'May', visitors: 4500, revenue: 18.2 },
    { month: 'Jun', visitors: 5200, revenue: 21.4 },
    { month: 'Jul', visitors: 4800, revenue: 19.8 },
    { month: 'Aug', visitors: 5100, revenue: 20.6 },
    { month: 'Sep', visitors: 4700, revenue: 18.9 },
    { month: 'Oct', visitors: 5400, revenue: 22.1 },
    { month: 'Nov', visitors: 4900, revenue: 19.7 },
    { month: 'Dec', visitors: 4600, revenue: 18.4 },
  ];

  const demographics = [
    { segment: 'Domestic Tourists', percentage: 68, count: '31,081' },
    { segment: 'International Visitors', percentage: 22, count: '10,049' },
    { segment: 'Local Day Visitors', percentage: 10, count: '4,568' },
  ];

  return (
    <div className="py-20 px-4 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <BarChart3 className="h-10 w-10 text-purple-600" />
              Tourism Analytics Dashboard
            </h2>
            <p className="text-xl text-gray-600">
              Real-time insights into Jharkhand's tourism performance and trends
            </p>
          </div>
          
          <div className="flex space-x-2">
            {periods.map(period => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedPeriod === period.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-purple-50'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className={`flex items-center space-x-1 text-sm ${stats.totalVisitors.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                <TrendingUp className="h-4 w-4" />
                <span>{stats.totalVisitors.change}</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.totalVisitors.value}</h3>
            <p className="text-gray-600">Total Visitors</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <Calendar className="h-6 w-6 text-emerald-600" />
              </div>
              <div className={`flex items-center space-x-1 text-sm ${stats.bookings.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                <TrendingUp className="h-4 w-4" />
                <span>{stats.bookings.change}</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.bookings.value}</h3>
            <p className="text-gray-600">Total Bookings</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-xl">
                <DollarSign className="h-6 w-6 text-yellow-600" />
              </div>
              <div className={`flex items-center space-x-1 text-sm ${stats.revenue.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                <TrendingUp className="h-4 w-4" />
                <span>{stats.revenue.change}</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.revenue.value}</h3>
            <p className="text-gray-600">Tourism Revenue</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Star className="h-6 w-6 text-purple-600" />
              </div>
              <div className={`flex items-center space-x-1 text-sm ${stats.satisfaction.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                <TrendingUp className="h-4 w-4" />
                <span>{stats.satisfaction.change}</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.satisfaction.value}/5</h3>
            <p className="text-gray-600">Satisfaction Score</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Visitor Trends Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Monthly Visitor Trends</h3>
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 text-sm font-medium text-gray-600">{data.month}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 relative">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full"
                      style={{ width: `${(data.visitors / 5400) * 100}%` }}
                    />
                  </div>
                  <div className="text-sm font-medium text-gray-900 w-16">{data.visitors.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Destinations */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Top Destinations</h3>
            <div className="space-y-4">
              {topDestinations.map((dest, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{dest.name}</h4>
                      <p className="text-sm text-gray-600">{dest.visitors.toLocaleString()} visitors</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{dest.revenue}</p>
                    <p className="text-sm text-green-600">{dest.growth}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Demographics and Additional Insights */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Visitor Demographics */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Visitor Demographics
            </h3>
            <div className="space-y-4">
              {demographics.map((demo, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">{demo.segment}</span>
                    <span className="text-sm font-bold text-gray-900">{demo.percentage}%</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-blue-500 h-2 rounded-full"
                      style={{ width: `${demo.percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">{demo.count} visitors</p>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Channels */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Booking Channels</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="font-medium text-gray-700">Mobile App</span>
                <span className="font-bold text-blue-600">42%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                <span className="font-medium text-gray-700">Website</span>
                <span className="font-bold text-emerald-600">35%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                <span className="font-medium text-gray-700">Local Guides</span>
                <span className="font-bold text-yellow-600">23%</span>
              </div>
            </div>
          </div>

          {/* Key Insights */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Insights</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded">
                <p className="text-sm font-medium text-green-800">Peak Season</p>
                <p className="text-xs text-green-600">October-March shows 40% higher bookings</p>
              </div>
              <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                <p className="text-sm font-medium text-blue-800">Popular Activity</p>
                <p className="text-xs text-blue-600">Cultural experiences most requested</p>
              </div>
              <div className="p-4 bg-purple-50 border-l-4 border-purple-400 rounded">
                <p className="text-sm font-medium text-purple-800">Growth Opportunity</p>
                <p className="text-xs text-purple-600">International market potential identified</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Items */}
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Recommended Actions</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">Marketing Focus</h4>
              <p className="text-sm opacity-90">Increase promotion during off-peak months</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">Infrastructure</h4>
              <p className="text-sm opacity-90">Improve accessibility to top destinations</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">Digital Presence</h4>
              <p className="text-sm opacity-90">Enhance mobile app user experience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};