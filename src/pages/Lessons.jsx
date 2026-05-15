import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { lessonStorage } from '../utils/storage';
import './Lessons.css';

function Lessons() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [lessonsWithProgress, setLessonsWithProgress] = useState([]);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = () => {
    const withProgress = lessons.map(lesson => ({
      ...lesson,
      completed: lessonStorage.isComplete(lesson.id)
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

  return (
    <div className="lessons-page">
      <div className="page-header">
        <h1>Lessons</h1>
        <p>Learn the fundamentals of SQL, Laravel, React, and MongoDB</p>
      </div>

      <div className="lessons-controls">
        <input
          type="text"
          placeholder="Search lessons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <div className="filter-tabs">
          {modules.map(module => (
            <button
              key={module}
              className={`filter-tab ${filter === module ? 'active' : ''}`}
              onClick={() => setFilter(module)}
            >
              {module}
            </button>
          ))}
        </div>
      </div>

      <div className="lessons-content">
        {Object.entries(groupedLessons).map(([module, moduleLessons]) => (
          <div key={module} className="module-section">
            <h2 className="module-title">
              <span className={`module-badge badge-${module.toLowerCase()}`}>{module}</span>
              <span className="module-count">{moduleLessons.length} lessons</span>
            </h2>

            <div className="lessons-grid">
              {moduleLessons.map(lesson => (
                <Link
                  key={lesson.id}
                  to={`/lessons/${lesson.id}`}
                  className={`lesson-card ${lesson.completed ? 'completed' : ''}`}
                >
                  {lesson.completed && (
                    <div className="completed-badge">✓</div>
                  )}

                  <div className="lesson-header">
                    <h3>{lesson.title}</h3>
                    <span className={`badge badge-${lesson.difficulty.toLowerCase()}`}>
                      {lesson.difficulty}
                    </span>
                  </div>

                  <div className="lesson-meta">
                    <span className="lesson-duration">⏱️ {lesson.duration}</span>
                    <span className={`lesson-module badge-${lesson.module.toLowerCase()}`}>
                      {lesson.module}
                    </span>
                  </div>

                  <div className="lesson-footer">
                    <span className="lesson-link">Start Learning →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {filteredLessons.length === 0 && (
          <div className="empty-state">
            <h3>No lessons found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Lessons;