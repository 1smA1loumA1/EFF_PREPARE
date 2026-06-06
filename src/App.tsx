import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext.tsx';
import Layout from './components/Layout.tsx';
import Dashboard from './pages/Dashboard.tsx';
import StudyPlan from './pages/StudyPlan.tsx';
import Lessons from './pages/Lessons.tsx';
import LessonDetail from './pages/LessonDetail.tsx';
import Videos from './pages/Videos.tsx';
import Exercises from './pages/Exercises.tsx';
import ExamSimulation from './pages/ExamSimulation.tsx';
import WeakTopics from './pages/WeakTopics.tsx';
import ProjectPractice from './pages/ProjectPractice.tsx';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/study-plan" element={<StudyPlan />} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/lessons/:id" element={<LessonDetail />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/exam" element={<ExamSimulation />} />
            <Route path="/weak-topics" element={<WeakTopics />} />
            <Route path="/project" element={<ProjectPractice />} />
          </Routes>
        </Layout>
      </Router>
    </LanguageProvider>
  );
}

export default App;
