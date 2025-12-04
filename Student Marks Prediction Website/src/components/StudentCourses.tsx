import { BookOpen, Clock, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';

interface Course {
  id: string;
  name: string;
  code: string;
  instructor: string;
  attendance: number;
  assignments: number;
  currentMarks: number;
  predictedMarks: number;
  credits: number;
  status: 'excellent' | 'good' | 'needs-improvement';
}

const courses: Course[] = [
  {
    id: '1',
    name: 'Advanced Mathematics',
    code: 'MATH301',
    instructor: 'Dr. Sarah Johnson',
    attendance: 95,
    assignments: 8,
    currentMarks: 85,
    predictedMarks: 87,
    credits: 4,
    status: 'excellent'
  },
  {
    id: '2',
    name: 'Physics II',
    code: 'PHY202',
    instructor: 'Prof. Michael Chen',
    attendance: 88,
    assignments: 6,
    currentMarks: 78,
    predictedMarks: 80,
    credits: 4,
    status: 'good'
  },
  {
    id: '3',
    name: 'Organic Chemistry',
    code: 'CHEM301',
    instructor: 'Dr. Emily Brown',
    attendance: 92,
    assignments: 7,
    currentMarks: 82,
    predictedMarks: 84,
    credits: 4,
    status: 'excellent'
  },
  {
    id: '4',
    name: 'English Literature',
    code: 'ENG201',
    instructor: 'Prof. James Wilson',
    attendance: 90,
    assignments: 5,
    currentMarks: 88,
    predictedMarks: 90,
    credits: 3,
    status: 'excellent'
  },
  {
    id: '5',
    name: 'Computer Science',
    code: 'CS401',
    instructor: 'Dr. Lisa Anderson',
    attendance: 97,
    assignments: 9,
    currentMarks: 92,
    predictedMarks: 94,
    credits: 4,
    status: 'excellent'
  },
];

export function StudentCourses() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="backdrop-blur-md bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/20 rounded-3xl p-8">
        <h1 className="text-3xl sm:text-4xl text-gray-900 mb-2">My Courses</h1>
        <p className="text-gray-600">Track your enrolled courses and performance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <SummaryCard
          icon={<BookOpen className="w-6 h-6" />}
          label="Total Courses"
          value="5"
          gradient="from-purple-500 to-pink-500"
        />
        <SummaryCard
          icon={<Clock className="w-6 h-6" />}
          label="Total Credits"
          value="19"
          gradient="from-blue-500 to-purple-500"
        />
        <SummaryCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Avg. Performance"
          value="85%"
          gradient="from-pink-500 to-rose-500"
        />
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value, gradient }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  gradient: string;
}) {
  return (
    <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white mb-4`}>
        {icon}
      </div>
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-3xl text-gray-900">{value}</p>
    </div>
  );
}

function CourseCard({ course }: { course: Course }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'from-emerald-500 to-teal-500';
      case 'good':
        return 'from-blue-500 to-purple-500';
      case 'needs-improvement':
        return 'from-orange-500 to-red-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent':
        return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case 'good':
        return <CheckCircle className="w-5 h-5 text-blue-600" />;
      case 'needs-improvement':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6 hover:shadow-xl transition-all group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl text-gray-900">{course.name}</h3>
            {getStatusIcon(course.status)}
          </div>
          <p className="text-sm text-gray-600">{course.code} • {course.instructor}</p>
        </div>
        <div className={`px-3 py-1 rounded-lg bg-gradient-to-r ${getStatusColor(course.status)} text-white text-sm`}>
          {course.credits} Credits
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <MetricItem label="Attendance" value={`${course.attendance}%`} />
        <MetricItem label="Assignments" value={`${course.assignments}/10`} />
        <MetricItem label="Current Marks" value={`${course.currentMarks}%`} />
        <MetricItem label="Predicted" value={`${course.predictedMarks}%`} />
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Course Progress</span>
          <span>{Math.round((course.currentMarks / course.predictedMarks) * 100)}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${getStatusColor(course.status)} transition-all duration-500 group-hover:scale-x-105`}
            style={{ width: `${(course.currentMarks / course.predictedMarks) * 100}%` }}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button className="flex-1 py-2 px-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm hover:shadow-lg transition-all">
          View Details
        </button>
        <button className="px-4 py-2 rounded-xl backdrop-blur-md bg-white/50 border border-white/20 text-gray-700 text-sm hover:bg-white/70 transition-all">
          Analytics
        </button>
      </div>
    </div>
  );
}

function MetricItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 rounded-xl bg-white/30">
      <p className="text-xs text-gray-600 mb-1">{label}</p>
      <p className="text-lg text-gray-900">{value}</p>
    </div>
  );
}
