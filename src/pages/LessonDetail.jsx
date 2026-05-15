import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { lessonStorage, streakStorage } from '../utils/storage';
import './LessonDetail.css';

function LessonDetail() {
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
    return <div className="loading">Loading lesson...</div>;
  }

  const currentIndex = lessons.findIndex(l => l.id === parseInt(id));
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < lessons.length - 1;

  return (
    <div className="lesson-detail">
      <div className="lesson-breadcrumb">
        <Link to="/lessons">← Back to Lessons</Link>
      </div>

      <div className="lesson-detail-header">
        <div className="lesson-title-section">
          <h1>{lesson.title}</h1>
          <div className="lesson-badges">
            <span className={`badge badge-${lesson.module.toLowerCase()}`}>{lesson.module}</span>
            <span className={`badge badge-${lesson.difficulty.toLowerCase()}`}>{lesson.difficulty}</span>
            <span className="lesson-duration">⏱️ {lesson.duration}</span>
          </div>
        </div>

        {completed && (
          <div className="completed-indicator">
            <span className="check-icon">✓</span>
            <span>Completed</span>
          </div>
        )}
      </div>

      <div className="lesson-content-wrapper">
        <div className="lesson-content">
          <div dangerouslySetInnerHTML={{ __html: lesson.content.replace(/\n/g, '<br/>').replace(/```/g, '<pre><code>').replace(/```/g, '</code></pre>') }} />
        </div>

        <div className="lesson-actions">
          {!completed && (
            <button onClick={handleMarkComplete} className="btn btn-success">
              Mark as Complete
            </button>
          )}

          <div className="lesson-navigation">
            <button
              onClick={handlePrevious}
              disabled={!hasPrevious}
              className="btn btn-secondary"
            >
              ← Previous
            </button>
            <button
              onClick={handleNext}
              disabled={!hasNext}
              className="btn btn-primary"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LessonDetail;