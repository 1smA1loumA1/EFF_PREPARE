import { useState, useEffect } from 'react';
import { studyPlan } from '../data/studyPlan';
import { studyPlanStorage, streakStorage } from '../utils/storage';
import './StudyPlan.css';

function StudyPlan() {
  const [planWithProgress, setPlanWithProgress] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    loadPlan();
  }, []);

  const loadPlan = () => {
    const withProgress = studyPlan.map(day => ({
      ...day,
      completed: studyPlanStorage.isDayComplete(day.day)
    }));
    setPlanWithProgress(withProgress);
  };

  const handleToggleDay = (day) => {
    if (studyPlanStorage.isDayComplete(day)) {
      // Already completed, do nothing or allow uncomplete
      return;
    }
    studyPlanStorage.markDayComplete(day);
    streakStorage.updateStreak();
    loadPlan();
  };

  const modules = ['All', 'SQL', 'Laravel', 'React', 'MongoDB', 'Mixed'];

  const filteredPlan = planWithProgress.filter(day => {
    if (filter === 'All') return true;
    return day.module === filter;
  });

  const completedDays = planWithProgress.filter(d => d.completed).length;
  const progressPercent = Math.round((completedDays / studyPlan.length) * 100);

  return (
    <div className="study-plan-page">
      <div className="page-header">
        <h1>30-Day Study Plan</h1>
        <p>A structured path to master all exam topics</p>
      </div>

      <div className="plan-overview">
        <div className="overview-card">
          <h3>Progress</h3>
          <div className="progress-stats">
            <div className="progress-number">
              <span className="big-number">{completedDays}</span>
              <span className="small-text">/ 30 days</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <div className="progress-percent">{progressPercent}% Complete</div>
          </div>
        </div>

        <div className="filter-section">
          <h3>Filter by Module</h3>
          <div className="filter-buttons">
            {modules.map(module => (
              <button
                key={module}
                className={`filter-btn ${filter === module ? 'active' : ''}`}
                onClick={() => setFilter(module)}
              >
                {module}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="plan-timeline">
        {filteredPlan.map(day => (
          <div key={day.day} className={`day-card ${day.completed ? 'completed' : ''}`}>
            <div className="day-header">
              <div className="day-number">
                <span className="day-label">Day</span>
                <span className="day-value">{day.day}</span>
              </div>
              <span className={`module-badge badge-${day.module.toLowerCase()}`}>
                {day.module}
              </span>
            </div>

            <div className="day-content">
              <h3>{day.topic}</h3>
              <div className="day-meta">
                <span className="estimated-time">⏱️ {day.estimatedTime}</span>
              </div>

              <ul className="task-list">
                {day.tasks.map((task, index) => (
                  <li key={index}>{task}</li>
                ))}
              </ul>
            </div>

            <div className="day-footer">
              <button
                onClick={() => handleToggleDay(day.day)}
                className={`btn ${day.completed ? 'btn-secondary' : 'btn-primary'}`}
                disabled={day.completed}
              >
                {day.completed ? '✓ Completed' : 'Mark as Complete'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredPlan.length === 0 && (
        <div className="empty-state">
          <h3>No days found</h3>
          <p>Try adjusting your filter</p>
        </div>
      )}
    </div>
  );
}

export default StudyPlan;