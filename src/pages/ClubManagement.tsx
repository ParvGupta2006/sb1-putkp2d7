import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Eye, Users, Edit, Trash2, Calendar } from 'lucide-react';
import ModalForm from '../components/ModalForm';

const clubs = [
  {
    id: 1,
    name: 'Computer Science Society',
    description: 'Promoting technology and programming skills among students',
    members: 89,
    events: 12,
    status: 'Active',
    founded: '2020',
    category: 'Academic',
    color: 'bg-blue-500'
  },
  {
    id: 2,
    name: 'Photography Club',
    description: 'Capturing moments and developing artistic vision',
    members: 56,
    events: 8,
    status: 'Active',
    founded: '2019',
    category: 'Arts',
    color: 'bg-purple-500'
  },
  {
    id: 3,
    name: 'Environmental Club',
    description: 'Working towards a sustainable and green campus',
    members: 34,
    events: 6,
    status: 'Active',
    founded: '2021',
    category: 'Service',
    color: 'bg-green-500'
  },
  {
    id: 4,
    name: 'Drama Society',
    description: 'Exploring theatrical arts and performance',
    members: 28,
    events: 4,
    status: 'Active',
    founded: '2018',
    category: 'Arts',
    color: 'bg-pink-500'
  },
  {
    id: 5,
    name: 'Business Club',
    description: 'Developing entrepreneurship and business skills',
    members: 67,
    events: 10,
    status: 'Active',
    founded: '2020',
    category: 'Academic',
    color: 'bg-orange-500'
  },
  {
    id: 6,
    name: 'Sports Committee',
    description: 'Organizing sports events and promoting fitness',
    members: 123,
    events: 15,
    status: 'Active',
    founded: '2017',
    category: 'Sports',
    color: 'bg-red-500'
  }
];

const ClubManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = ['All', 'Academic', 'Arts', 'Service', 'Sports'];

  const filteredClubs = clubs.filter(club => {
    const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         club.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || club.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Club Management</h1>
          <p className="mt-2 text-gray-600">Manage all student clubs and organizations</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddModal(true)}
          className="mt-4 sm:mt-0 bg-gradient-to-r from-indigo-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-emerald-700 transition-all duration-200 flex items-center shadow-lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Club
        </motion.button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Search clubs..."
            />
          </div>
          
          <div className="flex space-x-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClubs.map((club, index) => (
          <motion.div
            key={club.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-200 group"
          >
            <div className={`h-32 ${club.color} relative`}>
              <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-white/90 text-gray-700 text-xs font-medium rounded-full">
                  {club.category}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">{club.name}</h3>
                <p className="text-white/80 text-sm">Founded {club.founded}</p>
              </div>
            </div>
            
            <div className="p-6">
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{club.description}</p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-gray-500">
                    <Users className="w-4 h-4 mr-1" />
                    <span className="text-sm">{club.members}</span>
                  </div>
                  <div className="flex items-center text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="text-sm">{club.events}</span>
                  </div>
                </div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">
                  {club.status}
                </span>
              </div>
              
              <div className="flex space-x-2">
                <button className="flex-1 bg-indigo-50 text-indigo-600 py-2 px-3 rounded-lg font-medium hover:bg-indigo-100 transition-colors duration-200 flex items-center justify-center">
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </button>
                <button className="bg-gray-50 text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="bg-red-50 text-red-600 p-2 rounded-lg hover:bg-red-100 transition-colors duration-200">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Club Modal */}
      <ModalForm
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Club"
        fields={[
          { name: 'name', label: 'Club Name', type: 'text', required: true },
          { name: 'description', label: 'Description', type: 'textarea', required: true },
          { name: 'category', label: 'Category', type: 'select', options: categories.slice(1), required: true },
          { name: 'founded', label: 'Founded Year', type: 'number', required: true }
        ]}
        onSubmit={(data) => {
          console.log('New club:', data);
          setShowAddModal(false);
        }}
      />
    </div>
  );
};

export default ClubManagement;