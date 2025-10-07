import { Subject, Topic, Sprint, Flashcard, StudyGroup, TopicProgress, User } from '../types';

export const mockUser: User = {
  id: '1',
  username: 'studysprint_user',
  displayName: 'Alex Student',
  xpPoints: 2450,
  currentLevel: 12,
  currentStreak: 7,
  longestStreak: 23,
  totalStudyTime: 1840,
};

export const mockSubjects: Subject[] = [
  {
    id: '1',
    name: 'Mathematics',
    description: 'Algebra, Calculus, Geometry, and more',
    icon: '📐',
    color: '#3B82F6',
  },
  {
    id: '2',
    name: 'Science',
    description: 'Biology, Chemistry, Physics',
    icon: '🔬',
    color: '#10B981',
  },
  {
    id: '3',
    name: 'History',
    description: 'World History, US History',
    icon: '📜',
    color: '#F59E0B',
  },
  {
    id: '4',
    name: 'Languages',
    description: 'Spanish, French, German',
    icon: '🌍',
    color: '#8B5CF6',
  },
  {
    id: '5',
    name: 'Computer Science',
    description: 'Programming, Algorithms, Data Structures',
    icon: '💻',
    color: '#EC4899',
  },
  {
    id: '6',
    name: 'Literature',
    description: 'English Literature, Writing',
    icon: '📚',
    color: '#06B6D4',
  },
];

export const mockTopics: Topic[] = [
  {
    id: '1',
    subjectId: '1',
    title: 'Calculus: Derivatives',
    description: 'Learn the fundamentals of derivatives and differentiation',
    difficultyLevel: 'intermediate',
    estimatedTime: 15,
  },
  {
    id: '2',
    subjectId: '1',
    title: 'Linear Algebra Basics',
    description: 'Understanding vectors, matrices, and linear transformations',
    difficultyLevel: 'beginner',
    estimatedTime: 20,
  },
  {
    id: '3',
    subjectId: '2',
    title: 'Cell Structure and Function',
    description: 'Explore the building blocks of life',
    difficultyLevel: 'beginner',
    estimatedTime: 12,
  },
  {
    id: '4',
    subjectId: '2',
    title: 'Chemical Reactions',
    description: 'Understanding chemical equations and reaction types',
    difficultyLevel: 'intermediate',
    estimatedTime: 18,
  },
  {
    id: '5',
    subjectId: '3',
    title: 'World War II Overview',
    description: 'Key events and impacts of the Second World War',
    difficultyLevel: 'intermediate',
    estimatedTime: 25,
  },
  {
    id: '6',
    subjectId: '4',
    title: 'Spanish Present Tense',
    description: 'Master present tense conjugations in Spanish',
    difficultyLevel: 'beginner',
    estimatedTime: 10,
  },
];

export const mockSprints: Sprint[] = [
  {
    id: '1',
    topicId: '1',
    title: 'Introduction to Derivatives',
    content: `# Understanding Derivatives

A derivative represents the rate of change of a function at any given point. Think of it as the slope of a curve at a specific location.

## Key Concepts

**The Power Rule**
The most fundamental rule for finding derivatives:
- If f(x) = x^n, then f'(x) = nx^(n-1)

**Example:**
- f(x) = x³
- f'(x) = 3x²

**Real-World Application**
Derivatives help us understand:
- Velocity (rate of change of position)
- Acceleration (rate of change of velocity)
- Optimization problems (finding maximum/minimum values)

## Practice Problem
Find the derivative of f(x) = 4x² + 2x - 5

Solution: f'(x) = 8x + 2

Remember: The derivative of a constant is always 0!`,
    contentType: 'text',
    duration: 5,
    orderIndex: 1,
    viewsCount: 247,
    likesCount: 89,
  },
];

export const mockFlashcards: Flashcard[] = [
  {
    id: '1',
    topicId: '1',
    question: 'What is the derivative of x²?',
    answer: '2x',
    hint: 'Remember the power rule: bring down the exponent and subtract 1',
    difficulty: 2,
    isAiGenerated: false,
  },
  {
    id: '2',
    topicId: '1',
    question: 'What does a derivative represent?',
    answer: 'The rate of change or slope of a function at a given point',
    difficulty: 2,
    isAiGenerated: false,
  },
  {
    id: '3',
    topicId: '3',
    question: 'What is the powerhouse of the cell?',
    answer: 'Mitochondria',
    hint: 'This organelle produces ATP for cellular energy',
    difficulty: 1,
    isAiGenerated: true,
  },
  {
    id: '4',
    topicId: '3',
    question: 'What is the function of ribosomes?',
    answer: 'Protein synthesis',
    difficulty: 2,
    isAiGenerated: true,
  },
  {
    id: '5',
    topicId: '6',
    question: 'How do you say "I am" in Spanish?',
    answer: 'Yo soy (permanent) or Yo estoy (temporary)',
    hint: 'There are two verbs for "to be" in Spanish',
    difficulty: 2,
    isAiGenerated: false,
  },
];

export const mockStudyGroups: StudyGroup[] = [
  {
    id: '1',
    name: 'Calculus Study Crew',
    description: 'Helping each other master calculus concepts and ace our exams',
    subjectId: '1',
    isPrivate: false,
    memberCount: 24,
  },
  {
    id: '2',
    name: 'AP Biology 2024',
    description: 'Study group for AP Biology students preparing for the May exam',
    subjectId: '2',
    isPrivate: false,
    memberCount: 18,
  },
  {
    id: '3',
    name: 'Spanish Learning Circle',
    description: 'Practice Spanish conversation and grammar together',
    subjectId: '4',
    isPrivate: false,
    memberCount: 31,
  },
];

export const mockProgress: TopicProgress[] = [
  {
    topicId: '1',
    masteryLevel: 68,
    sprintsCompleted: 3,
    quizzesPassed: 2,
    lastStudiedAt: new Date(),
  },
  {
    topicId: '3',
    masteryLevel: 82,
    sprintsCompleted: 5,
    quizzesPassed: 4,
    lastStudiedAt: new Date(),
  },
  {
    topicId: '6',
    masteryLevel: 45,
    sprintsCompleted: 2,
    quizzesPassed: 1,
    lastStudiedAt: new Date(),
  },
];
