import { TrendingUp, Users, Award, AlertTriangle, Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, Cell } from 'recharts';

const predictionAccuracyData = [
  { month: 'Jan', accuracy: 89 },
  { month: 'Feb', accuracy: 91 },
  { month: 'Mar', accuracy: 92 },
  { month: 'Apr', accuracy: 90 },
  { month: 'May', accuracy: 93 },
  { month: 'Jun', accuracy: 95 },
];

const subjectPerformance = [
  { subject: 'Math', predicted: 82, actual: 85 },
  { subject: 'Physics', predicted: 78, actual: 76 },
  { subject: 'Chemistry', predicted: 80, actual: 82 },
  { subject: 'English', predicted: 85, actual: 88 },
  { subject: 'CS', predicted: 90, actual: 92 },
];

const studentScatterData = [
  { attendance: 95, marks: 92, name: 'Student 1' },
  { attendance: 88, marks: 78, name: 'Student 2' },
  { attendance: 92, marks: 85, name: 'Student 3' },
  { attendance: 78, marks: 68, name: 'Student 4' },
  { attendance: 85, marks: 75, name: 'Student 5' },
  { attendance: 97, marks: 95, name: 'Student 6' },
  { attendance: 90, marks: 88, name: 'Student 7' },
  { attendance: 82, marks: 72, name: 'Student 8' },
  { attendance: 94, marks: 90, name: 'Student 9' },
  { attendance: 87, marks: 80, name: 'Student 10' },
];

const riskStudents = [
  { name: 'James Wilson', course: 'Physics II', predictedMarks: 58, attendance: 72, risk: 'high' },
  { name: 'Maria Garcia', course: 'Mathematics', predictedMarks: 64, attendance: 78, risk: 'medium' },
  { name: 'Robert Taylor', course: 'Chemistry', predictedMarks: 62, attendance: 75, risk: 'medium' },
];

export function AdminAnalytics() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="backdrop-blur-md bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/20 rounded-3xl p-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl text-gray-900 mb-2">AI Prediction Analytics</h1>
            <p className="text-gray-600">Monitor model performance and prediction insights</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl hover:scale-105 transition-all">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Model Accuracy"
          value="95.2%"
          change="+2.3%"
          gradient="from-purple-500 to-pink-500"
          positive
        />
        <MetricCard
          icon={<Users className="w-6 h-6" />}
          label="Predictions Made"
          value="2,847"
          change="+412 this week"
          gradient="from-blue-500 to-purple-500"
          positive
        />
        <MetricCard
          icon={<Award className="w-6 h-6" />}
          label="High Performers"
          value="142"
          change="+8 this month"
          gradient="from-emerald-500 to-teal-500"
          positive
        />
        <MetricCard
          icon={<AlertTriangle className="w-6 h-6" />}
          label="At-Risk Students"
          value="23"
          change="-5 from last week"
          gradient="from-orange-500 to-red-500"
          positive
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Prediction Accuracy Trend */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Prediction Accuracy Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={predictionAccuracyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[85, 100]} />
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
                dataKey="accuracy" 
                stroke="#a855f7" 
                strokeWidth={3}
                dot={{ fill: '#a855f7', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Predicted vs Actual Performance */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Predicted vs Actual Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="subject" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Bar dataKey="predicted" fill="#a855f7" radius={[8, 8, 0, 0]} />
              <Bar dataKey="actual" fill="#ec4899" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance vs Marks Correlation */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">Attendance vs Marks Correlation</h2>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                type="number" 
                dataKey="attendance" 
                name="Attendance" 
                unit="%" 
                stroke="#6b7280"
                domain={[70, 100]}
              />
              <YAxis 
                type="number" 
                dataKey="marks" 
                name="Marks" 
                unit="%" 
                stroke="#6b7280"
                domain={[60, 100]}
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Scatter data={studentScatterData} fill="#a855f7">
                {studentScatterData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.marks >= 85 ? '#10b981' : entry.marks >= 70 ? '#3b82f6' : '#f59e0b'} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* At-Risk Students */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl text-gray-900 mb-6">At-Risk Students</h2>
          <div className="space-y-4">
            {riskStudents.map((student, index) => (
              <div key={index} className="p-4 rounded-xl bg-white/30 hover:bg-white/50 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-600">{student.course}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    student.risk === 'high' 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-orange-100 text-orange-700'
                  }`}>
                    {student.risk === 'high' ? 'High Risk' : 'Medium Risk'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <p className="text-xs text-gray-600">Predicted Marks</p>
                    <p className="text-lg text-gray-900">{student.predictedMarks}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Attendance</p>
                    <p className="text-lg text-gray-900">{student.attendance}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-3 rounded-xl bg-white/40 border border-white/20 text-gray-700 hover:bg-white/60 transition-all">
            View All At-Risk Students
          </button>
        </div>
      </div>

      {/* Model Insights */}
      <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-8">
        <h2 className="text-2xl text-gray-900 mb-6">AI Model Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InsightCard
            title="Top Contributing Factor"
            value="Attendance (38%)"
            description="Strongest predictor of student performance"
            color="from-purple-500 to-pink-500"
          />
          <InsightCard
            title="Prediction Confidence"
            value="92.4%"
            description="Average confidence across all predictions"
            color="from-blue-500 to-purple-500"
          />
          <InsightCard
            title="Model Training Status"
            value="Up to date"
            description="Last trained on Dec 1, 2025"
            color="from-emerald-500 to-teal-500"
          />
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, change, gradient, positive }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  gradient: string;
  positive: boolean;
}) {
  return (
    <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white mb-4`}>
        {icon}
      </div>
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-3xl text-gray-900 mb-2">{value}</p>
      <p className={`text-xs ${positive ? 'text-emerald-600' : 'text-red-600'}`}>
        {change}
      </p>
    </div>
  );
}

function InsightCard({ title, value, description, color }: {
  title: string;
  value: string;
  description: string;
  color: string;
}) {
  return (
    <div className="p-6 rounded-xl bg-white/30">
      <p className="text-sm text-gray-600 mb-2">{title}</p>
      <p className={`text-2xl bg-gradient-to-r ${color} bg-clip-text text-transparent mb-2`}>
        {value}
      </p>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
