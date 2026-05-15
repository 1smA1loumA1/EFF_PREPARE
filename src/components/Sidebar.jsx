import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

function Sidebar({ isOpen }) {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/study-plan', label: '30-Day Plan', icon: '📅' },
    { path: '/lessons', label: 'Lessons', icon: '📚' },
    { path: '/exercises', label: 'Exercises', icon: '💻' },
    { path: '/exam', label: 'Exam Simulation', icon: '📝' },
    { path: '/weak-topics', label: 'Weak Topics', icon: '⚠️' },
    { path: '/project', label: 'Project Practice', icon: '🚀' }
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2>EFF Exam Prep</h2>
        <p>Web Full Stack</p>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>© 2026 EFF Prep Platform</p>
      </div>
    </aside>
  );
}

export default Sidebar;