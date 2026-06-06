import { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Clock, Target } from 'lucide-react';
import { studyPlan } from '../data/studyPlan';
import { studyPlanStorage, streakStorage } from '../utils/storage.ts';
import { colors } from '../theme/colors.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { getTranslatedStudyPlan } from '../utils/contentTranslation.ts';

const StudyPlan = () => {
  const { t, language } = useLanguage();
  const [planWithProgress, setPlanWithProgress] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    loadPlan();
  }, [language]);

  const loadPlan = () => {
    const withProgress = studyPlan.map(day => {
      const translated = getTranslatedStudyPlan(day.day, language);
      return {
        ...day,
        ...(translated || {}),
        completed: studyPlanStorage.isDayComplete(day.day)
      };
    });
    setPlanWithProgress(withProgress);
  };

  const handleToggleDay = (day) => {
    if (studyPlanStorage.isDayComplete(day)) {
      return;
    }
    studyPlanStorage.markDayComplete(day);
    streakStorage.updateStreak();
    loadPlan();
  };

  const handleResetProgress = () => {
    if (confirm(t('common.resetConfirm') || 'Are you sure you want to reset all progress? This cannot be undone.')) {
      // Clear study plan progress
      localStorage.removeItem('eff_study_plan');
      // Clear streak
      localStorage.removeItem('eff_streak');
      // Clear lessons progress
      localStorage.removeItem('eff_lessons_progress');
      // Clear exercises progress
      localStorage.removeItem('eff_exercises_progress');
      // Clear exam results
      localStorage.removeItem('eff_exam_results');
      // Clear weak topics
      localStorage.removeItem('eff_weak_topics');
      // Clear project progress
      localStorage.removeItem('eff_project_progress');
      // Clear video progress
      localStorage.removeItem('eff_videos_progress');
      
      // Reload the page
      window.location.reload();
    }
  };

  const modules = [t('studyPlan.all'), 'SQL', 'Laravel', 'React', 'MongoDB', t('modules.mixed')];

  const filteredPlan = planWithProgress.filter(day => {
    if (filter === t('studyPlan.all') || filter === 'All') return true;
    if (filter === t('modules.mixed')) return day.module === 'Mixed';
    return day.module === filter;
  });

  const completedDays = planWithProgress.filter(d => d.completed).length;
  const progressPercent = Math.round((completedDays / studyPlan.length) * 100);

  const getModuleColor = (module) => {
    const colorMap = {
      'SQL': colors.sql,
      'Laravel': colors.laravel,
      'React': colors.react,
      'MongoDB': colors.mongodb,
      'Mixed': colors.gold,
    };
    return colorMap[module] || colors.primary;
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>{t('studyPlan.title')}</h1>
          <p style={styles.subtitle}>{t('studyPlan.subtitle')}</p>
          <p style={styles.examDate}>🎯 {language === 'ar' ? 'موعد الامتحان: 22 يونيو 2026' : 'Exam Date: June 22, 2026'} - {language === 'ar' ? '20 يومًا للتحضير' : '20 Days to Prepare'}</p>
        </div>
        <button onClick={handleResetProgress} style={styles.resetButton}>
          🔄 {language === 'ar' ? 'إعادة تعيين التقدم' : 'Reset Progress'}
        </button>
      </div>

      <div style={styles.overview}>
        <div style={styles.progressCard}>
          <div style={styles.progressHeader}>
            <Calendar size={32} style={{ color: colors.primary }} />
            <div>
              <h3 style={styles.progressTitle}>{t('studyPlan.yourProgress')}</h3>
              <p style={styles.progressSubtitle}>{completedDays} {t('studyPlan.daysCompleted')}</p>
            </div>
          </div>

          <div style={styles.progressCircle}>
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle
                cx="70"
                cy="70"
                r="60"
                fill="none"
                stroke={colors.bgElevated}
                strokeWidth="12"
              />
              <circle
                cx="70"
                cy="70"
                r="60"
                fill="none"
                stroke={colors.primary}
                strokeWidth="12"
                strokeDasharray={`${progressPercent * 3.77} 377`}
                strokeLinecap="round"
                transform="rotate(-90 70 70)"
                style={{ filter: 'drop-shadow(0 0 10px rgba(79, 142, 247, 0.6))' }}
              />
            </svg>
            <div style={styles.progressValue}>
              <span style={styles.progressNumber}>{progressPercent}%</span>
              <span style={styles.progressLabel}>{t('studyPlan.complete')}</span>
            </div>
          </div>
        </div>

        <div style={styles.filterCard}>
          <h3 style={styles.filterTitle}>{t('studyPlan.filterByModule')}</h3>
          <div style={styles.filterButtons}>
            {modules.map(module => (
              <button
                key={module}
                style={{
                  ...styles.filterButton,
                  ...(filter === module ? styles.filterButtonActive : {})
                }}
                onClick={() => setFilter(module)}
              >
                {module}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.timeline}>
        {filteredPlan.map(day => (
          <div 
            key={day.day} 
            style={{
              ...styles.dayCard,
              ...(day.completed ? styles.dayCardCompleted : {})
            }}
          >
            <div style={styles.dayHeader}>
              <div style={{
                ...styles.dayNumber,
                backgroundColor: day.completed ? colors.success : getModuleColor(day.module),
                boxShadow: day.completed 
                  ? `0 0 20px ${colors.successGlow}`
                  : `0 0 20px ${getModuleColor(day.module)}50`
              }}>
                {day.completed ? (
                  <CheckCircle2 size={24} />
                ) : (
                  <>
                    <span style={styles.dayLabel}>{t('studyPlan.day')}</span>
                    <span style={styles.dayValue}>{day.day}</span>
                  </>
                )}
              </div>

              <span style={{
                ...styles.moduleBadge,
                backgroundColor: `${getModuleColor(day.module)}20`,
                color: getModuleColor(day.module),
                border: `1px solid ${getModuleColor(day.module)}40`
              }}>
                {day.module}
              </span>
            </div>

            <div style={styles.dayContent}>
              <h3 style={styles.dayTopic}>{day.topic}</h3>
              
              <div style={styles.dayMeta}>
                <div style={styles.metaItem}>
                  <Clock size={16} />
                  <span>{day.estimatedTime}</span>
                </div>
                <div style={styles.metaItem}>
                  <Target size={16} />
                  <span>{day.tasks.length} {t('studyPlan.tasks')}</span>
                </div>
              </div>

              <ul style={styles.taskList}>
                {day.tasks.map((task, index) => (
                  <li key={index} style={styles.taskItem}>
                    {task}
                  </li>
                ))}
              </ul>
            </div>

            <div style={styles.dayFooter}>
              <button
                onClick={() => handleToggleDay(day.day)}
                disabled={day.completed}
                style={{
                  ...styles.completeButton,
                  ...(day.completed ? styles.completeButtonDisabled : {})
                }}
              >
                {day.completed ? (
                  <>
                    <CheckCircle2 size={18} />
                    {t('studyPlan.completedBtn')}
                  </>
                ) : (
                  t('studyPlan.markComplete')
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredPlan.length === 0 && (
        <div style={styles.emptyState}>
          <h3>{t('studyPlan.noDays')}</h3>
          <p>{t('studyPlan.tryAdjusting')}</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  page: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: colors.textSecondary,
  },
  examDate: {
    fontSize: '1rem',
    color: colors.gold,
    fontWeight: '600',
    marginTop: '8px',
    padding: '8px 16px',
    backgroundColor: `${colors.gold}15`,
    borderRadius: '8px',
    display: 'inline-block',
    border: `1px solid ${colors.gold}40`,
  },
  resetButton: {
    padding: '12px 24px',
    backgroundColor: colors.danger,
    color: colors.textPrimary,
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
  },
  overview: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '24px',
    marginBottom: '40px',
  },
  progressCard: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  progressHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '24px',
    width: '100%',
  },
  progressTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: '4px',
  },
  progressSubtitle: {
    fontSize: '0.85rem',
    color: colors.textSecondary,
  },
  progressCircle: {
    position: 'relative',
    width: '140px',
    height: '140px',
  },
  progressValue: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
  },
  progressNumber: {
    display: 'block',
    fontSize: '2rem',
    fontWeight: '700',
    color: colors.primary,
    lineHeight: '1',
  },
  progressLabel: {
    display: 'block',
    fontSize: '0.85rem',
    color: colors.textSecondary,
    marginTop: '4px',
  },
  filterCard: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: '24px',
  },
  filterTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: '16px',
  },
  filterButtons: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  filterButton: {
    padding: '8px 16px',
    backgroundColor: colors.bgElevated,
    border: `1px solid ${colors.border}`,
    borderRadius: '8px',
    color: colors.textSecondary,
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    color: colors.textPrimary,
    boxShadow: `0 0 20px ${colors.primaryGlow}`,
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  dayCard: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: '24px',
    transition: 'all 0.25s ease',
  },
  dayCardCompleted: {
    borderColor: colors.success,
    backgroundColor: `${colors.success}08`,
  },
  dayHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '20px',
    borderBottom: `1px solid ${colors.border}`,
  },
  dayNumber: {
    width: '64px',
    height: '64px',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.textPrimary,
  },
  dayLabel: {
    fontSize: '0.7rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    fontWeight: '600',
  },
  dayValue: {
    fontSize: '1.5rem',
    fontWeight: '700',
    lineHeight: '1',
  },
  moduleBadge: {
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  dayContent: {
    marginBottom: '20px',
  },
  dayTopic: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: '16px',
  },
  dayMeta: {
    display: 'flex',
    gap: '20px',
    marginBottom: '20px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: colors.textSecondary,
    fontSize: '0.9rem',
  },
  taskList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  taskItem: {
    padding: '12px 16px',
    marginBottom: '8px',
    backgroundColor: colors.bgElevated,
    borderRadius: '8px',
    color: colors.textSecondary,
    fontSize: '0.95rem',
    position: 'relative',
    paddingLeft: '40px',
  },
  dayFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  completeButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    backgroundColor: colors.primary,
    color: colors.textPrimary,
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: `0 4px 12px ${colors.primaryGlow}`,
  },
  completeButtonDisabled: {
    backgroundColor: colors.success,
    cursor: 'not-allowed',
    boxShadow: `0 4px 12px ${colors.successGlow}`,
  },
  emptyState: {
    textAlign: 'center',
    padding: '80px 20px',
    color: colors.textMuted,
  },
};

export default StudyPlan;
