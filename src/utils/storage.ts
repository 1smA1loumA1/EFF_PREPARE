// LocalStorage utility functions

const STORAGE_KEYS = {
  LESSONS: 'eff_lessons_progress',
  EXERCISES: 'eff_exercises_progress',
  STUDY_PLAN: 'eff_study_plan_progress',
  WEAK_TOPICS: 'eff_weak_topics',
  PROJECT_STEPS: 'eff_project_steps',
  EXAM_RESULTS: 'eff_exam_results',
  STUDY_STREAK: 'eff_study_streak'
};

// Generic storage functions
export const storage = {
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },

  clear: (): void => {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};

// Lesson progress
export const lessonStorage = {
  getProgress: () => {
    return storage.get(STORAGE_KEYS.LESSONS) || {};
  },

  markComplete: (lessonId) => {
    const progress = lessonStorage.getProgress();
    progress[lessonId] = {
      completed: true,
      completedAt: new Date().toISOString()
    };
    storage.set(STORAGE_KEYS.LESSONS, progress);
  },

  isComplete: (lessonId) => {
    const progress = lessonStorage.getProgress();
    return progress[lessonId]?.completed || false;
  },

  getCompletedCount: () => {
    const progress = lessonStorage.getProgress();
    return Object.keys(progress).length;
  }
};

// Exercise progress
export const exerciseStorage = {
  getProgress: () => {
    return storage.get(STORAGE_KEYS.EXERCISES) || {};
  },

  markComplete: (exerciseId) => {
    const progress = exerciseStorage.getProgress();
    progress[exerciseId] = {
      completed: true,
      completedAt: new Date().toISOString()
    };
    storage.set(STORAGE_KEYS.EXERCISES, progress);
  },

  isComplete: (exerciseId) => {
    const progress = exerciseStorage.getProgress();
    return progress[exerciseId]?.completed || false;
  },

  getCompletedCount: () => {
    const progress = exerciseStorage.getProgress();
    return Object.keys(progress).length;
  }
};

// Study plan progress
export const studyPlanStorage = {
  getProgress: () => {
    return storage.get(STORAGE_KEYS.STUDY_PLAN) || {};
  },

  markDayComplete: (day) => {
    const progress = studyPlanStorage.getProgress();
    progress[day] = {
      completed: true,
      completedAt: new Date().toISOString()
    };
    storage.set(STORAGE_KEYS.STUDY_PLAN, progress);
  },

  isDayComplete: (day) => {
    const progress = studyPlanStorage.getProgress();
    return progress[day]?.completed || false;
  },

  getCompletedDays: () => {
    const progress = studyPlanStorage.getProgress();
    return Object.keys(progress).length;
  }
};

// Weak topics
export const weakTopicsStorage = {
  getTopics: () => {
    return storage.get(STORAGE_KEYS.WEAK_TOPICS) || [];
  },

  addTopic: (topic) => {
    const topics = weakTopicsStorage.getTopics();
    const exists = topics.find(t => t.id === topic.id);
    
    if (!exists) {
      topics.push({
        ...topic,
        addedAt: new Date().toISOString(),
        notes: ''
      });
      storage.set(STORAGE_KEYS.WEAK_TOPICS, topics);
    }
  },

  updateNotes: (topicId, notes) => {
    const topics = weakTopicsStorage.getTopics();
    const topic = topics.find(t => t.id === topicId);
    
    if (topic) {
      topic.notes = notes;
      storage.set(STORAGE_KEYS.WEAK_TOPICS, topics);
    }
  },

  removeTopic: (topicId) => {
    const topics = weakTopicsStorage.getTopics();
    const filtered = topics.filter(t => t.id !== topicId);
    storage.set(STORAGE_KEYS.WEAK_TOPICS, filtered);
  }
};

// Project steps
export const projectStorage = {
  getProgress: () => {
    return storage.get(STORAGE_KEYS.PROJECT_STEPS) || {};
  },

  markStepComplete: (stepId) => {
    const progress = projectStorage.getProgress();
    progress[stepId] = {
      completed: true,
      completedAt: new Date().toISOString()
    };
    storage.set(STORAGE_KEYS.PROJECT_STEPS, progress);
  },

  isStepComplete: (stepId) => {
    const progress = projectStorage.getProgress();
    return progress[stepId]?.completed || false;
  }
};

// Exam results
export const examStorage = {
  getResults: () => {
    return storage.get(STORAGE_KEYS.EXAM_RESULTS) || [];
  },

  saveResult: (result) => {
    const results = examStorage.getResults();
    results.push({
      ...result,
      completedAt: new Date().toISOString()
    });
    storage.set(STORAGE_KEYS.EXAM_RESULTS, results);
  },

  getLatestResult: (module) => {
    const results = examStorage.getResults();
    const moduleResults = results.filter(r => r.module === module);
    return moduleResults[moduleResults.length - 1] || null;
  }
};

// Study streak
export const streakStorage = {
  getStreak: () => {
    return storage.get(STORAGE_KEYS.STUDY_STREAK) || {
      current: 0,
      lastStudyDate: null
    };
  },

  updateStreak: () => {
    const streak = streakStorage.getStreak();
    const today = new Date().toDateString();
    const lastDate = streak.lastStudyDate ? new Date(streak.lastStudyDate).toDateString() : null;

    if (lastDate === today) {
      // Already studied today
      return streak.current;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    if (lastDate === yesterdayStr) {
      // Continuing streak
      streak.current += 1;
    } else {
      // Streak broken, start new
      streak.current = 1;
    }

    streak.lastStudyDate = new Date().toISOString();
    storage.set(STORAGE_KEYS.STUDY_STREAK, streak);
    return streak.current;
  }
};

// Calculate overall progress
export const calculateProgress = () => {
  const totalLessons = 25; // Update based on actual count
  const totalExercises = 26;
  const totalDays = 30;

  const completedLessons = lessonStorage.getCompletedCount();
  const completedExercises = exerciseStorage.getCompletedCount();
  const completedDays = studyPlanStorage.getCompletedDays();

  const totalItems = totalLessons + totalExercises + totalDays;
  const completedItems = completedLessons + completedExercises + completedDays;

  return Math.round((completedItems / totalItems) * 100);
};
