import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { calculateProgress, lessonStorage, exerciseStorage, studyPlanStorage, weakTopicsStorage, streakStorage } from '../utils/storage';
import './Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({
    totalProgress: 0,
    lessonsCompleted: 0,
    exercisesSolved: 0,
    weakTopics: 0,
    studyStreak: 0,
    completedDays: 0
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

    setStats({
      totalProgress,
      lessonsCompleted,
      exercisesSolved,
      weakTopics,
      studyStreak: streak.current,
      completedDays
    });
  };

  const modules = [
    { name: 'SQL / MySQL', color: '#2563eb', lessons: 7, icon: '🗄️' },
    { name: 'Laravel', color: '#ef4444', lessons: 7, icon: '🔧' },
    { name: 'React', color: '#06b6d4', lessons: 8, icon: '⚛️' },
    { name: 'MongoDB', color: '#10b981', lessons: 5, icon: '🍃' }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome to EFF Exam Preparation</h1>
        <p>Track your progress and master Web Full Stack development</p>
      </div>

      <div className="progress-overview">
        <div className="progress-card">
          <h3>Overall Progress</h3>
          <div className="progress-circle">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="var(--bg-tertiary)" strokeWidth="10" />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="10"
                strokeDasharray={`${stats.totalProgress * 2.827} 282.7`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="progress-text">
              <span className="progress-value">{stats.totalProgress}%</span>
              <span className="progress-label">Complete</span>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-content">
              <div className="stat-value">{stats.lessonsCompleted}</div>
              <div className="stat-label">Lessons Completed</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💻</div>
            <div className="stat-content">
              <div className="stat-value">{stats.exercisesSolved}</div>
              <div className="stat-label">Exercises Solved</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⚠️</div>
            <div className="stat-content">
              <div className="stat-value">{stats.weakTopics}</div>
              <div className="stat-label">Weak Topics</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div className="stat-content">
              <div className="stat-value">{stats.studyStreak}</div>
              <div className="stat-label">Day Streak</div>
            </div>
          </div>
        </div>
      </div>

      <div className="modules-section">
        <h2>Study Modules</h2>
        <div className="modules-grid">
          {modules.map(module => (
            <Link to="/lessons" key={module.name} className="module-card" style={{ borderLeftColor: module.color }}>
              <div className="module-icon">{module.icon}</div>
              <div className="module-content">
                <h3>{module.name}</h3>
                <p>{module.lessons} lessons available</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <Link to="/study-plan" className="action-card">
            <div className="action-icon">📅</div>
            <h3>30-Day Study Plan</h3>
            <p>{stats.completedDays}/30 days completed</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(stats.completedDays / 30) * 100}%` }}></div>
            </div>
          </Link>

          <Link to="/lessons" className="action-card">
            <div className="action-icon">📚</div>
            <h3>Continue Learning</h3>
            <p>Access all lessons and tutorials</p>
          </Link>

          <Link to="/exercises" className="action-card">
            <div className="action-icon">💻</div>
            <h3>Practice Exercises</h3>
            <p>Solve coding challenges</p>
          </Link>

          <Link to="/exam" className="action-card">
            <div className="action-icon">📝</div>
            <h3>Take Practice Exam</h3>
            <p>Test your knowledge</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;