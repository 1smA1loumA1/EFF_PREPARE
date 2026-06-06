import { useState, useEffect } from 'react';
import { weakTopicsStorage } from '../utils/storage.ts';
import { lessons } from '../data/lessons';
import { exercises } from '../data/exercises';
import './WeakTopics.css';

function WeakTopics() {
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [notes, setNotes] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTopic, setNewTopic] = useState({ title: '', module: 'SQL' });

  useEffect(() => {
    loadTopics();
  }, []);

  const loadTopics = () => {
    const weakTopics = weakTopicsStorage.getTopics();
    setTopics(weakTopics);
  };

  const handleSelectTopic = (topic) => {
    setSelectedTopic(topic);
    setNotes(topic.notes || '');
  };

  const handleSaveNotes = () => {
    if (selectedTopic) {
      weakTopicsStorage.updateNotes(selectedTopic.id, notes);
      loadTopics();
      const updated = topics.find(t => t.id === selectedTopic.id);
      if (updated) {
        setSelectedTopic({ ...updated, notes });
      }
    }
  };

  const handleRemoveTopic = (topicId) => {
    if (confirm('Remove this topic from weak topics?')) {
      weakTopicsStorage.removeTopic(topicId);
      loadTopics();
      if (selectedTopic?.id === topicId) {
        setSelectedTopic(null);
      }
    }
  };

  const handleAddTopic = () => {
    if (newTopic.title.trim()) {
      weakTopicsStorage.addTopic({
        id: `manual-${Date.now()}`,
        title: newTopic.title,
        module: newTopic.module,
        type: 'manual'
      });
      loadTopics();
      setShowAddModal(false);
      setNewTopic({ title: '', module: 'SQL' });
    }
  };

  const getRecommendedResources = (topic) => {
    const relatedLessons = lessons.filter(l => 
      l.module === topic.module || 
      l.title.toLowerCase().includes(topic.title.toLowerCase().split(' ')[0])
    );

    const relatedExercises = exercises.filter(e => 
      e.module === topic.module ||
      e.title.toLowerCase().includes(topic.title.toLowerCase().split(' ')[0])
    );

    return { relatedLessons, relatedExercises };
  };

  const groupedTopics = topics.reduce((acc, topic) => {
    if (!acc[topic.module]) {
      acc[topic.module] = [];
    }
    acc[topic.module].push(topic);
    return acc;
  }, {});

  return (
    <div className="weak-topics-page">
      <div className="page-header">
        <h1>Weak Topics</h1>
        <p>Track and improve on topics that need more practice</p>
        <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
          + Add Topic
        </button>
      </div>

      {topics.length === 0 ? (
        <div className="empty-state">
          <h3>No weak topics yet</h3>
          <p>Topics from incorrect exam answers will appear here</p>
          <p>You can also manually add topics you want to focus on</p>
        </div>
      ) : (
        <div className="weak-topics-layout">
          <div className="topics-sidebar">
            <h3>Your Weak Topics ({topics.length})</h3>
            
            {Object.entries(groupedTopics).map(([module, moduleTopics]) => (
              <div key={module} className="module-group">
                <h4 className={`module-header badge-${module.toLowerCase()}`}>
                  {module} ({moduleTopics.length})
                </h4>
                {moduleTopics.map(topic => (
                  <div
                    key={topic.id}
                    className={`topic-item ${selectedTopic?.id === topic.id ? 'selected' : ''}`}
                    onClick={() => handleSelectTopic(topic)}
                  >
                    <div className="topic-title">{topic.title}</div>
                    <div className="topic-meta">
                      <span className="topic-type">{topic.type}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveTopic(topic.id);
                        }}
                        className="remove-btn"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="topic-detail">
            {selectedTopic ? (
              <>
                <div className="topic-detail-header">
                  <h2>{selectedTopic.title}</h2>
                  <span className={`badge badge-${selectedTopic.module.toLowerCase()}`}>
                    {selectedTopic.module}
                  </span>
                </div>

                <div className="notes-section">
                  <h3>Your Notes</h3>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add notes about this topic, what you find difficult, or what you need to review..."
                    rows="6"
                  />
                  <button onClick={handleSaveNotes} className="btn btn-primary">
                    Save Notes
                  </button>
                </div>

                <div className="recommended-resources">
                  <h3>Recommended Resources</h3>
                  
                  {(() => {
                    const { relatedLessons, relatedExercises } = getRecommendedResources(selectedTopic);
                    
                    return (
                      <>
                        {relatedLessons.length > 0 && (
                          <div className="resource-group">
                            <h4>Related Lessons</h4>
                            <div className="resource-list">
                              {relatedLessons.slice(0, 3).map(lesson => (
                                <a
                                  key={lesson.id}
                                  href={`/lessons/${lesson.id}`}
                                  className="resource-card"
                                >
                                  <div className="resource-title">{lesson.title}</div>
                                  <div className="resource-meta">
                                    <span className={`badge badge-${lesson.difficulty.toLowerCase()}`}>
                                      {lesson.difficulty}
                                    </span>
                                    <span>⏱️ {lesson.duration}</span>
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {relatedExercises.length > 0 && (
                          <div className="resource-group">
                            <h4>Related Exercises</h4>
                            <div className="resource-list">
                              {relatedExercises.slice(0, 3).map(exercise => (
                                <a
                                  key={exercise.id}
                                  href="/exercises"
                                  className="resource-card"
                                >
                                  <div className="resource-title">{exercise.title}</div>
                                  <div className="resource-meta">
                                    <span className={`badge badge-${exercise.difficulty.toLowerCase()}`}>
                                      {exercise.difficulty}
                                    </span>
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {relatedLessons.length === 0 && relatedExercises.length === 0 && (
                          <p className="no-resources">No specific resources found. Check the lessons and exercises pages for general content.</p>
                        )}
                      </>
                    );
                  })()}
                </div>
              </>
            ) : (
              <div className="empty-state">
                <h3>Select a topic</h3>
                <p>Choose a topic from the list to see details and resources</p>
              </div>
            )}
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add Weak Topic</h2>
            <div className="form-group">
              <label>Topic Title</label>
              <input
                type="text"
                value={newTopic.title}
                onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
                placeholder="e.g., SQL Joins, React Hooks, etc."
              />
            </div>
            <div className="form-group">
              <label>Module</label>
              <select
                value={newTopic.module}
                onChange={(e) => setNewTopic({ ...newTopic, module: e.target.value })}
              >
                <option value="SQL">SQL</option>
                <option value="Laravel">Laravel</option>
                <option value="React">React</option>
                <option value="MongoDB">MongoDB</option>
              </select>
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowAddModal(false)} className="btn btn-secondary">
                Cancel
              </button>
              <button onClick={handleAddTopic} className="btn btn-primary">
                Add Topic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeakTopics;
