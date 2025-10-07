import { Search, Filter, TrendingUp, Clock, Star } from 'lucide-react';
import { Subject, Topic } from '../types';

interface LibraryViewProps {
  subjects: Subject[];
  topics: Topic[];
  onTopicSelect: (topic: Topic) => void;
}

export default function LibraryView({ subjects, topics, onTopicSelect }: LibraryViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search topics, subjects, or sprints..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Filters</span>
        </button>
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-blue-300 transition-colors whitespace-nowrap"
          >
            <span className="text-xl">{subject.icon}</span>
            <span className="text-sm font-medium text-gray-700">{subject.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {topics.map((topic) => (
          <button
            key={topic.id}
            onClick={() => onTopicSelect(topic)}
            className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition-all text-left group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`px-2 py-1 rounded text-xs font-medium ${
                topic.difficultyLevel === 'beginner'
                  ? 'bg-green-100 text-green-700'
                  : topic.difficultyLevel === 'intermediate'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {topic.difficultyLevel}
              </div>
              <div className="flex items-center space-x-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>{topic.estimatedTime} min</span>
              </div>
            </div>

            <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600">
              {topic.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2 mb-4">{topic.description}</p>

            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>Popular</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>4.8</span>
                </div>
              </div>
              <span className="text-blue-600 font-medium group-hover:underline">Start →</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
