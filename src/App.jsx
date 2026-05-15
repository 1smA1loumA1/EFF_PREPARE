import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import StudyPlan from './pages/StudyPlan';
import Lessons from './pages/Lessons';
import LessonDetail from './pages/LessonDetail';
import Exercises from './pages/Exercises';
import ExamSimulation from './pages/ExamSimulation';
import WeakTopics from './pages/WeakTopics';
import ProjectPractice from './pages/ProjectPractice';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/study-plan" element={<StudyPlan />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/lessons/:id" element={<LessonDetail />} />
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/exam" element={<ExamSimulation />} />
          <Route path="/weak-topics" element={<WeakTopics />} />
          <Route path="/project" element={<ProjectPractice />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
