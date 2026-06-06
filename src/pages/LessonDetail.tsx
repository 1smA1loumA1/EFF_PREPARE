import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, Clock, BarChart3 } from 'lucide-react';
import { lessons } from '../data/lessons';
import { lessonStorage, streakStorage } from '../utils/storage.ts';
import { colors } from '../theme/colors.ts';

const LessonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const lessonData = lessons.find(l => l.id === parseInt(id));
    if (lessonData) {
      setLesson(lessonData);
      setCompleted(lessonStorage.isComplete(lessonData.id));
    }
  }, [id]);

  const handleMarkComplete = () => {
    if (lesson) {
      lessonStorage.markComplete(lesson.id);
      streakStorage.updateStreak();
      setCompleted(true);
    }
  };

  const handleNext = () => {
    const currentIndex = lessons.findIndex(l => l.id === parseInt(id));
    if (currentIndex < lessons.length - 1) {
      navigate(`/lessons/${lessons[currentIndex + 1].id}`);
    }
  };

  const handlePrevious = () => {
    const currentIndex = lessons.findIndex(l => l.id === parseInt(id));
    if (currentIndex > 0) {
      navigate(`/lessons/${lessons[currentIndex - 1].id}`);
    }
  };

  if (!lesson) {
    return <div style={styles.loading}>Loading lesson...</div>;
  }

  const currentIndex = lessons.findIndex(l => l.id === parseInt(id));
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < lessons.length - 1;

  const getModuleColor = (module) => {
    const colorMap = {
      'SQL': colors.sql,
      'Laravel': colors.laravel,
      'React': colors.react,
      'MongoDB': colors.mongodb,
    };
    return colorMap[module] || colors.primary;
  };

  const renderContent = (content) => {
    // Simple markdown-like rendering
    const lines = content.split('\n');
    const elements = [];
    let inCodeBlock = false;
    let codeContent = [];
    let codeLanguage = '';

    lines.forEach((line, index) => {
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          // End code block
          elements.push(
            <pre key={`code-${index}`} style={styles.codeBlock}>
              <code>{codeContent.join('\n')}</code>
            </pre>
          );
          codeContent = [];
          inCodeBlock = false;
        } else {
          // Start code block
          codeLanguage = line.replace('```', '');
          inCodeBlock = true;
        }
      } else if (inCodeBlock) {
        codeContent.push(line);
      } else if (line.startsWith('# ')) {
        elements.push(<h1 key={index} style={styles.h1}>{line.replace('# ', '')}</h1>);
      } else if (line.startsWith('## ')) {
        elements.push(<h2 key={index} style={styles.h2}>{line.replace('## ', '')}</h2>);
      } else if (line.startsWith('### ')) {
        elements.push(<h3 key={index} style={styles.h3}>{line.replace('### ', '')}</h3>);
      } else if (line.startsWith('- ')) {
        elements.push(<li key={index} style={styles.li}>{line.replace('- ', '')}</li>);
      } else if (line.trim() === '') {
        elements.push(<br key={index} />);
      } else {
        elements.push(<p key={index} style={styles.p}>{line}</p>);
      }
    });

    return elements;
  };

  return (
    <div style={styles.page}>
      <div style={styles.breadcrumb}>
        <Link to="/lessons" style={styles.backLink}>
          <ArrowLeft size={18} />
          Back to Courses
        </Link>
      </div>

      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.badges}>
            <span style={{ 
              ...styles.moduleBadge,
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

          <h1 style={styles.title}>{lesson.title}</h1>

          <div style={styles.meta}>
            <div style={styles.metaItem}>
              <Clock size={18} />
              <span>{lesson.duration}</span>
            </div>
            <div style={styles.metaItem}>
              <BarChart3 size={18} />
              <span>Lesson {lesson.id} of {lessons.length}</span>
            </div>
          </div>
        </div>

        {completed && (
          <div style={styles.completedIndicator}>
            <CheckCircle2 size={24} />
            <span>Completed</span>
          </div>
        )}
      </div>

      <div style={styles.content}>
        <div style={styles.lessonContent}>
          {renderContent(lesson.content)}
        </div>

        <div style={styles.actions}>
          <div style={styles.navigation}>
            <button
              onClick={handlePrevious}
              disabled={!hasPrevious}
              style={{
                ...styles.navButton,
                ...(hasPrevious ? {} : styles.navButtonDisabled)
              }}
            >
              <ChevronLeft size={20} />
              Previous
            </button>

            {!completed && (
              <button onClick={handleMarkComplete} style={styles.completeButton}>
                <CheckCircle2 size={20} />
                Mark as Complete
              </button>
            )}

            <button
              onClick={handleNext}
              disabled={!hasNext}
              style={{
                ...styles.navButton,
                ...styles.navButtonPrimary,
                ...(hasNext ? {} : styles.navButtonDisabled)
              }}
            >
              Next
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    maxWidth: '900px',
    margin: '0 auto',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '60px 20px',
    color: colors.textSecondary,
    fontSize: '1.1rem',
  },
  breadcrumb: {
    marginBottom: '24px',
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: colors.textSecondary,
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'color 0.2s ease',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '24px',
    marginBottom: '32px',
    padding: '32px',
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
  },
  headerContent: {
    flex: 1,
  },
  badges: {
    display: 'flex',
    gap: '8px',
    marginBottom: '16px',
    flexWrap: 'wrap',
  },
  moduleBadge: {
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  difficultyBadge: {
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '0.85rem',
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
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: '16px',
    lineHeight: '1.3',
  },
  meta: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: colors.textSecondary,
    fontSize: '0.95rem',
  },
  completedIndicator: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    padding: '16px',
    backgroundColor: `${colors.success}15`,
    border: `2px solid ${colors.success}`,
    borderRadius: '12px',
    color: colors.success,
    fontWeight: '600',
  },
  content: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: '40px',
  },
  lessonContent: {
    marginBottom: '40px',
    lineHeight: '1.8',
  },
  h1: {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: '32px',
    marginBottom: '16px',
  },
  h2: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: '28px',
    marginBottom: '14px',
  },
  h3: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: '24px',
    marginBottom: '12px',
  },
  p: {
    color: colors.textSecondary,
    marginBottom: '12px',
    fontSize: '1rem',
  },
  li: {
    color: colors.textSecondary,
    marginBottom: '8px',
    marginLeft: '24px',
    fontSize: '1rem',
  },
  codeBlock: {
    backgroundColor: '#1a1f2e',
    padding: '20px',
    borderRadius: '8px',
    overflowX: 'auto',
    margin: '20px 0',
    border: `1px solid ${colors.border}`,
  },
  actions: {
    paddingTop: '32px',
    borderTop: `2px solid ${colors.border}`,
  },
  navigation: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  navButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    backgroundColor: colors.bgElevated,
    color: colors.textPrimary,
    border: `1px solid ${colors.border}`,
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  navButtonPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    boxShadow: `0 4px 12px ${colors.primaryGlow}`,
  },
  navButtonDisabled: {
    opacity: 0.4,
    cursor: 'not-allowed',
  },
  completeButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    backgroundColor: colors.success,
    color: colors.textPrimary,
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: `0 4px 12px ${colors.successGlow}`,
  },
};

export default LessonDetail;
