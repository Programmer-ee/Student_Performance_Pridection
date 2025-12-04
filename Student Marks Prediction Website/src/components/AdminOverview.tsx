import { Users, BookOpen, TrendingUp, Award, UserCheck, AlertCircle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const enrollmentData = [
  { month: 'Jan', students: 450 },
  { month: 'Feb', students: 520 },
  { month: 'Mar', students: 580 },
  { month: 'Apr', students: 620 },
  { month: 'May', students: 680 },
  { month: 'Jun', students: 750 },
];

const performanceData = [
  { range: '90-100', count: 120 },
  { range: '80-89', count: 280 },
  { range: '70-79', count: 220 },
  { range: '60-69', count: 95 },
  { range: '<60', count: 35 },
];

const courseDistribution = [
  { name: 'Mathematics', value: 180, color: '#a855f7' },
  { name: 'Physics', value: 150, color: '#ec4899' },
  { name: 'Chemistry', value: 130, color: '#3b82f6' },
  { name: 'English', value: 140, color: '#10b981' },
  { name: 'CS', value: 150, color: '#f59e0b' },
];

export function AdminOverview() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="backdrop-blur-md bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/20 rounded-3xl p-8">
        <h1 className="text-3xl sm:text-4xl text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Comprehensive overview of student performance and analytics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<Users className="w-6 h-6" />}
          label="Total Students"
          value="750"
          trend="+12% this month"
          gradient="from-purple-500 to-pink-500"
        />
        <StatCard
          icon={<BookOpen className="w-6 h-6" />}
          label="Active Courses"
          value="24"
          trend="8 new this semester"
          gradient="from-blue-500 to-purple-500"
        />
        <StatCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Avg. Performance"
          value="78.5%"
          trend="+3.2% improvement"
          gradient="from-pink-500 to-rose-500"
        />
        <StatCard
          icon={<Award className="w-6 h-6" />}
          label="High Achievers"
          value="120"
          trend="Top 16% of students"
          gradient="from-emerald-500 to-teal-500"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Student Enrollment Trend */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Student Enrollment Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={enrollmentData}>
              <defs>
                <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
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
              <Area 
                type="monotone" 
                dataKey="students" 
                stroke="#a855f7" 
                strokeWidth={3}
                fill="url(#colorStudents)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Distribution */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Performance Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="range" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Bar dataKey="count" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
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

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Distribution */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Course Enrollment Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={courseDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {courseDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            <ActivityItem
              icon={<UserCheck className="w-5 h-5 text-emerald-600" />}
              title="New Student Registration"
              description="Sarah Johnson enrolled in Mathematics"
              time="2 minutes ago"
            />
            <ActivityItem
              icon={<TrendingUp className="w-5 h-5 text-blue-600" />}
              title="Prediction Generated"
              description="AI model completed 45 predictions"
              time="15 minutes ago"
            />
            <ActivityItem
              icon={<BookOpen className="w-5 h-5 text-purple-600" />}
              title="New Course Added"
              description="Data Science Fundamentals created"
              time="1 hour ago"
            />
            <ActivityItem
              icon={<AlertCircle className="w-5 h-5 text-orange-600" />}
              title="Low Attendance Alert"
              description="12 students below 75% attendance"
              time="2 hours ago"
            />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickActionCard title="Add Student" description="Register new student" color="from-purple-500 to-pink-500" />
        <QuickActionCard title="Create Course" description="Add new course" color="from-blue-500 to-purple-500" />
        <QuickActionCard title="Generate Report" description="Download analytics" color="from-pink-500 to-rose-500" />
        <QuickActionCard title="View Alerts" description="Check system alerts" color="from-emerald-500 to-teal-500" />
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

function ActivityItem({ icon, title, description, time }: {
  icon: React.ReactNode;
  title: string;
  description: string;
  time: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white/30 hover:bg-white/50 transition-all">
      <div className="w-10 h-10 rounded-lg bg-white/50 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-900 truncate">{title}</p>
        <p className="text-sm text-gray-600 truncate">{description}</p>
      </div>
      <p className="text-xs text-gray-500 whitespace-nowrap">{time}</p>
    </div>
  );
}

function QuickActionCard({ title, description, color }: {
  title: string;
  description: string;
  color: string;
}) {
  return (
    <button className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6 hover:shadow-xl hover:scale-105 transition-all text-left">
      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color} mb-3`} />
      <p className="text-gray-900 mb-1">{title}</p>
      <p className="text-sm text-gray-600">{description}</p>
    </button>
  );
}
