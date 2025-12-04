import { useState } from 'react';
import { Search, Plus, Mail, Phone, TrendingUp, MoreVertical, Filter } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  enrollmentDate: string;
  courses: number;
  avgMarks: number;
  attendance: number;
  status: 'active' | 'inactive';
}

const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Alex Thompson',
    email: 'alex.thompson@email.com',
    phone: '+1 234-567-8901',
    enrollmentDate: '2024-01-15',
    courses: 5,
    avgMarks: 87,
    attendance: 95,
    status: 'active'
  },
  {
    id: '2',
    name: 'Emma Davis',
    email: 'emma.davis@email.com',
    phone: '+1 234-567-8902',
    enrollmentDate: '2024-01-18',
    courses: 4,
    avgMarks: 92,
    attendance: 98,
    status: 'active'
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 234-567-8903',
    enrollmentDate: '2024-02-01',
    courses: 6,
    avgMarks: 78,
    attendance: 88,
    status: 'active'
  },
  {
    id: '4',
    name: 'Sophia Martinez',
    email: 'sophia.martinez@email.com',
    phone: '+1 234-567-8904',
    enrollmentDate: '2024-02-05',
    courses: 5,
    avgMarks: 85,
    attendance: 92,
    status: 'active'
  },
  {
    id: '5',
    name: 'James Wilson',
    email: 'james.wilson@email.com',
    phone: '+1 234-567-8905',
    enrollmentDate: '2024-02-10',
    courses: 4,
    avgMarks: 73,
    attendance: 82,
    status: 'active'
  },
  {
    id: '6',
    name: 'Olivia Brown',
    email: 'olivia.brown@email.com',
    phone: '+1 234-567-8906',
    enrollmentDate: '2024-02-15',
    courses: 5,
    avgMarks: 90,
    attendance: 96,
    status: 'active'
  },
];

export function AdminStudents() {
  const [students] = useState<Student[]>(mockStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="backdrop-blur-md bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/20 rounded-3xl p-8">
        <h1 className="text-3xl sm:text-4xl text-gray-900 mb-2">Student Management</h1>
        <p className="text-gray-600">Manage and monitor all registered students</p>
      </div>

      {/* Search and Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/20 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            placeholder="Search students by name or email..."
          />
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/20 text-gray-700 hover:bg-white/70 transition-all">
          <Filter className="w-5 h-5" />
          Filter
        </button>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl hover:scale-105 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Student
        </button>
      </div>

      {/* Students Table - Desktop */}
      <div className="hidden lg:block backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/30 border-b border-white/20">
              <tr>
                <th className="px-6 py-4 text-left text-sm text-gray-700">Student</th>
                <th className="px-6 py-4 text-left text-sm text-gray-700">Contact</th>
                <th className="px-6 py-4 text-left text-sm text-gray-700">Enrollment</th>
                <th className="px-6 py-4 text-left text-sm text-gray-700">Courses</th>
                <th className="px-6 py-4 text-left text-sm text-gray-700">Avg. Marks</th>
                <th className="px-6 py-4 text-left text-sm text-gray-700">Attendance</th>
                <th className="px-6 py-4 text-left text-sm text-gray-700">Status</th>
                <th className="px-6 py-4 text-left text-sm text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => (
                <tr key={student.id} className={`border-b border-white/10 hover:bg-white/20 transition-all ${index % 2 === 0 ? 'bg-white/5' : ''}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-600">ID: {student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Mail className="w-4 h-4" />
                        {student.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        {student.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-700">{new Date(student.enrollmentDate).toLocaleDateString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900">{student.courses}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <p className="text-gray-900">{student.avgMarks}%</p>
                      {student.avgMarks >= 85 && <TrendingUp className="w-4 h-4 text-emerald-600" />}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden max-w-[80px]">
                        <div 
                          className={`h-full ${student.attendance >= 90 ? 'bg-emerald-500' : student.attendance >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${student.attendance}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-700">{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      student.status === 'active' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 rounded-lg hover:bg-white/50 transition-all">
                      <MoreVertical className="w-5 h-5 text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Students Cards - Mobile */}
      <div className="lg:hidden space-y-4">
        {filteredStudents.map((student) => (
          <div key={student.id} className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <p className="text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-600">ID: {student.id}</p>
                </div>
              </div>
              <button className="p-2 rounded-lg hover:bg-white/50 transition-all">
                <MoreVertical className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Mail className="w-4 h-4" />
                {student.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Phone className="w-4 h-4" />
                {student.phone}
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Courses</p>
                  <p className="text-lg text-gray-900">{student.courses}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Avg. Marks</p>
                  <p className="text-lg text-gray-900">{student.avgMarks}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Attendance</p>
                  <p className="text-lg text-gray-900">{student.attendance}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Status</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                    student.status === 'active' 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="backdrop-blur-md bg-white/90 border border-white/20 rounded-3xl p-8 max-w-md w-full">
            <h2 className="text-2xl text-gray-900 mb-6">Add New Student</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="john@email.com"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="+1 234-567-8900"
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
                  Add Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
