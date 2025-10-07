import { ArrowRight, TrendingUp, Clock, Target } from 'lucide-react';
import { Subject, TopicProgress } from '../types';

interface HomePageProps {
  subjects: Subject[];
  recentProgress: TopicProgress[];
  onStartSprint: () => void;
}

export default function HomePage({ subjects, recentProgress, onStartSprint }: HomePageProps) {
  return (
    <div className="space-y-8">
      <section className="bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl p-8 text-white">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold mb-3">Welcome back! Ready to learn?</h1>
          <p className="text-blue-100 mb-6">
            Continue your learning journey with bite-sized study sprints designed to help you master any subject.
          </p>
          <button
            onClick={onStartSprint}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center space-x-2"
          >
            <span>Start a Sprint</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Today's Focus</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Daily Goal</p>
                <p className="text-lg font-bold text-gray-900">3 of 5 Sprints</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }} />
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Study Time</p>
                <p className="text-lg font-bold text-gray-900">42 minutes</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">18 min left to hit your goal</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Mastery Score</p>
                <p className="text-lg font-bold text-gray-900">72%</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">+8% from last week</p>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Your Subjects</h2>
          <button className="text-sm text-blue-600 font-medium hover:text-blue-700">
            View All
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all text-left group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 text-2xl"
                style={{ backgroundColor: subject.color + '20' }}
              >
                {subject.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600">
                {subject.name}
              </h3>
              <p className="text-xs text-gray-500 line-clamp-2">{subject.description}</p>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Continue Learning</h2>
        <div className="space-y-3">
          {recentProgress.slice(0, 3).map((progress, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Topic {index + 1}</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {progress.sprintsCompleted} sprints completed • {progress.masteryLevel}% mastered
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${progress.masteryLevel}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-700">
                      {progress.masteryLevel}%
                    </span>
                  </div>
                </div>
                <button className="ml-6 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition-colors">
                  Resume
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
