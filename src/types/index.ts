export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  xpPoints: number;
  currentLevel: number;
  currentStreak: number;
  longestStreak: number;
  lastStudyDate?: Date;
  totalStudyTime: number;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Topic {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number;
}

export interface Sprint {
  id: string;
  topicId: string;
  title: string;
  content: string;
  contentType: 'text' | 'video' | 'visual';
  duration: number;
  orderIndex: number;
  viewsCount: number;
  likesCount: number;
}

export interface Flashcard {
  id: string;
  topicId: string;
  question: string;
  answer: string;
  hint?: string;
  difficulty: number;
  isAiGenerated: boolean;
}

export interface StudySession {
  id: string;
  topicId?: string;
  duration: number;
  sessionType: 'focus' | 'pomodoro' | 'sprint';
  completed: boolean;
  xpEarned: number;
  startedAt: Date;
  endedAt?: Date;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'streak' | 'time' | 'mastery' | 'social';
  xpReward: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earned: boolean;
}

export interface StudyGroup {
  id: string;
  name: string;
  description: string;
  subjectId?: string;
  isPrivate: boolean;
  memberCount: number;
}

export interface TopicProgress {
  topicId: string;
  masteryLevel: number;
  sprintsCompleted: number;
  quizzesPassed: number;
  lastStudiedAt: Date;
}
