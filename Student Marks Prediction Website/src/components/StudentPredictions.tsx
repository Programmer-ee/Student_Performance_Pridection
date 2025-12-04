import { useState } from 'react';
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Sparkles } from 'lucide-react';

interface PredictionInput {
  course: string;
  attendance: string;
  assignments: string;
  midterm: string;
  quizzes: string;
}

interface PredictionResult {
  predictedMarks: number;
  confidence: number;
  factors: {
    attendance: number;
    assignments: number;
    midterm: number;
    quizzes: number;
  };
  recommendations: string[];
}

export function StudentPredictions() {
  const [formData, setFormData] = useState<PredictionInput>({
    course: '',
    attendance: '',
    assignments: '',
    midterm: '',
    quizzes: '',
  });
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate AI prediction with mock algorithm
    setTimeout(() => {
      const attendance = parseFloat(formData.attendance);
      const assignments = parseFloat(formData.assignments);
      const midterm = parseFloat(formData.midterm);
      const quizzes = parseFloat(formData.quizzes);

      // Simple weighted prediction algorithm
      const predictedMarks = Math.round(
        attendance * 0.15 + 
        assignments * 0.25 + 
        midterm * 0.35 + 
        quizzes * 0.25
      );

      const confidence = Math.min(95, 75 + Math.random() * 15);

      const recommendations: string[] = [];
      if (attendance < 85) recommendations.push('Improve attendance to boost your final marks');
      if (assignments < 80) recommendations.push('Focus on completing assignments with higher quality');
      if (midterm < 75) recommendations.push('Review midterm topics and seek help from instructors');
      if (quizzes < 80) recommendations.push('Practice more quiz-style questions');
      if (recommendations.length === 0) recommendations.push('Keep up the excellent work! You\'re on track for great results.');

      setPrediction({
        predictedMarks,
        confidence,
        factors: {
          attendance: attendance * 0.15,
          assignments: assignments * 0.25,
          midterm: midterm * 0.35,
          quizzes: quizzes * 0.25,
        },
        recommendations,
      });
      setLoading(false);
    }, 1500);
  };

  const handleInputChange = (field: keyof PredictionInput, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="backdrop-blur-md bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/20 rounded-3xl p-8">
        <div className="flex items-center gap-3 mb-2">
          <Brain className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl sm:text-4xl text-gray-900">AI Predictions</h1>
        </div>
        <p className="text-gray-600">Get AI-powered predictions for your final marks</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Prediction Form */}
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-8">
          <h2 className="text-2xl text-gray-900 mb-6">Input Your Data</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Select Course</label>
              <select
                value={formData.course}
                onChange={(e) => handleInputChange('course', e.target.value)}
                className="w-full px-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                required
              >
                <option value="">Choose a course...</option>
                <option value="math">Advanced Mathematics</option>
                <option value="physics">Physics II</option>
                <option value="chemistry">Organic Chemistry</option>
                <option value="english">English Literature</option>
                <option value="cs">Computer Science</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Attendance (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.attendance}
                onChange={(e) => handleInputChange('attendance', e.target.value)}
                className="w-full px-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                placeholder="e.g., 85"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Assignment Average (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.assignments}
                onChange={(e) => handleInputChange('assignments', e.target.value)}
                className="w-full px-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                placeholder="e.g., 78"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Midterm Marks (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.midterm}
                onChange={(e) => handleInputChange('midterm', e.target.value)}
                className="w-full px-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                placeholder="e.g., 82"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Quiz Average (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.quizzes}
                onChange={(e) => handleInputChange('quizzes', e.target.value)}
                className="w-full px-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/20 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                placeholder="e.g., 75"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Predict Marks
                </>
              )}
            </button>
          </form>
        </div>

        {/* Prediction Results */}
        <div className="space-y-6">
          {prediction ? (
            <>
              {/* Main Prediction Card */}
              <div className="backdrop-blur-md bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/20 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Predicted Final Marks</p>
                    <p className="text-4xl text-gray-900">{prediction.predictedMarks}%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/40">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span className="text-sm text-gray-700">
                    {prediction.confidence.toFixed(1)}% Confidence Level
                  </span>
                </div>
              </div>

              {/* Factor Contribution */}
              <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
                <h3 className="text-xl text-gray-900 mb-4">Factor Contribution</h3>
                <div className="space-y-4">
                  <FactorBar
                    label="Attendance (15%)"
                    value={prediction.factors.attendance}
                    max={100}
                    color="from-purple-500 to-pink-500"
                  />
                  <FactorBar
                    label="Assignments (25%)"
                    value={prediction.factors.assignments}
                    max={100}
                    color="from-blue-500 to-purple-500"
                  />
                  <FactorBar
                    label="Midterm (35%)"
                    value={prediction.factors.midterm}
                    max={100}
                    color="from-pink-500 to-rose-500"
                  />
                  <FactorBar
                    label="Quizzes (25%)"
                    value={prediction.factors.quizzes}
                    max={100}
                    color="from-emerald-500 to-teal-500"
                  />
                </div>
              </div>

              {/* Recommendations */}
              <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6">
                <h3 className="text-xl text-gray-900 mb-4">AI Recommendations</h3>
                <div className="space-y-3">
                  {prediction.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-white/40">
                      <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-700">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-12 text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mx-auto mb-4">
                <Brain className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">No Prediction Yet</h3>
              <p className="text-gray-600">
                Fill in the form to get AI-powered predictions for your marks
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FactorBar({ label, value, max, color }: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const percentage = (value / max) * 100;

  return (
    <div>
      <div className="flex justify-between text-sm text-gray-700 mb-2">
        <span>{label}</span>
        <span>{value.toFixed(1)}</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${color} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
