import { useState } from 'react';
import { Search, Plus, Users, BookOpen, Clock, MoreVertical } from 'lucide-react';

interface Course {
  id: string;
  name: string;
  code: string;
  instructor: string;
  enrolled: number;
  capacity: number;
  duration: string;
  credits: number;
  avgPerformance: number;
  status: 'active' | 'upcoming' | 'completed';
}

const mockCourses: Course[] = [
  {
    id: '1',
    name: 'Advanced Mathematics',
    code: 'MATH301',
    instructor: 'Dr. Sarah Johnson',
    enrolled: 180,
    capacity: 200,
    duration: '16 weeks',
    credits: 4,
    avgPerformance: 82,
    status: 'active'
  },
  {
    id: '2',
    name: 'Physics II',
    code: 'PHY202',
    instructor: 'Prof. Michael Chen',
    enrolled: 150,
    capacity: 180,
    duration: '16 weeks',
    credits: 4,
    avgPerformance: 78,
    status: 'active'
  },
  {
    id: '3',
    name: 'Organic Chemistry',
    code: 'CHEM301',
    instructor: 'Dr. Emily Brown',
    enrolled: 130,
    capacity: 150,
    duration: '16 weeks',
    credits: 4,
    avgPerformance: 80,
    status: 'active'
  },
  {
    id: '4',
    name: 'English Literature',
    code: 'ENG201',
    instructor: 'Prof. James Wilson',
    enrolled: 140,
    capacity: 160,
    duration: '14 weeks',
    credits: 3,
    avgPerformance: 85,
    status: 'active'
  },
  {
    id: '5',
    name: 'Computer Science',
    code: 'CS401',
    instructor: 'Dr. Lisa Anderson',
    enrolled: 150,
    capacity: 160,
    duration: '16 weeks',
    credits: 4,
    avgPerformance: 88,
    status: 'active'
  },
  {
    id: '6',
    name: 'Data Science Fundamentals',
    code: 'DS101',
    instructor: 'Prof. David Lee',
    enrolled: 0,
    capacity: 120,
    duration: '12 weeks',
    credits: 3,
    avgPerformance: 0,
    status: 'upcoming'
  },
];

export function AdminCourses() {
  const [courses] = useState<Course[]>(mockCourses);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="backdrop-blur-md bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/20 rounded-3xl p-8">
        <h1 className="text-3xl sm:text-4xl text-gray-900 mb-2">Course Management</h1>
        <p className="text-gray-600">Create and manage all courses and curriculum</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <StatCard label="Total Courses" value="24" gradient="from-purple-500 to-pink-500" />
        <StatCard label="Active Courses" value="18" gradient="from-blue-500 to-purple-500" />
        <StatCard label="Total Students" value="750" gradient="from-pink-500 to-rose-500" />
        <StatCard label="Avg. Capacity" value="82%" gradient="from-emerald-500 to-teal-500" />
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/20 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            placeholder="Search courses..."
          />
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl hover:scale-105 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Course
        </button>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {/* Add Course Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="backdrop-blur-md bg-white/90 border border-white/20 rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl text-gray-900 mb-6">Add New Course</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Course Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Introduction to AI"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Course Code</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="AI101"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Instructor</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Dr. John Smith"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Credits</label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="4"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Capacity</label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="150"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Duration</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="16 weeks"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-700 hover:bg-white/70 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowAddModal(false);
                  }}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl transition-all"
                >
                  Add Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, gradient }: {
  label: string;
  value: string;
  gradient: string;
}) {
  return (
    <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
      <p className="text-sm text-gray-600 mb-2">{label}</p>
      <p className={`text-3xl bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
        {value}
      </p>
    </div>
  );
}

function CourseCard({ course }: { course: Course }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-100 text-emerald-700';
      case 'upcoming':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const enrollmentPercentage = (course.enrolled / course.capacity) * 100;

  return (
    <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6 hover:shadow-xl transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg text-gray-900">{course.name}</h3>
          </div>
          <p className="text-sm text-gray-600">{course.code}</p>
        </div>
        <button className="p-2 rounded-lg hover:bg-white/50 transition-all">
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Users className="w-4 h-4" />
          <span>{course.instructor}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Clock className="w-4 h-4" />
          <span>{course.duration} • {course.credits} Credits</span>
        </div>
      </div>

      {/* Enrollment Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Enrollment</span>
          <span>{course.enrolled}/{course.capacity}</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full ${
              enrollmentPercentage >= 90 ? 'bg-red-500' : 
              enrollmentPercentage >= 75 ? 'bg-yellow-500' : 
              'bg-emerald-500'
            } transition-all duration-500`}
            style={{ width: `${enrollmentPercentage}%` }}
          />
        </div>
      </div>

      {/* Performance & Status */}
      <div className="flex items-center justify-between pt-4 border-t border-white/20">
        {course.status === 'active' && (
          <div>
            <p className="text-xs text-gray-600">Avg. Performance</p>
            <p className="text-lg text-gray-900">{course.avgPerformance}%</p>
          </div>
        )}
        <span className={`px-3 py-1 rounded-full text-xs ml-auto ${getStatusColor(course.status)}`}>
          {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
        </span>
      </div>
    </div>
  );
}
