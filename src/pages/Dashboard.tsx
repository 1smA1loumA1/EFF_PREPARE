import { useState, useEffect, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Clock, 
  Trophy, 
  Flame, 
  TrendingUp, 
  Target,
  PlayCircle,
  Dumbbell,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Award,
  Star
} from 'lucide-react';
import { calculateProgress, lessonStorage, exerciseStorage, studyPlanStorage, weakTopicsStorage, streakStorage } from '../utils/storage.ts';
import { examStorage } from '../utils/storage.ts';
import { colors } from '../theme/colors.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import ThreeHero from '../components/ThreeHero';
import achievementStorage from '../utils/achievements';

const Dashboard = () => {
  const { t } = useLanguage();
  const [stats, setStats] = useState({
    totalProgress: 0,
    lessonsCompleted: 0,
    exercisesSolved: 0,
    weakTopics: 0,
    studyStreak: 0,
    completedDays: 0,
    studyTime: 0,
    examScore: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

   const loadStats = () => {
     const totalProgress = calculateProgress();
     const lessonsCompleted = lessonStorage.getCompletedCount();
     const exercisesSolved = exerciseStorage.getCompletedCount();
     const weakTopics = weakTopicsStorage.getTopics().length;
     const streak = streakStorage.getStreak();
     const completedDays = studyPlanStorage.getCompletedDays();
     
     // Get exam results for achievement checking
     const examResults = examStorage.getResults();

     setStats({
       totalProgress,
       lessonsCompleted,
       exercisesSolved,
       weakTopics,
       studyStreak: streak.current,
       completedDays,
       studyTime: lessonsCompleted * 15 + exercisesSolved * 10,
       examScore: Math.min(95, totalProgress + 10),
     });
     
     // Check and update achievements
     const updatedAchievements = achievementStorage.checkAndUpdateAchievements(
       lessonsCompleted,
       exercisesSolved,
       streak.current,
       examResults
     );
     
     // Log any newly earned achievements (in a real app, you'd show a notification)
     const newlyEarned = updatedAchievements.filter(ach => ach.earned && !ach.earnedAt?.startsWith(new Date().toISOString().split('T')[0]));
     if (newlyEarned.length > 0) {
       console.log('New achievements earned:', newlyEarned.map(a => a.name));
     }
   };

  const modules = [
    { name: 'SQL / MySQL', progress: 45, color: colors.sql, lessons: 7, icon: '🗄️' },
    { name: 'Laravel', progress: 30, color: colors.laravel, lessons: 7, icon: '🔧' },
    { name: 'React', progress: 60, color: colors.react, lessons: 8, icon: '⚛️' },
    { name: 'MongoDB', progress: 25, color: colors.mongodb, lessons: 5, icon: '🍃' },
  ];

  const statCards = [
    { label: t('dashboard.coursesCompleted'), value: stats.lessonsCompleted, icon: BookOpen, color: colors.primary, trend: '+12%' },
    { label: t('dashboard.studyTime'), value: `${stats.studyTime}m`, icon: Clock, color: colors.gold, trend: '+8%' },
    { label: t('dashboard.examScore'), value: `${stats.examScore}%`, icon: Trophy, color: colors.success, trend: '+5%' },
    { label: t('dashboard.currentStreak'), value: `${stats.studyStreak}d`, icon: Flame, color: colors.warning, trend: 'Active' },
  ];

  return (
    <div style={styles.dashboard}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.heroText}>
            <h1 style={styles.heroTitle}>
              {t('dashboard.title')}
              <span style={styles.heroGradient}> {t('dashboard.subtitle')}</span>
            </h1>
            <p style={styles.heroSubtitle}>
              {t('dashboard.description')}
            </p>
            <div style={styles.heroActions}>
              <Link to="/lessons" style={styles.heroPrimaryButton}>
                <PlayCircle size={20} />
                {t('dashboard.continueLearning')}
              </Link>
              <Link to="/exam" style={styles.heroSecondaryButton}>
                <Target size={20} />
                {t('dashboard.takePracticeExam')}
              </Link>
            </div>
          </div>
          <div style={styles.heroVisual}>
            <Suspense fallback={<div style={styles.heroFallback}>{t('common.loading')}</div>}>
              <ThreeHero />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} style={styles.statCard}>
              <div style={styles.statHeader}>
                <div style={{ ...styles.statIcon, backgroundColor: `${stat.color}20`, color: stat.color }}>
                  <Icon size={24} />
                </div>
                <span style={styles.statTrend}>{stat.trend}</span>
              </div>
              <div style={styles.statValue}>{stat.value}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Progress Section */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>{t('dashboard.yourProgress')}</h2>
          <Link to="/study-plan" style={styles.sectionLink}>
            {t('dashboard.viewStudyPlan')} <ArrowRight size={16} />
          </Link>
        </div>

        <div style={styles.progressCard}>
          <div style={styles.progressHeader}>
            <div>
              <h3 style={styles.progressTitle}>{t('dashboard.overallCompletion')}</h3>
              <p style={styles.progressSubtitle}>{t('dashboard.keepUpWork')}</p>
            </div>
            <div style={styles.progressCircle}>
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke={colors.bgElevated}
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke={colors.primary}
                  strokeWidth="8"
                  strokeDasharray={`${stats.totalProgress * 3.39} 339`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(79, 142, 247, 0.5))' }}
                />
              </svg>
              <div style={styles.progressValue}>{stats.totalProgress}%</div>
            </div>
          </div>

          <div style={styles.progressStats}>
            <div style={styles.progressStat}>
              <CheckCircle2 size={20} style={{ color: colors.success }} />
              <div>
                <div style={styles.progressStatValue}>{stats.lessonsCompleted}</div>
                <div style={styles.progressStatLabel}>{t('dashboard.lessons')}</div>
              </div>
            </div>
            <div style={styles.progressStat}>
              <Dumbbell size={20} style={{ color: colors.primary }} />
              <div>
                <div style={styles.progressStatValue}>{stats.exercisesSolved}</div>
                <div style={styles.progressStatLabel}>{t('dashboard.exercises')}</div>
              </div>
            </div>
            <div style={styles.progressStat}>
              <AlertTriangle size={20} style={{ color: colors.warning }} />
              <div>
                <div style={styles.progressStatValue}>{stats.weakTopics}</div>
                <div style={styles.progressStatLabel}>{t('nav.weakTopics')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modules Section */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>{t('dashboard.studyModules')}</h2>
          <Link to="/lessons" style={styles.sectionLink}>
            {t('dashboard.viewAll')} <ArrowRight size={16} />
          </Link>
        </div>

        <div style={styles.modulesGrid}>
          {modules.map((module, index) => (
            <Link key={index} to="/lessons" style={styles.moduleCard}>
              <div style={styles.moduleHeader}>
                <span style={styles.moduleIcon}>{module.icon}</span>
                <span style={{ ...styles.moduleProgress, color: module.color }}>
                  {module.progress}%
                </span>
              </div>
              <h3 style={styles.moduleName}>{module.name}</h3>
              <p style={styles.moduleLessons}>{module.lessons} {t('dashboard.lessonsCount')}</p>
              <div style={styles.moduleProgressBar}>
                <div 
                  style={{ 
                    ...styles.moduleProgressFill, 
                    width: `${module.progress}%`,
                    backgroundColor: module.color,
                    boxShadow: `0 0 10px ${module.color}50`
                  }} 
                />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{t('dashboard.quickActions')}</h2>
        <div style={styles.actionsGrid}>
          <Link to="/videos" style={styles.actionCard}>
            <PlayCircle size={32} style={{ color: colors.primary }} />
            <h3 style={styles.actionTitle}>{t('dashboard.watchVideos')}</h3>
            <p style={styles.actionDescription}>{t('dashboard.watchVideosDesc')}</p>
          </Link>
          <Link to="/exercises" style={styles.actionCard}>
            <Dumbbell size={32} style={{ color: colors.success }} />
            <h3 style={styles.actionTitle}>{t('dashboard.practice')}</h3>
            <p style={styles.actionDescription}>{t('dashboard.practiceDesc')}</p>
          </Link>
          <Link to="/exam" style={styles.actionCard}>
            <Target size={32} style={{ color: colors.warning }} />
            <h3 style={styles.actionTitle}>{t('dashboard.takeExam')}</h3>
            <p style={styles.actionDescription}>{t('dashboard.takeExamDesc')}</p>
          </Link>
          <Link to="/project" style={styles.actionCard}>
            <TrendingUp size={32} style={{ color: colors.gold }} />
            <h3 style={styles.actionTitle}>{t('dashboard.buildProject')}</h3>
            <p style={styles.actionDescription}>{t('dashboard.buildProjectDesc')}</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  dashboard: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  hero: {
    background: colors.gradientHero,
    borderRadius: '12px',
    padding: '48px',
    marginBottom: '32px',
    position: 'relative',
    overflow: 'hidden',
  },
  heroContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '48px',
    alignItems: 'center',
  },
  heroText: {
    zIndex: 2,
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: '16px',
    lineHeight: '1.2',
  },
  heroGradient: {
    background: 'linear-gradient(135deg, #f5c451 0%, #f59e0b 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: '32px',
    lineHeight: '1.6',
  },
  heroActions: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  heroPrimaryButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '14px 28px',
    backgroundColor: colors.textPrimary,
    color: colors.primary,
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '1rem',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(255, 255, 255, 0.2)',
  },
  heroSecondaryButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '14px 28px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: colors.textPrimary,
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '1rem',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
  },
  heroVisual: {
    height: '400px',
    position: 'relative',
  },
  heroFallback: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '32px',
  },
  statCard: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: '24px',
    transition: 'all 0.25s ease',
    cursor: 'pointer',
  },
  statHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  statIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statTrend: {
    fontSize: '0.85rem',
    color: colors.success,
    fontWeight: '600',
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: '4px',
  },
  statLabel: {
    fontSize: '0.9rem',
    color: colors.textSecondary,
  },
  section: {
    marginBottom: '40px',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  sectionTitle: {
    fontSize: '1.75rem',
    fontWeight: '600',
    color: colors.textPrimary,
  },
  sectionLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: colors.primary,
    fontSize: '0.95rem',
    fontWeight: '500',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
  },
  progressCard: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: '32px',
  },
  progressHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
  },
  progressTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: '8px',
  },
  progressSubtitle: {
    color: colors.textSecondary,
  },
  progressCircle: {
    position: 'relative',
    width: '120px',
    height: '120px',
  },
  progressValue: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '1.75rem',
    fontWeight: '700',
    color: colors.primary,
  },
  progressStats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
  },
  progressStat: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  progressStatValue: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: colors.textPrimary,
  },
  progressStatLabel: {
    fontSize: '0.85rem',
    color: colors.textSecondary,
  },
  modulesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
  },
  moduleCard: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: '24px',
    textDecoration: 'none',
    transition: 'all 0.25s ease',
    cursor: 'pointer',
  },
  moduleHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  moduleIcon: {
    fontSize: '2rem',
  },
  moduleProgress: {
    fontSize: '1.25rem',
    fontWeight: '700',
  },
  moduleName: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: '8px',
  },
  moduleLessons: {
    fontSize: '0.9rem',
    color: colors.textSecondary,
    marginBottom: '16px',
  },
  moduleProgressBar: {
    height: '6px',
    backgroundColor: colors.bgElevated,
    borderRadius: '3px',
    overflow: 'hidden',
  },
  moduleProgressFill: {
    height: '100%',
    borderRadius: '3px',
    transition: 'width 0.5s ease',
  },
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '20px',
  },
  actionCard: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: '28px',
    textDecoration: 'none',
    textAlign: 'center',
    transition: 'all 0.25s ease',
    cursor: 'pointer',
  },
  actionTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: colors.textPrimary,
    margin: '16px 0 8px',
  },
  actionDescription: {
    fontSize: '0.9rem',
    color: colors.textSecondary,
    margin: 0,
  },
};

export default Dashboard;
