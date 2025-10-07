import { useState, useEffect } from 'react';
import { Play, Pause, RotateCw, Settings } from 'lucide-react';

export default function FocusMode() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionType, setSessionType] = useState<'focus' | 'break'>('focus');
  const [focusTime, setFocusTime] = useState(25);
  const [breakTime, setBreakTime] = useState(5);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    let interval: number | undefined;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      if (sessionType === 'focus') {
        setSessionType('break');
        setTimeLeft(breakTime * 60);
      } else {
        setSessionType('focus');
        setTimeLeft(focusTime * 60);
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, sessionType, focusTime, breakTime]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((sessionType === 'focus' ? focusTime * 60 - timeLeft : breakTime * 60 - timeLeft) / (sessionType === 'focus' ? focusTime * 60 : breakTime * 60)) * 100;

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(sessionType === 'focus' ? focusTime * 60 : breakTime * 60);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl border border-gray-200 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {sessionType === 'focus' ? 'Focus Time' : 'Break Time'}
            </h2>
            <p className="text-sm text-gray-600">
              {sessionType === 'focus'
                ? 'Stay focused and make progress'
                : 'Take a break and recharge'}
            </p>
          </div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="w-10 h-10 hover:bg-gray-100 rounded-lg flex items-center justify-center transition-colors"
          >
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {showSettings && (
          <div className="mb-8 p-4 bg-gray-50 rounded-xl space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Focus Duration (minutes)
              </label>
              <input
                type="number"
                value={focusTime}
                onChange={(e) => setFocusTime(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="1"
                max="60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Break Duration (minutes)
              </label>
              <input
                type="number"
                value={breakTime}
                onChange={(e) => setBreakTime(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="1"
                max="30"
              />
            </div>
          </div>
        )}

        <div className="relative w-64 h-64 mx-auto mb-8">
          <svg className="transform -rotate-90" width="256" height="256">
            <circle
              cx="128"
              cy="128"
              r="112"
              stroke="#E5E7EB"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="128"
              cy="128"
              r="112"
              stroke={sessionType === 'focus' ? '#3B82F6' : '#10B981'}
              strokeWidth="12"
              fill="none"
              strokeDasharray={2 * Math.PI * 112}
              strokeDashoffset={2 * Math.PI * 112 * (1 - progress / 100)}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            <div className="text-sm text-gray-500 capitalize">{sessionType}</div>
          </div>
        </div>

        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
              sessionType === 'focus'
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-green-600 hover:bg-green-700'
            } text-white`}
          >
            {isRunning ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
          </button>
          <button
            onClick={handleReset}
            className="w-12 h-12 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors"
          >
            <RotateCw className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">4</p>
          <p className="text-sm text-gray-600">Sessions Today</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">98</p>
          <p className="text-sm text-gray-600">Total Minutes</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">+120</p>
          <p className="text-sm text-gray-600">XP Earned</p>
        </div>
      </div>
    </div>
  );
}
