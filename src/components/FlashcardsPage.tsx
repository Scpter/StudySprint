import { useState } from 'react';
import { Plus, Upload, Sparkles, Play } from 'lucide-react';
import FlashcardView from './FlashcardView';
import { Flashcard } from '../types';

interface FlashcardsPageProps {
  flashcards: Flashcard[];
}

export default function FlashcardsPage({ flashcards }: FlashcardsPageProps) {
  const [showStudy, setShowStudy] = useState(false);
  const [selectedDeck, setSelectedDeck] = useState<Flashcard[]>([]);

  const dueForReview = 15;
  const masteredCards = 42;
  const totalCards = flashcards.length;

  const handleStartReview = () => {
    setSelectedDeck(flashcards.slice(0, 5));
    setShowStudy(true);
  };

  if (showStudy) {
    return (
      <div>
        <button
          onClick={() => setShowStudy(false)}
          className="mb-4 text-sm text-gray-600 hover:text-gray-900"
        >
          ← Back to Flashcards
        </button>
        <FlashcardView
          flashcards={selectedDeck}
          onComplete={() => setShowStudy(false)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-3">Flashcard Studio</h1>
        <p className="text-blue-100 mb-6">
          Master any subject with AI-generated flashcards and spaced repetition
        </p>
        <div className="flex space-x-3">
          <button className="bg-white text-blue-600 px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Create Deck</span>
          </button>
          <button className="bg-blue-500 bg-opacity-40 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-opacity-50 transition-colors flex items-center space-x-2">
            <Upload className="w-5 h-5" />
            <span>Upload Notes</span>
          </button>
          <button className="bg-blue-500 bg-opacity-40 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-opacity-50 transition-colors flex items-center space-x-2">
            <Sparkles className="w-5 h-5" />
            <span>AI Generate</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Due for Review</h3>
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <span className="text-lg">🔥</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">{dueForReview}</p>
          <button
            onClick={handleStartReview}
            className="w-full mt-3 bg-red-50 text-red-600 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors flex items-center justify-center space-x-1"
          >
            <Play className="w-4 h-4" />
            <span>Review Now</span>
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Mastered</h3>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-lg">✓</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">{masteredCards}</p>
          <p className="text-sm text-gray-600">{Math.round((masteredCards / totalCards) * 100)}% completion</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Total Cards</h3>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-lg">📚</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">{totalCards}</p>
          <p className="text-sm text-gray-600">Across all decks</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your Decks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: 'Calculus Derivatives', cards: 28, due: 8, mastery: 75, color: 'blue' },
            { name: 'Biology: Cell Structure', cards: 35, due: 5, mastery: 82, color: 'green' },
            { name: 'World History', cards: 42, due: 2, mastery: 68, color: 'purple' },
            { name: 'Spanish Vocabulary', cards: 56, due: 0, mastery: 92, color: 'amber' },
          ].map((deck, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{deck.name}</h3>
                  <p className="text-sm text-gray-600">{deck.cards} cards</p>
                </div>
                {deck.due > 0 && (
                  <div className="px-2 py-1 bg-red-100 text-red-600 rounded text-xs font-medium">
                    {deck.due} due
                  </div>
                )}
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                  <span>Mastery</span>
                  <span>{deck.mastery}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`bg-${deck.color}-500 h-2 rounded-full`}
                    style={{ width: `${deck.mastery}%` }}
                  />
                </div>
              </div>

              <button className="w-full bg-blue-50 text-blue-600 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
                Study Deck
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
