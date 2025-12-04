import { BookOpen, TrendingUp, Award, Clock } from 'lucide-react';
import { User } from '../App';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface StudentOverviewProps {
  user: User;
}

const performanceData = [
  { month: 'Jan', marks: 65 },
  { month: 'Feb', marks: 72 },
  { month: 'Mar', marks: 78 },
  { month: 'Apr', marks: 75 },
  { month: 'May', marks: 82 },
  { month: 'Jun', marks: 85 },
];

const courseMarks = [
  { course: 'Math', marks: 85 },
  { course: 'Physics', marks: 78 },
  { course: 'Chemistry', marks: 82 },
  { course: 'English', marks: 88 },
  { course: 'CS', marks: 92 },
];

const skillsData = [
  { skill: 'Problem Solving', score: 85 },
  { skill: 'Critical Thinking', score: 78 },
  { skill: 'Communication', score: 82 },
  { skill: 'Teamwork', score: 88 },
  { skill: 'Time Management', score: 75 },
];

export function StudentOverview({ user }: StudentOverviewProps) {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="backdrop-blur-md bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/20 rounded-3xl p-8">
        <h1 className="text-3xl sm:text-4xl text-gray-900 mb-2">Welcome back, {user.name}! 👋</h1>
        <p className="text-gray-600">Here's your academic performance overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<BookOpen className="w-6 h-6" />}
          label="Enrolled Courses"
          value="5"
          trend="+2 this semester"
          gradient="from-purple-500 to-pink-500"
        />
        <StatCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Average Marks"
          value="82%"
          trend="+5% from last month"
          gradient="from-pink-500 to-rose-500"
        />
        <StatCard
          icon={<Award className="w-6 h-6" />}
          label="Class Rank"
          value="#12"
          trend="Top 15%"
          gradient="from-blue-500 to-purple-500"
        />
        <StatCard
          icon={<Clock className="w-6 h-6" />}
          label="Attendance"
          value="94%"
          trend="Excellent"
          gradient="from-emerald-500 to-teal-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trend */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Performance Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="marks" 
                stroke="url(#lineGradient)" 
                strokeWidth={3}
                dot={{ fill: '#a855f7', strokeWidth: 2, r: 5 }}
              />
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Course Marks */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Course Performance</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={courseMarks}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="course" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Bar dataKey="marks" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Skills Radar & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skills Radar */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Skills Assessment</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={skillsData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="skill" stroke="#6b7280" />
              <PolarRadiusAxis stroke="#6b7280" />
              <Radar 
                name="Skills" 
                dataKey="score" 
                stroke="#a855f7" 
                fill="#a855f7" 
                fillOpacity={0.6} 
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming Assessments */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Upcoming Assessments</h2>
          <div className="space-y-4">
            <AssessmentCard
              course="Mathematics"
              type="Mid-term Exam"
              date="Dec 15, 2025"
              color="from-purple-500 to-pink-500"
            />
            <AssessmentCard
              course="Physics"
              type="Lab Report"
              date="Dec 18, 2025"
              color="from-blue-500 to-purple-500"
            />
            <AssessmentCard
              course="Computer Science"
              type="Project Submission"
              date="Dec 20, 2025"
              color="from-pink-500 to-rose-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, gradient }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend: string;
  gradient: string;
}) {
  return (
    <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6 hover:shadow-xl transition-all">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white mb-4`}>
        {icon}
      </div>
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-3xl text-gray-900 mb-2">{value}</p>
      <p className="text-xs text-gray-500">{trend}</p>
    </div>
  );
}

function AssessmentCard({ course, type, date, color }: {
  course: string;
  type: string;
  date: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-white/30 hover:bg-white/50 transition-all">
      <div className={`w-2 h-12 rounded-full bg-gradient-to-b ${color}`} />
      <div className="flex-1">
        <p className="text-gray-900">{course}</p>
        <p className="text-sm text-gray-600">{type}</p>
      </div>
      <p className="text-sm text-gray-500">{date}</p>
    </div>
  );
}
