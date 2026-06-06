import { useState, useEffect } from 'react';
import { exercises } from '../data/exercises';
import { exerciseStorage, streakStorage } from '../utils/storage.ts';
import './Exercises.css';

function Exercises() {
  const [exercisesWithProgress, setExercisesWithProgress] = useState([]);
  const [filter, setFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = () => {
    const withProgress = exercises.map(exercise => ({
      ...exercise,
      completed: exerciseStorage.isComplete(exercise.id)
    }));
    setExercisesWithProgress(withProgress);
  };

  const handleMarkComplete = (exerciseId) => {
    exerciseStorage.markComplete(exerciseId);
    streakStorage.updateStreak();
    loadExercises();
    if (selectedExercise && selectedExercise.id === exerciseId) {
      setSelectedExercise({ ...selectedExercise, completed: true });
    }
  };

  const handleSelectExercise = (exercise) => {
    setSelectedExercise(exercise);
    setShowSolution(false);
  };

  const modules = ['All', 'SQL', 'Laravel', 'React', 'MongoDB'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredExercises = exercisesWithProgress.filter(exercise => {
    const matchesModule = filter === 'All' || exercise.module === filter;
    const matchesDifficulty = difficultyFilter === 'All' || exercise.difficulty === difficultyFilter;
    return matchesModule && matchesDifficulty;
  });

  const completedCount = exercisesWithProgress.filter(e => e.completed).length;

  return (
    <div className="exercises-page">
      <div className="page-header">
        <h1>Practice Exercises</h1>
        <p>Solve coding challenges to reinforce your learning</p>
        <div className="exercises-stats">
          <span className="stat-badge">
            {completedCount} / {exercises.length} completed
          </span>
        </div>
      </div>

      <div className="exercises-layout">
        <div className="exercises-sidebar">
          <div className="filters-section">
            <div className="filter-group">
              <h3>Module</h3>
              <div className="filter-options">
                {modules.map(module => (
                  <button
                    key={module}
                    className={`filter-option ${filter === module ? 'active' : ''}`}
                    onClick={() => setFilter(module)}
                  >
                    {module}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Difficulty</h3>
              <div className="filter-options">
                {difficulties.map(difficulty => (
                  <button
                    key={difficulty}
                    className={`filter-option ${difficultyFilter === difficulty ? 'active' : ''}`}
                    onClick={() => setDifficultyFilter(difficulty)}
                  >
                    {difficulty}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="exercises-list">
            <h3>Exercises ({filteredExercises.length})</h3>
            {filteredExercises.map(exercise => (
              <div
                key={exercise.id}
                className={`exercise-item ${selectedExercise?.id === exercise.id ? 'selected' : ''} ${exercise.completed ? 'completed' : ''}`}
                onClick={() => handleSelectExercise(exercise)}
              >
                <div className="exercise-item-header">
                  <span className="exercise-number">#{exercise.id}</span>
                  {exercise.completed && <span className="check-mark">✓</span>}
                </div>
                <div className="exercise-item-title">{exercise.title}</div>
                <div className="exercise-item-meta">
                  <span className={`badge badge-${exercise.module.toLowerCase()}`}>
                    {exercise.module}
                  </span>
                  <span className={`badge badge-${exercise.difficulty.toLowerCase()}`}>
                    {exercise.difficulty}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="exercise-content">
          {selectedExercise ? (
            <>
              <div className="exercise-header">
                <h2>{selectedExercise.title}</h2>
                <div className="exercise-badges">
                  <span className={`badge badge-${selectedExercise.module.toLowerCase()}`}>
                    {selectedExercise.module}
                  </span>
                  <span className={`badge badge-${selectedExercise.difficulty.toLowerCase()}`}>
                    {selectedExercise.difficulty}
                  </span>
                </div>
              </div>

              <div className="exercise-instructions">
                <h3>Instructions</h3>
                <p>{selectedExercise.instructions}</p>
              </div>

              <div className="exercise-code">
                <h3>Starter Code</h3>
                <pre><code>{selectedExercise.starterCode}</code></pre>
              </div>

              <div className="exercise-actions">
                <button
                  onClick={() => setShowSolution(!showSolution)}
                  className="btn btn-secondary"
                >
                  {showSolution ? 'Hide Solution' : 'Show Solution'}
                </button>

                {!selectedExercise.completed && (
                  <button
                    onClick={() => handleMarkComplete(selectedExercise.id)}
                    className="btn btn-success"
                  >
                    Mark as Complete
                  </button>
                )}

                {selectedExercise.completed && (
                  <span className="completed-badge">✓ Completed</span>
                )}
              </div>

              {showSolution && (
                <div className="exercise-solution">
                  <h3>Solution</h3>
                  <pre><code>{selectedExercise.solution}</code></pre>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <h3>Select an exercise</h3>
              <p>Choose an exercise from the list to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Exercises;
