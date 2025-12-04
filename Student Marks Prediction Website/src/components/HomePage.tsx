import { Link } from 'react-router-dom';
import { Brain, TrendingUp, Users, BarChart3, Shield, Zap, GraduationCap, LogOut } from 'lucide-react';
import { User } from '../App';

interface HomePageProps {
  user: User | null;
  onLogout: () => void;
}

export function HomePage({ user, onLogout }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Navigation */}
      <nav className="backdrop-blur-md bg-white/30 border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl text-gray-800">MarkPredict AI</span>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <Link 
                    to={user.role === 'admin' ? '/admin' : '/student'} 
                    className="px-4 py-2 text-gray-700 hover:text-purple-600 transition-colors"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={onLogout}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/50 hover:bg-white/70 text-gray-700 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="px-4 py-2 text-gray-700 hover:text-purple-600 transition-colors">
                    Login
                  </Link>
                  <Link to="/register" className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:scale-105 transition-all">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 backdrop-blur-sm border border-white/20 mb-8">
            <Zap className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-gray-700">AI-Powered Academic Predictions</span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl text-gray-900 mb-6 leading-tight">
            Predict Your Academic
            <br />
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Success with AI
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Leverage advanced machine learning algorithms to predict student performance, 
            identify learning gaps, and optimize academic outcomes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {!user && (
              <>
                <Link 
                  to="/register" 
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl hover:scale-105 transition-all"
                >
                  Start Predicting
                </Link>
                <Link 
                  to="/login" 
                  className="px-8 py-4 rounded-xl backdrop-blur-md bg-white/40 border border-white/20 text-gray-700 hover:bg-white/60 transition-all"
                >
                  View Demo
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <FeatureCard
            icon={<Brain className="w-8 h-8" />}
            title="AI-Powered Predictions"
            description="Advanced machine learning models trained on historical data to predict student marks with high accuracy."
            gradient="from-purple-500 to-pink-500"
          />
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="Performance Analytics"
            description="Comprehensive dashboards with charts and insights to track progress and identify improvement areas."
            gradient="from-pink-500 to-rose-500"
          />
          <FeatureCard
            icon={<Users className="w-8 h-8" />}
            title="Student Management"
            description="Efficient tools for administrators to manage students, courses, and monitor overall academic trends."
            gradient="from-blue-500 to-purple-500"
          />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-gray-900 mb-4">How It Works</h2>
          <p className="text-xl text-gray-600">Simple, efficient, and powered by AI</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StepCard
            number="01"
            icon={<GraduationCap className="w-6 h-6" />}
            title="Register Account"
            description="Create your student account in seconds"
          />
          <StepCard
            number="02"
            icon={<BarChart3 className="w-6 h-6" />}
            title="Input Data"
            description="Enter attendance and assignment scores"
          />
          <StepCard
            number="03"
            icon={<Brain className="w-6 h-6" />}
            title="AI Analysis"
            description="Our model processes and predicts outcomes"
          />
          <StepCard
            number="04"
            icon={<TrendingUp className="w-6 h-6" />}
            title="View Results"
            description="Get detailed predictions and insights"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-3xl p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard number="95%" label="Prediction Accuracy" />
            <StatCard number="10K+" label="Students Helped" />
            <StatCard number="500+" label="Courses Analyzed" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="backdrop-blur-md bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/20 rounded-3xl p-12 text-center">
          <Shield className="w-16 h-16 mx-auto mb-6 text-purple-600" />
          <h2 className="text-4xl text-gray-900 mb-4">Ready to Predict Your Success?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of students using AI to improve their academic performance
          </p>
          {!user && (
            <Link 
              to="/register" 
              className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl hover:scale-105 transition-all"
            >
              Get Started Free
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="backdrop-blur-md bg-white/30 border-t border-white/20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 MarkPredict AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, gradient }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
  gradient: string;
}) {
  return (
    <div className="group backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300">
      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function StepCard({ number, icon, title, description }: {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="backdrop-blur-md bg-white/40 border border-white/20 rounded-2xl p-6 hover:shadow-xl transition-all">
      <div className="text-5xl bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-4 opacity-30">
        {number}
      </div>
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white mb-4">
        {icon}
      </div>
      <h3 className="text-lg text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-5xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
        {number}
      </div>
      <p className="text-gray-600">{label}</p>
    </div>
  );
}
