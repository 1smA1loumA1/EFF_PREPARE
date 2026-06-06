// Achievement system for tracking user accomplishments

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  category: 'progress' | 'streak' | 'completion' | 'mastery';
  requirement: number; // Target value to achieve
  earned: boolean;
  earnedAt?: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  // Progress achievements
  {
    id: 'first-lesson',
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: 'BookOpen',
    category: 'progress',
    requirement: 1,
    earned: false
  },
  {
    id: 'lesson-completer',
    name: 'Lesson Completer',
    description: 'Complete 10 lessons',
    icon: 'Bookmark',
    category: 'progress',
    requirement: 10,
    earned: false
  },
  {
    id: 'lesson-master',
    name: 'Lesson Master',
    description: 'Complete all lessons',
    icon: 'Trophy',
    category: 'progress',
    requirement: 25,
    earned: false
  },
  
  // Exercise achievements
  {
    id: 'first-exercise',
    name: 'First Practice',
    description: 'Solve your first exercise',
    icon: 'Dumbbell',
    category: 'progress',
    requirement: 1,
    earned: false
  },
  {
    id: 'exercise-novice',
    name: 'Exercise Novice',
    description: 'Solve 5 exercises',
    icon: 'Activity',
    category: 'progress',
    requirement: 5,
    earned: false
  },
  {
    id: 'exercise-adept',
    name: 'Exercise Adept',
    description: 'Solve all exercises',
    icon: 'Award',
    category: 'progress',
    requirement: 26,
    earned: false
  },
  
  // Streak achievements
  {
    id: 'streak-starter',
    name: 'Getting Started',
    description: 'Maintain a 3-day study streak',
    icon: 'Flame',
    category: 'streak',
    requirement: 3,
    earned: false
  },
  {
    id: 'streak-warrior',
    name: 'Study Warrior',
    description: 'Maintain a 7-day study streak',
    icon: 'Zap',
    category: 'streak',
    requirement: 7,
    earned: false
  },
  {
    id: 'streak-legend',
    name: 'Study Legend',
    description: 'Maintain a 14-day study streak',
    icon: 'Crown',
    category: 'streak',
    requirement: 14,
    earned: false
  },
  
  // Exam achievements
  {
    id: 'exam-taker',
    name: 'First Attempt',
    description: 'Take your first exam',
    icon: 'Target',
    category: 'completion',
    requirement: 1,
    earned: false
  },
  {
    id: 'exam-passer',
    name: 'Passing Grade',
    description: 'Score 70% or higher on an exam',
    icon: 'CheckCircle',
    category: 'completion',
    requirement: 70,
    earned: false
  },
  {
    id: 'exam-ace',
    name: 'Exam Ace',
    description: 'Score 90% or higher on an exam',
    icon: 'Star',
    category: 'completion',
    requirement: 90,
    earned: false
  },
  
  // Module mastery achievements
  {
    id: 'sql-learner',
    name: 'SQL Learner',
    description: 'Complete all SQL lessons',
    icon: 'Database',
    category: 'mastery',
    requirement: 7,
    earned: false
  },
  {
    id: 'laravel-learner',
    name: 'Laravel Learner',
    description: 'Complete all Laravel lessons',
    icon: 'Server',
    category: 'mastery',
    requirement: 7,
    earned: false
  },
  {
    id: 'react-learner',
    name: 'React Learner',
    description: 'Complete all React lessons',
    icon: 'Globe',
    category: 'mastery',
    requirement: 8,
    earned: false
  },
  {
    id: 'mongodb-learner',
    name: 'MongoDB Learner',
    description: 'Complete all MongoDB lessons',
    icon: 'Leaf',
    category: 'mastery',
    requirement: 5,
    earned: false
  }
];

const ACHIEVEMENT_STORAGE_KEY = 'eff_achievements';

// Generic achievement storage functions
export const achievementStorage = {
  getAchievements: (): Achievement[] => {
    try {
      const item = localStorage.getItem(ACHIEVEMENT_STORAGE_KEY);
      if (item) {
        const parsed = JSON.parse(item);
        // Merge with default achievements to ensure we have all definitions
        return ACHIEVEMENTS.map(defaultAchievement => {
          const savedAchievement = parsed.find((a: Achievement) => a.id === defaultAchievement.id);
          return savedAchievement || defaultAchievement;
        });
      }
      return ACHIEVEMENTS;
    } catch (error) {
      console.error('Error reading achievements from localStorage:', error);
      return ACHIEVEMENTS;
    }
  },

  saveAchievements: (achievements: Achievement[]): void => {
    try {
      localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, JSON.stringify(achievements));
    } catch (error) {
      console.error('Error saving achievements to localStorage:', error);
    }
  },

  updateAchievement: (achievementId: string, updates: Partial<Achievement>): void => {
    try {
      const achievements = achievementStorage.getAchievements();
      const index = achievements.findIndex(a => a.id === achievementId);
      if (index !== -1) {
        achievements[index] = { ...achievements[index], ...updates };
        achievementStorage.saveAchievements(achievements);
      }
    } catch (error) {
      console.error('Error updating achievement:', error);
    }
  },

  checkAndUpdateAchievements: (
    lessonsCompleted: number,
    exercisesSolved: number,
    studyStreak: number,
    examResults: { score: number; module: string }[]
  ): Achievement[] => {
    const achievements = achievementStorage.getAchievements();
    let updated = false;

    // Check progress achievements
    achievements.forEach(achievement => {
      if (achievement.earned) return;

      let currentValue = 0;
      switch (achievement.id) {
        case 'first-lesson':
        case 'lesson-completer':
        case 'lesson-master':
          currentValue = lessonsCompleted;
          break;
        case 'first-exercise':
        case 'exercise-novice':
        case 'exercise-adept':
          currentValue = exercisesSolved;
          break;
        case 'streak-starter':
        case 'streak-warrior':
        case 'streak-legend':
          currentValue = studyStreak;
          break;
        case 'exam-taker':
          currentValue = examResults.length;
          break;
        case 'exam-passer':
        case 'exam-ace':
          const maxScore = Math.max(...examResults.map(r => r.score), 0);
          currentValue = maxScore;
          break;
        case 'sql-learner':
        case 'laravel-learner':
        case 'react-learner':
        case 'mongodb-learner':
          // These would need module-specific tracking - simplified for now
          currentValue = lessonsCompleted; // Placeholder
          break;
      }

      if (currentValue >= achievement.requirement) {
        achievement.earned = true;
        achievement.earnedAt = new Date().toISOString();
        updated = true;
      }
    });

    if (updated) {
      achievementStorage.saveAchievements(achievements);
    }

    return achievements;
  }
};

export default achievementStorage;