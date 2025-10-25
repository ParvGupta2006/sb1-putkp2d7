import React from 'react';
import { motion } from 'framer-motion';
import { Download, TrendingUp, Users, Calendar, Building2, BarChart3 } from 'lucide-react';

const Reports: React.FC = () => {
  const stats = [
    { label: 'Total Clubs', value: 24, change: '+15%', trend: 'up' },
    { label: 'Active Members', value: 1245, change: '+8.2%', trend: 'up' },
    { label: 'Events This Month', value: 18, change: '+22%', trend: 'up' },
    { label: 'Average Attendance', value: '78%', change: '+3.1%', trend: 'up' }
  ];

  const clubData = [
    { name: 'Computer Science Society', members: 89, events: 12, engagement: 92 },
    { name: 'Photography Club', members: 56, events: 8, engagement: 85 },
    { name: 'Environmental Club', members: 34, events: 6, engagement: 78 },
    { name: 'Drama Society', members: 28, events: 4, engagement: 88 },
    { name: 'Business Club', members: 67, events: 10, engagement: 81 },
    { name: 'Sports Committee', members: 123, events: 15, engagement: 76 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="mt-2 text-gray-600">Comprehensive insights into club activities and member engagement</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 sm:mt-0 bg-gradient-to-r from-indigo-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-emerald-700 transition-all duration-200 flex items-center shadow-lg"
        >
          <Download className="w-5 h-5 mr-2" />
          Export Report
        </motion.button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-indigo-600" />
              </div>
              <span className="text-emerald-600 text-sm font-medium">{stat.change}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-gray-600 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Membership Growth Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Membership Growth</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <div className="h-64 bg-gradient-to-t from-indigo-50 to-transparent rounded-lg flex items-end justify-center">
            <div className="text-gray-500 text-center">
              <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p>Chart visualization would be implemented with a charting library like Recharts or Chart.js</p>
            </div>
          </div>
        </motion.div>

        {/* Event Participation Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Event Participation</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="h-64 bg-gradient-to-t from-emerald-50 to-transparent rounded-lg flex items-end justify-center">
            <div className="text-gray-500 text-center">
              <Calendar className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p>Event participation trends would be displayed here with interactive charts</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Club Performance Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Club Performance Overview</h3>
          <p className="text-gray-600 text-sm mt-1">Detailed metrics for each club</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Club Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Members
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Events
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Engagement
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {clubData.map((club, index) => (
                <motion.tr
                  key={club.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.05 }}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                        <Building2 className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div className="text-sm font-medium text-gray-900">{club.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{club.members}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{club.events}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: `${club.engagement}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-900">{club.engagement}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      club.engagement >= 85
                        ? 'bg-emerald-100 text-emerald-800'
                        : club.engagement >= 75
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {club.engagement >= 85 ? 'Excellent' : club.engagement >= 75 ? 'Good' : 'Needs Improvement'}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Reports;