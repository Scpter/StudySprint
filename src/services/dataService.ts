import { supabase } from '../lib/supabase';
import { Subject, Topic, Sprint, Flashcard, StudyGroup, TopicProgress } from '../types';

export async function fetchSubjects(): Promise<Subject[]> {
  const { data, error } = await supabase
    .from('subjects')
    .select('*')
    .order('name');

  if (error) throw error;

  return (data || []).map(item => ({
    id: item.id,
    name: item.name,
    description: item.description || '',
    icon: item.icon || '',
    color: item.color || '#3B82F6',
  }));
}

export async function fetchTopics(): Promise<Topic[]> {
  const { data, error } = await supabase
    .from('topics')
    .select('*')
    .order('title');

  if (error) throw error;

  return (data || []).map(item => ({
    id: item.id,
    subjectId: item.subject_id,
    title: item.title,
    description: item.description || '',
    difficultyLevel: item.difficulty_level as 'beginner' | 'intermediate' | 'advanced',
    estimatedTime: item.estimated_time,
  }));
}

export async function fetchSprints(topicId?: string): Promise<Sprint[]> {
  let query = supabase
    .from('sprints')
    .select('*')
    .eq('is_public', true)
    .order('order_index');

  if (topicId) {
    query = query.eq('topic_id', topicId);
  }

  const { data, error } = await query;

  if (error) throw error;

  return (data || []).map(item => ({
    id: item.id,
    topicId: item.topic_id,
    title: item.title,
    content: item.content,
    contentType: item.content_type as 'text' | 'video' | 'visual',
    duration: item.duration,
    orderIndex: item.order_index,
    viewsCount: item.views_count,
    likesCount: item.likes_count,
  }));
}

export async function fetchFlashcards(topicId?: string): Promise<Flashcard[]> {
  let query = supabase
    .from('flashcards')
    .select('*')
    .order('created_at', { ascending: false });

  if (topicId) {
    query = query.eq('topic_id', topicId);
  }

  const { data, error } = await query;

  if (error) throw error;

  return (data || []).map(item => ({
    id: item.id,
    topicId: item.topic_id,
    question: item.question,
    answer: item.answer,
    hint: item.hint,
    difficulty: item.difficulty,
    isAiGenerated: item.is_ai_generated,
  }));
}

export async function fetchStudyGroups(): Promise<StudyGroup[]> {
  const { data, error } = await supabase
    .from('study_groups')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map(item => ({
    id: item.id,
    name: item.name,
    description: item.description || '',
    subjectId: item.subject_id,
    isPrivate: item.is_private,
    memberCount: item.member_count,
  }));
}

export async function fetchUserProgress(userId: string): Promise<TopicProgress[]> {
  const { data, error } = await supabase
    .from('user_topic_progress')
    .select('*')
    .eq('user_id', userId)
    .order('last_studied_at', { ascending: false });

  if (error) throw error;

  return (data || []).map(item => ({
    topicId: item.topic_id,
    masteryLevel: item.mastery_level,
    sprintsCompleted: item.sprints_completed,
    quizzesPassed: item.quizzes_passed,
    lastStudiedAt: new Date(item.last_studied_at),
  }));
}

export async function createStudySession(userId: string, topicId: string | null, duration: number, sessionType: string) {
  const { data, error } = await supabase
    .from('study_sessions')
    .insert({
      user_id: userId,
      topic_id: topicId,
      duration,
      session_type: sessionType,
      completed: true,
      xp_earned: Math.floor(duration / 5) * 10,
      started_at: new Date().toISOString(),
      ended_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateUserXP(userId: string, xpToAdd: number) {
  const { data: profile, error: fetchError } = await supabase
    .from('profiles')
    .select('xp_points, current_level')
    .eq('id', userId)
    .single();

  if (fetchError) throw fetchError;

  const newXP = profile.xp_points + xpToAdd;
  const newLevel = Math.floor(newXP / 1000) + 1;

  const { error: updateError } = await supabase
    .from('profiles')
    .update({
      xp_points: newXP,
      current_level: newLevel,
      total_study_time: supabase.raw('total_study_time + 1'),
    })
    .eq('id', userId);

  if (updateError) throw updateError;
}

export async function updateStreak(userId: string) {
  const { data: profile, error: fetchError } = await supabase
    .from('profiles')
    .select('current_streak, longest_streak, last_study_date')
    .eq('id', userId)
    .single();

  if (fetchError) throw fetchError;

  const today = new Date().toISOString().split('T')[0];
  const lastStudy = profile.last_study_date;

  let newStreak = profile.current_streak;

  if (lastStudy !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (lastStudy === yesterdayStr) {
      newStreak += 1;
    } else {
      newStreak = 1;
    }

    const { error: updateError } = await supabase
      .from('profiles')
      .update({
        current_streak: newStreak,
        longest_streak: Math.max(newStreak, profile.longest_streak),
        last_study_date: today,
      })
      .eq('id', userId);

    if (updateError) throw updateError;
  }
}
