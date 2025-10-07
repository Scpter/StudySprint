import { useState } from 'react';
import { Brain, Send, Sparkles, BookOpen, HelpCircle } from 'lucide-react';

export default function AICoachView() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: "Hi! I'm your AI Study Coach. I can help you create study plans, explain concepts, generate flashcards, and track your progress. What would you like to work on today?",
    },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: 'user', content: input }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: "Based on your recent activity, I recommend focusing on calculus derivatives. You've completed 3 out of 5 sprints in this topic. Would you like me to generate a custom quiz or create flashcards for the concepts you've learned?",
        },
      ]);
    }, 1000);

    setInput('');
  };

  const quickActions = [
    { icon: BookOpen, label: 'Create Study Plan', color: 'blue' },
    { icon: Sparkles, label: 'Generate Flashcards', color: 'purple' },
    { icon: HelpCircle, label: 'Explain a Concept', color: 'green' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white mb-6">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
            <Brain className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI Study Coach</h2>
            <p className="text-purple-100">Your personalized learning assistant</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl mb-4">
        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.content}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything about your studies..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleSend}
              className="px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-md transition-all text-left"
            >
              <div
                className={`w-10 h-10 bg-${action.color}-100 rounded-lg flex items-center justify-center mb-3`}
              >
                <Icon className={`w-5 h-5 text-${action.color}-600`} />
              </div>
              <p className="font-medium text-gray-900">{action.label}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-6 bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Personalized Recommendations</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">
                Review Flashcards: Calculus Derivatives
              </p>
              <p className="text-xs text-gray-600">15 cards due for review today</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
            <Sparkles className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">
                Complete Sprint: Chemical Reactions
              </p>
              <p className="text-xs text-gray-600">5 min • Beginner level</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
            <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">
                Join Study Session: Biology Group
              </p>
              <p className="text-xs text-gray-600">Live session starting in 30 minutes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
