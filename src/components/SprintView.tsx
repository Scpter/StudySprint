import { useState } from 'react';
import { X, ChevronRight, CheckCircle, BookOpen } from 'lucide-react';
import { Sprint } from '../types';

interface SprintViewProps {
  sprint: Sprint;
  onComplete: () => void;
  onClose: () => void;
}

export default function SprintView({ sprint, onComplete, onClose }: SprintViewProps) {
  const [completed, setCompleted] = useState(false);

  const handleComplete = () => {
    setCompleted(true);
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">{sprint.title}</h2>
              <p className="text-xs text-gray-500">{sprint.duration} min read</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 hover:bg-gray-100 rounded-lg flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="p-8">
          {completed ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Sprint Complete!</h3>
              <p className="text-gray-600">+50 XP earned</p>
            </div>
          ) : (
            <>
              <div className="prose max-w-none mb-8">
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {sprint.content}
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Key Takeaways</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <ChevronRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">
                      Master one concept at a time for better retention
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <ChevronRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">
                      Use visual mnemonics to improve memory recall
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <ChevronRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">
                      Regular review using spaced repetition solidifies knowledge
                    </span>
                  </li>
                </ul>
              </div>

              <button
                onClick={handleComplete}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Mark as Complete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
