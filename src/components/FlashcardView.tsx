import { useState } from 'react';
import { RotateCw, ThumbsUp, ThumbsDown, Lightbulb } from 'lucide-react';
import { Flashcard } from '../types';

interface FlashcardViewProps {
  flashcards: Flashcard[];
  onComplete: () => void;
}

export default function FlashcardView({ flashcards, onComplete }: FlashcardViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const currentCard = flashcards[currentIndex];
  const progress = ((currentIndex + 1) / flashcards.length) * 100;

  const handleNext = (rating: 'easy' | 'hard') => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setFlipped(false);
      setShowHint(false);
    } else {
      onComplete();
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Card {currentIndex + 1} of {flashcards.length}
          </span>
          <span className="text-sm text-gray-500">{Math.round(progress)}% complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="relative h-96 perspective-1000">
        <div
          className={`absolute inset-0 transition-transform duration-500 transform-style-3d cursor-pointer ${
            flipped ? 'rotate-y-180' : ''
          }`}
          onClick={() => setFlipped(!flipped)}
        >
          <div className="absolute inset-0 backface-hidden">
            <div className="bg-white border-2 border-gray-200 rounded-2xl h-full p-8 flex flex-col items-center justify-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <span className="text-xl">❓</span>
              </div>
              <p className="text-xl font-medium text-gray-900 text-center mb-6">
                {currentCard.question}
              </p>
              <p className="text-sm text-gray-500">Click to reveal answer</p>
            </div>
          </div>

          <div className="absolute inset-0 backface-hidden rotate-y-180">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl h-full p-8 flex flex-col items-center justify-center text-white">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-6">
                <span className="text-xl">✓</span>
              </div>
              <p className="text-xl font-medium text-center">{currentCard.answer}</p>
            </div>
          </div>
        </div>
      </div>

      {currentCard.hint && (
        <div className="mt-4">
          {showHint ? (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-900">{currentCard.hint}</p>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowHint(true)}
              className="text-sm text-gray-600 hover:text-gray-900 flex items-center space-x-1"
            >
              <Lightbulb className="w-4 h-4" />
              <span>Show hint</span>
            </button>
          )}
        </div>
      )}

      {flipped && (
        <div className="mt-6 grid grid-cols-3 gap-3">
          <button
            onClick={() => handleNext('hard')}
            className="flex flex-col items-center space-y-2 p-4 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
          >
            <ThumbsDown className="w-6 h-6 text-red-600" />
            <span className="text-sm font-medium text-red-700">Again</span>
          </button>

          <button
            onClick={() => {
              setFlipped(false);
              setShowHint(false);
            }}
            className="flex flex-col items-center space-y-2 p-4 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
          >
            <RotateCw className="w-6 h-6 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Flip Back</span>
          </button>

          <button
            onClick={() => handleNext('easy')}
            className="flex flex-col items-center space-y-2 p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors"
          >
            <ThumbsUp className="w-6 h-6 text-green-600" />
            <span className="text-sm font-medium text-green-700">Got it!</span>
          </button>
        </div>
      )}
    </div>
  );
}
