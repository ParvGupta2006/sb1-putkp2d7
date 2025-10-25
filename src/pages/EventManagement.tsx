import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Plus, Clock, MapPin, Users, Edit, Trash2, Filter } from 'lucide-react';
import ModalForm from '../components/ModalForm';

const events = [
  {
    id: 1,
    title: 'Tech Talk: AI in Modern World',
    description: 'Join us for an insightful discussion about the role of AI in shaping our future.',
    club: 'Computer Science Society',
    date: '2025-01-20',
    time: '3:00 PM',
    location: 'Auditorium A',
    attendees: 89,
    maxAttendees: 120,
    status: 'Upcoming',
    category: 'Workshop'
  },
  {
    id: 2,
    title: 'Photography Workshop',
    description: 'Learn advanced photography techniques and portfolio building.',
    club: 'Photography Club',
    date: '2025-01-22',
    time: '2:00 PM',
    location: 'Art Building Room 201',
    attendees: 34,
    maxAttendees: 40,
    status: 'Upcoming',
    category: 'Workshop'
  },
  {
    id: 3,
    title: 'Campus Cleanup Drive',
    description: 'Join our environmental initiative to keep the campus clean and green.',
    club: 'Environmental Club',
    date: '2025-01-25',
    time: '9:00 AM',
    location: 'Main Campus Grounds',
    attendees: 67,
    maxAttendees: 100,
    status: 'Upcoming',
    category: 'Service'
  },
  {
    id: 4,
    title: 'Annual Drama Performance',
    description: 'Experience our spectacular annual drama performance featuring talented students.',
    club: 'Drama Society',
    date: '2025-01-15',
    time: '7:00 PM',
    location: 'Main Theater',
    attendees: 156,
    maxAttendees: 200,
    status: 'Completed',
    category: 'Performance'
  },
  {
    id: 5,
    title: 'Business Pitch Competition',
    description: 'Students present their innovative business ideas to industry experts.',
    club: 'Business Club',
    date: '2025-01-30',
    time: '1:00 PM',
    location: 'Conference Hall',
    attendees: 45,
    maxAttendees: 80,
    status: 'Upcoming',
    category: 'Competition'
  },
  {
    id: 6,
    title: 'Winter Sports Tournament',
    description: 'Annual winter sports tournament featuring multiple indoor games.',
    club: 'Sports Committee',
    date: '2025-01-12',
    time: '10:00 AM',
    location: 'Sports Complex',
    attendees: 234,
    maxAttendees: 300,
    status: 'Cancelled',
    category: 'Sports'
  }
];

const EventManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const statuses = ['All', 'Upcoming', 'Completed', 'Cancelled'];
  const categories = ['All', 'Workshop', 'Service', 'Performance', 'Competition', 'Sports'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.club.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || event.status === selectedStatus;
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-emerald-100 text-emerald-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Event Management</h1>
          <p className="mt-2 text-gray-600">Organize and manage all club events</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddModal(true)}
          className="mt-4 sm:mt-0 bg-gradient-to-r from-indigo-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-emerald-700 transition-all duration-200 flex items-center shadow-lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Event
        </motion.button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full py-3 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Search events..."
            />
          </div>
          
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="block w-full py-3 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {statuses.map(status => (
              <option key={status} value={status}>{status} Status</option>
            ))}
          </select>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="block w-full py-3 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category} Category</option>
            ))}
          </select>
        </div>
      </div>

      {/* Events Timeline */}
      <div className="space-y-6">
        {filteredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200"
          >
            <div className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {event.title}
                      </h3>
                      <p className="text-indigo-600 font-medium text-sm">
                        {event.club}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                      {event.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">
                    {event.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center text-gray-500">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-500">
                      <Users className="w-4 h-4 mr-2" />
                      <span className="text-sm">
                        {event.attendees}/{event.maxAttendees} attendees
                      </span>
                      <div className="ml-3 w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-lg transition-colors duration-200">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded-lg transition-colors duration-200">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Event Modal */}
      <ModalForm
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Event"
        fields={[
          { name: 'title', label: 'Event Title', type: 'text', required: true },
          { name: 'description', label: 'Description', type: 'textarea', required: true },
          { name: 'club', label: 'Organizing Club', type: 'text', required: true },
          { name: 'date', label: 'Date', type: 'date', required: true },
          { name: 'time', label: 'Time', type: 'time', required: true },
          { name: 'location', label: 'Location', type: 'text', required: true },
          { name: 'maxAttendees', label: 'Max Attendees', type: 'number', required: true },
          { name: 'category', label: 'Category', type: 'select', options: categories.slice(1), required: true }
        ]}
        onSubmit={(data) => {
          console.log('New event:', data);
          setShowAddModal(false);
        }}
      />
    </div>
  );
};

export default EventManagement;