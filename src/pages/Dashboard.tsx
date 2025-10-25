import React from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, Megaphone, Bell, TrendingUp, Plus, Eye, MapPin } from 'lucide-react';

interface DashboardProps {
  user: any;
}

const stats = [
  { id: 1, name: 'Total Members', value: '45', change: '+5', changeType: 'positive', icon: Users },
  { id: 2, name: 'Upcoming Meetings', value: '3', change: '+1', changeType: 'positive', icon: Calendar },
  { id: 3, name: 'Active Events', value: '2', change: '0', changeType: 'neutral', icon: Calendar },
  { id: 4, name: 'Announcements', value: '8', change: '+2', changeType: 'positive', icon: Megaphone },
];

const recentActivities = [
  { id: 1, type: 'member', message: 'John Smith joined the club', time: '2 hours ago', icon: Users },
  { id: 2, type: 'meeting', message: 'Weekly meeting scheduled for tomorrow', time: '4 hours ago', icon: Calendar },
  { id: 3, type: 'announcement', message: 'New club rules posted', time: '1 day ago', icon: Megaphone },
  { id: 4, type: 'event', message: 'Tech workshop completed successfully', time: '2 days ago', icon: Calendar },
];

const upcomingMeetings = [
  { id: 1, title: 'Weekly Team Meeting', date: '2025-01-20', time: '3:00 PM', location: 'Conference Room A' },
  { id: 2, title: 'Project Planning Session', date: '2025-01-22', time: '2:00 PM', location: 'Lab 101' },
  { id: 3, title: 'Monthly Review', date: '2025-01-25', time: '4:00 PM', location: 'Main Hall' },
];

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-2xl p-8 text-white"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-indigo-100 text-lg">
              Ready to manage your club today?
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-xl font-medium hover:bg-white/30 transition-all duration-200"
            >
              Quick Actions
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-emerald-600' : 
                    stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-500'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">this week</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <div className="p-6 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activities</h3>
              <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm flex items-center">
                <Eye className="w-4 h-4 mr-1" />
                View All
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-indigo-50 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
                  <activity.icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 dark:text-white">{activity.message}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Meetings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <div className="p-6 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Upcoming Meetings</h3>
              <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm flex items-center">
                <Plus className="w-4 h-4 mr-1" />
                Schedule
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {upcomingMeetings.map((meeting) => (
              <div key={meeting.id} className="border-l-4 border-indigo-500 pl-4 py-3">
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">{meeting.title}</h4>
                <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {meeting.date} at {meeting.time}
                  </span>
                  <span className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {meeting.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;