import { useState, useEffect } from 'react';
import { projectSteps } from '../data/projectGuide';
import { projectStorage } from '../utils/storage.ts';
import './ProjectPractice.css';

function ProjectPractice() {
  const [stepsWithProgress, setStepsWithProgress] = useState([]);
  const [selectedStep, setSelectedStep] = useState(null);
  const [showCode, setShowCode] = useState(false);

  useEffect(() => {
    loadSteps();
  }, []);

  const loadSteps = () => {
    const withProgress = projectSteps.map(step => ({
      ...step,
      completed: projectStorage.isStepComplete(step.id)
    }));
    setStepsWithProgress(withProgress);
  };

  const handleToggleStep = (stepId) => {
    if (projectStorage.isStepComplete(stepId)) {
      return; // Already completed
    }
    projectStorage.markStepComplete(stepId);
    loadSteps();
    if (selectedStep && selectedStep.id === stepId) {
      setSelectedStep({ ...selectedStep, completed: true });
    }
  };

  const handleSelectStep = (step) => {
    setSelectedStep(step);
    setShowCode(false);
  };

  const completedSteps = stepsWithProgress.filter(s => s.completed).length;
  const progressPercent = Math.round((completedSteps / projectSteps.length) * 100);

  return (
    <div className="project-page">
      <div className="page-header">
        <h1>Full-Stack Project Practice</h1>
        <p>Build a complete Products Management App using all technologies</p>
      </div>

      <div className="project-overview">
        <div className="project-info">
          <h2>Project: Products Management App</h2>
          <p>
            This project will help you integrate everything you've learned. You'll build a complete
            application with a MySQL database, Laravel API backend, React frontend, and MongoDB practice queries.
          </p>
          
          <div className="project-features">
            <h3>Features to Build:</h3>
            <ul>
              <li>✓ MySQL database with categories and products tables</li>
              <li>✓ Laravel RESTful API with full CRUD operations</li>
              <li>✓ React frontend with routing and state management</li>
              <li>✓ MongoDB queries for comparison with SQL</li>
              <li>✓ Relationships between categories and products</li>
              <li>✓ Form validation and error handling</li>
            </ul>
          </div>
        </div>

        <div className="project-progress-card">
          <h3>Your Progress</h3>
          <div className="progress-circle-container">
            <svg viewBox="0 0 100 100" className="progress-circle">
              <circle cx="50" cy="50" r="45" fill="none" stroke="var(--bg-tertiary)" strokeWidth="10" />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="10"
                strokeDasharray={`${progressPercent * 2.827} 282.7`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="progress-text">
              <span className="progress-value">{progressPercent}%</span>
              <span className="progress-label">{completedSteps}/{projectSteps.length} steps</span>
            </div>
          </div>
        </div>
      </div>

      <div className="project-layout">
        <div className="steps-sidebar">
          <h3>Project Steps</h3>
          {stepsWithProgress.map((step, index) => (
            <div
              key={step.id}
              className={`step-item ${selectedStep?.id === step.id ? 'selected' : ''} ${step.completed ? 'completed' : ''}`}
              onClick={() => handleSelectStep(step)}
            >
              <div className="step-number">{index + 1}</div>
              <div className="step-content">
                <div className="step-title">{step.title}</div>
                <span className={`step-module badge-${step.module.toLowerCase()}`}>
                  {step.module}
                </span>
              </div>
              {step.completed && <div className="step-check">✓</div>}
            </div>
          ))}
        </div>

        <div className="step-detail">
          {selectedStep ? (
            <>
              <div className="step-detail-header">
                <div>
                  <h2>{selectedStep.title}</h2>
                  <p className="step-description">{selectedStep.description}</p>
                </div>
                <span className={`badge badge-${selectedStep.module.toLowerCase()}`}>
                  {selectedStep.module}
                </span>
              </div>

              <div className="step-instructions">
                <h3>Instructions</h3>
                <div className="instructions-content">
                  {selectedStep.instructions.split('\n').map((line, index) => (
                    line.trim() && <p key={index}>{line.trim()}</p>
                  ))}
                </div>
              </div>

              <div className="step-code-section">
                <div className="code-header">
                  <h3>Code Example</h3>
                  <button
                    onClick={() => setShowCode(!showCode)}
                    className="btn btn-secondary btn-sm"
                  >
                    {showCode ? 'Hide Code' : 'Show Code'}
                  </button>
                </div>

                {showCode && (
                  <div className="code-block">
                    <pre><code>{selectedStep.code}</code></pre>
                  </div>
                )}
              </div>

              <div className="step-actions">
                {!selectedStep.completed ? (
                  <button
                    onClick={() => handleToggleStep(selectedStep.id)}
                    className="btn btn-success"
                  >
                    Mark as Complete
                  </button>
                ) : (
                  <div className="completed-indicator">
                    <span className="check-icon">✓</span>
                    <span>Completed</span>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>Select a step</h3>
              <p>Choose a step from the list to see detailed instructions</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectPractice;
