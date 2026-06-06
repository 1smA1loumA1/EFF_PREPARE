import { useState } from 'react';
import { examQuestions } from '../data/examQuestions';
import { examStorage, weakTopicsStorage } from '../utils/storage.ts';
import './ExamSimulation.css';

function ExamSimulation() {
  const [selectedModule, setSelectedModule] = useState(null);
  const [examStarted, setExamStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [examCompleted, setExamCompleted] = useState(false);
  const [results, setResults] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(null);

  const modules = ['SQL', 'Laravel', 'React', 'MongoDB', 'Mixed'];

  const startExam = (module) => {
    setSelectedModule(module);
    setExamStarted(true);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setExamCompleted(false);
    setResults(null);

    // Set timer (30 minutes)
    setTimeRemaining(30 * 60);
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const getExamQuestions = () => {
    if (selectedModule === 'Mixed') {
      return Object.values(examQuestions).flat();
    }
    return examQuestions[selectedModule] || [];
  };

  const questions = examStarted ? getExamQuestions() : [];
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswer = (answer) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: answer
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitExam = () => {
    let correct = 0;
    const incorrectQuestions = [];

    questions.forEach(question => {
      const userAnswer = answers[question.id];
      if (userAnswer === question.correctAnswer) {
        correct++;
      } else {
        incorrectQuestions.push(question);
      }
    });

    const score = Math.round((correct / questions.length) * 100);
    const resultData = {
      module: selectedModule,
      score,
      correct,
      total: questions.length,
      incorrectQuestions
    };

    setResults(resultData);
    setExamCompleted(true);
    examStorage.saveResult(resultData);

    // Add incorrect topics to weak topics
    incorrectQuestions.forEach(q => {
      weakTopicsStorage.addTopic({
        id: `${q.id}-${Date.now()}`,
        title: q.question,
        module: selectedModule,
        type: 'exam'
      });
    });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!examStarted) {
    return (
      <div className="exam-page">
        <div className="page-header">
          <h1>Exam Simulation</h1>
          <p>Test your knowledge with timed practice exams</p>
        </div>

        <div className="exam-modules">
          <h2>Select a Module</h2>
          <div className="modules-grid">
            {modules.map(module => (
              <div key={module} className="exam-module-card">
                <h3>{module}</h3>
                <p>
                  {module === 'Mixed' 
                    ? 'All modules combined' 
                    : `${examQuestions[module]?.length || 0} questions`}
                </p>
                <button
                  onClick={() => startExam(module)}
                  className="btn btn-primary"
                >
                  Start Exam
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="exam-info">
          <h2>Exam Information</h2>
          <ul>
            <li>⏱️ Time limit: 30 minutes</li>
            <li>📝 Multiple choice and code questions</li>
            <li>✓ Instant results and explanations</li>
            <li>⚠️ Incorrect answers added to weak topics</li>
          </ul>
        </div>
      </div>
    );
  }

  if (examCompleted && results) {
    return (
      <div className="exam-page">
        <div className="exam-results">
          <h1>Exam Results</h1>
          
          <div className="results-score">
            <div className={`score-circle ${results.score >= 70 ? 'pass' : 'fail'}`}>
              <span className="score-value">{results.score}%</span>
              <span className="score-label">{results.score >= 70 ? 'PASS' : 'FAIL'}</span>
            </div>
          </div>

          <div className="results-stats">
            <div className="result-stat">
              <span className="stat-label">Correct</span>
              <span className="stat-value">{results.correct}</span>
            </div>
            <div className="result-stat">
              <span className="stat-label">Incorrect</span>
              <span className="stat-value">{results.total - results.correct}</span>
            </div>
            <div className="result-stat">
              <span className="stat-label">Total</span>
              <span className="stat-value">{results.total}</span>
            </div>
          </div>

          {results.incorrectQuestions.length > 0 && (
            <div className="incorrect-questions">
              <h2>Review Incorrect Answers</h2>
              {results.incorrectQuestions.map((question, index) => (
                <div key={question.id} className="incorrect-question">
                  <h3>Question {index + 1}</h3>
                  <p className="question-text">{question.question}</p>
                  <div className="answer-review">
                    <p><strong>Your answer:</strong> {answers[question.id] || 'Not answered'}</p>
                    <p><strong>Correct answer:</strong> {question.correctAnswer}</p>
                    <p className="explanation"><strong>Explanation:</strong> {question.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="results-actions">
            <button onClick={() => setExamStarted(false)} className="btn btn-primary">
              Back to Exams
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="exam-page">
      <div className="exam-header">
        <div className="exam-progress">
          <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>
        <div className="exam-timer">
          ⏱️ {formatTime(timeRemaining)}
        </div>
      </div>

      <div className="exam-question">
        <h2>Question {currentQuestionIndex + 1}</h2>
        <p className="question-text">{currentQuestion.question}</p>

        {currentQuestion.type === 'multiple-choice' && (
          <div className="answer-options">
            {currentQuestion.options.map((option, index) => (
              <label key={index} className="answer-option">
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={answers[currentQuestion.id] === option}
                  onChange={() => handleAnswer(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        )}

        {currentQuestion.type === 'code' && (
          <div className="code-answer">
            <textarea
              value={answers[currentQuestion.id] || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              placeholder="Write your answer here..."
              rows="8"
            />
          </div>
        )}
      </div>

      <div className="exam-navigation">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="btn btn-secondary"
        >
          ← Previous
        </button>

        <div className="question-indicators">
          {questions.map((_, index) => (
            <button
              key={index}
              className={`question-indicator ${index === currentQuestionIndex ? 'active' : ''} ${answers[questions[index].id] ? 'answered' : ''}`}
              onClick={() => setCurrentQuestionIndex(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {currentQuestionIndex < questions.length - 1 ? (
          <button onClick={handleNext} className="btn btn-primary">
            Next →
          </button>
        ) : (
          <button onClick={handleSubmitExam} className="btn btn-success">
            Submit Exam
          </button>
        )}
      </div>
    </div>
  );
}

export default ExamSimulation;
