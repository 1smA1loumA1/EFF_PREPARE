import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, Clock, BarChart3, CheckCircle2, PlayCircle } from 'lucide-react';
import { lessons } from '../data/lessons';
import { lessonStorage } from '../utils/storage.ts';
import { colors } from '../theme/colors.ts';

const Lessons = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [lessonsWithProgress, setLessonsWithProgress] = useState([]);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = () => {
    const withProgress = lessons.map(lesson => ({
      ...lesson,
      completed: lessonStorage.isComplete(lesson.id),
      progress: lessonStorage.isComplete(lesson.id) ? 100 : 0,
    }));
    setLessonsWithProgress(withProgress);
  };

  const modules = ['All', 'SQL', 'Laravel', 'React', 'MongoDB'];

  const filteredLessons = lessonsWithProgress.filter(lesson => {
    const matchesModule = filter === 'All' || lesson.module === filter;
    const matchesSearch = lesson.title.toLowerCase().includes(search.toLowerCase()) ||
                          lesson.module.toLowerCase().includes(search.toLowerCase());
    return matchesModule && matchesSearch;
  });

  const groupedLessons = filteredLessons.reduce((acc, lesson) => {
    if (!acc[lesson.module]) {
      acc[lesson.module] = [];
    }
    acc[lesson.module].push(lesson);
    return acc;
  }, {});

  const completedCount = lessonsWithProgress.filter(l => l.completed).length;

  const getModuleColor = (module) => {
    const colorMap = {
      'SQL': colors.sql,
      'Laravel': colors.laravel,
      'React': colors.react,
      'MongoDB': colors.mongodb,
    };
    return colorMap[module] || colors.primary;
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Courses</h1>
          <p style={styles.subtitle}>Master full-stack development with comprehensive lessons</p>
        </div>
        <div style={styles.stats}>
          <div style={styles.statBadge}>
            <CheckCircle2 size={18} style={{ color: colors.success }} />
            <span>{completedCount} / {lessons.length} completed</span>
          </div>
        </div>
      </div>

      <div style={styles.controls}>
        <div style={styles.searchWrapper}>
          <Search size={18} style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search lessons..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        <div style={styles.filterTabs}>
          {modules.map(module => (
            <button
              key={module}
              style={{
                ...styles.filterTab,
                ...(filter === module ? styles.filterTabActive : {})
              }}
              onClick={() => setFilter(module)}
            >
              {module}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.content}>
        {Object.entries(groupedLessons).map(([module, moduleLessons]) => (
          <div key={module} style={styles.moduleSection}>
            <div style={styles.moduleHeader}>
              <h2 style={styles.moduleTitle}>
                <span style={{ 
                  ...styles.moduleBadge, 
                  backgroundColor: `${getModuleColor(module)}20`,
                  color: getModuleColor(module),
                  border: `1px solid ${getModuleColor(module)}40`
                }}>
                  {module}
                </span>
                <span style={styles.moduleCount}>{moduleLessons.length} lessons</span>
              </h2>
            </div>

            <div style={styles.lessonsGrid}>
              {moduleLessons.map(lesson => (
                <Link
                  key={lesson.id}
                  to={`/lessons/${lesson.id}`}
                  style={{
                    ...styles.lessonCard,
                    ...(lesson.completed ? styles.lessonCardCompleted : {})
                  }}
                >
                  {lesson.completed && (
                    <div style={styles.completedBadge}>
                      <CheckCircle2 size={20} />
                    </div>
                  )}

                  <div style={styles.lessonHeader}>
                    <span style={{ 
                      ...styles.categoryBadge,
                      backgroundColor: `${getModuleColor(lesson.module)}20`,
                      color: getModuleColor(lesson.module),
                      border: `1px solid ${getModuleColor(lesson.module)}40`
                    }}>
                      {lesson.module}
                    </span>
                    <span style={{
                      ...styles.difficultyBadge,
                      ...(lesson.difficulty === 'Beginner' ? styles.difficultyBeginner :
                          lesson.difficulty === 'Intermediate' ? styles.difficultyIntermediate :
                          styles.difficultyAdvanced)
                    }}>
                      {lesson.difficulty}
                    </span>
                  </div>

                  <h3 style={styles.lessonTitle}>{lesson.title}</h3>

                  <div style={styles.lessonMeta}>
                    <div style={styles.metaItem}>
                      <Clock size={14} />
                      <span>{lesson.duration}</span>
                    </div>
                    <div style={styles.metaItem}>
                      <BookOpen size={14} />
                      <span>Lesson {lesson.id}</span>
                    </div>
                  </div>

                  {lesson.progress > 0 && (
                    <div style={styles.progressBar}>
                      <div 
                        style={{ 
                          ...styles.progressFill, 
                          width: `${lesson.progress}%`,
                          backgroundColor: getModuleColor(lesson.module),
                          boxShadow: `0 0 10px ${getModuleColor(lesson.module)}50`
                        }} 
                      />
                    </div>
                  )}

                  <div style={styles.lessonFooter}>
                    <button style={styles.startButton}>
                      <PlayCircle size={16} />
                      {lesson.completed ? 'Review' : 'Start Learning'}
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {filteredLessons.length === 0 && (
          <div style={styles.emptyState}>
            <h3>No lessons found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '32px',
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
  stats: {
    display: 'flex',
    gap: '12px',
  },
  statBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '8px',
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  controls: {
    marginBottom: '32px',
  },
  searchWrapper: {
    position: 'relative',
    marginBottom: '20px',
    maxWidth: '500px',
  },
  searchIcon: {
    position: 'absolute',
    left: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: colors.textMuted,
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px 12px 44px',
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '8px',
    color: colors.textPrimary,
    fontSize: '0.95rem',
  },
  filterTabs: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  filterTab: {
    padding: '8px 16px',
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '8px',
    color: colors.textSecondary,
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  filterTabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    color: colors.textPrimary,
    boxShadow: `0 0 20px ${colors.primaryGlow}`,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '48px',
  },
  moduleSection: {
    marginBottom: '24px',
  },
  moduleHeader: {
    marginBottom: '24px',
  },
  moduleTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    fontSize: '1.75rem',
    fontWeight: '600',
    color: colors.textPrimary,
  },
  moduleBadge: {
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
  },
  moduleCount: {
    fontSize: '1rem',
    color: colors.textMuted,
    fontWeight: '400',
  },
  lessonsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '20px',
  },
  lessonCard: {
    position: 'relative',
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: '24px',
    textDecoration: 'none',
    transition: 'all 0.25s ease',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
  },
  lessonCardCompleted: {
    borderColor: colors.success,
    backgroundColor: `${colors.success}08`,
  },
  completedBadge: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: colors.success,
    color: colors.textPrimary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: `0 0 20px ${colors.successGlow}`,
  },
  lessonHeader: {
    display: 'flex',
    gap: '8px',
    marginBottom: '16px',
    flexWrap: 'wrap',
  },
  categoryBadge: {
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  difficultyBadge: {
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  difficultyBeginner: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    color: colors.success,
    border: '1px solid rgba(16, 185, 129, 0.3)',
  },
  difficultyIntermediate: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    color: colors.warning,
    border: '1px solid rgba(245, 158, 11, 0.3)',
  },
  difficultyAdvanced: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    color: colors.danger,
    border: '1px solid rgba(239, 68, 68, 0.3)',
  },
  lessonTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: '16px',
    lineHeight: '1.4',
  },
  lessonMeta: {
    display: 'flex',
    gap: '16px',
    marginBottom: '16px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: colors.textSecondary,
    fontSize: '0.85rem',
  },
  progressBar: {
    height: '4px',
    backgroundColor: colors.bgElevated,
    borderRadius: '2px',
    overflow: 'hidden',
    marginBottom: '16px',
  },
  progressFill: {
    height: '100%',
    borderRadius: '2px',
    transition: 'width 0.5s ease',
  },
  lessonFooter: {
    marginTop: 'auto',
    paddingTop: '16px',
    borderTop: `1px solid ${colors.border}`,
  },
  startButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '10px',
    backgroundColor: 'transparent',
    color: colors.primary,
    border: `1px solid ${colors.primary}`,
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  emptyState: {
    textAlign: 'center',
    padding: '80px 20px',
    color: colors.textMuted,
  },
};

export default Lessons;
