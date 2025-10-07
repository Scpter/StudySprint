import { useState, useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import LibraryView from './components/LibraryView';
import FlashcardsPage from './components/FlashcardsPage';
import FocusMode from './components/FocusMode';
import StudyGroupsView from './components/StudyGroupsView';
import AICoachView from './components/AICoachView';
import SprintView from './components/SprintView';
import AuthModal from './components/AuthModal';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { fetchSubjects, fetchTopics, fetchSprints, fetchFlashcards, fetchStudyGroups, fetchUserProgress } from './services/dataService';
import { mockUser, mockSubjects, mockTopics, mockSprints, mockFlashcards, mockStudyGroups, mockProgress } from './data/mockData';
import { Topic, Subject, Sprint, Flashcard, StudyGroup, TopicProgress } from './types';

function AppContent() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [showSprint, setShowSprint] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const [topics, setTopics] = useState<Topic[]>(mockTopics);
  const [sprints, setSprints] = useState<Sprint[]>(mockSprints);
  const [flashcards, setFlashcards] = useState<Flashcard[]>(mockFlashcards);
  const [studyGroups, setStudyGroups] = useState<StudyGroup[]>(mockStudyGroups);
  const [progress, setProgress] = useState<TopicProgress[]>(mockProgress);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      const [subjectsData, topicsData, sprintsData, flashcardsData, groupsData, progressData] = await Promise.all([
        fetchSubjects(),
        fetchTopics(),
        fetchSprints(),
        fetchFlashcards(),
        fetchStudyGroups(),
        user ? fetchUserProgress(user.id) : Promise.resolve([]),
      ]);

      if (subjectsData.length > 0) setSubjects(subjectsData);
      if (topicsData.length > 0) setTopics(topicsData);
      if (sprintsData.length > 0) setSprints(sprintsData);
      if (flashcardsData.length > 0) setFlashcards(flashcardsData);
      if (groupsData.length > 0) setStudyGroups(groupsData);
      if (progressData.length > 0) setProgress(progressData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleStartSprint = () => {
    setShowSprint(true);
  };

  const handleCompleteSprint = () => {
    setShowSprint(false);
  };

  const handleTopicSelect = (topic: Topic) => {
    console.log('Selected topic:', topic);
    handleStartSprint();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading StudySprint...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-3xl">S</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Welcome to StudySprint</h1>
          <p className="text-gray-600 mb-8">
            Learn fast, remember longer with AI-powered microlearning and spaced repetition
          </p>
          <button
            onClick={() => setShowAuthModal(true)}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Get Started
          </button>
        </div>
        {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && (
          <HomePage
            subjects={subjects}
            recentProgress={progress}
            onStartSprint={handleStartSprint}
          />
        )}

        {activeTab === 'library' && (
          <LibraryView
            subjects={subjects}
            topics={topics}
            onTopicSelect={handleTopicSelect}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsPage flashcards={flashcards} />
        )}

        {activeTab === 'focus' && <FocusMode />}

        {activeTab === 'groups' && (
          <StudyGroupsView groups={studyGroups} />
        )}

        {activeTab === 'coach' && <AICoachView />}
      </main>

      {showSprint && sprints.length > 0 && (
        <SprintView
          sprint={sprints[0]}
          onComplete={handleCompleteSprint}
          onClose={() => setShowSprint(false)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
