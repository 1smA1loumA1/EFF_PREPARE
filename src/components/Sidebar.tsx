import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  BookOpen, 
  PlayCircle, 
  Dumbbell, 
  ClipboardCheck, 
  AlertTriangle, 
  FolderKanban,
  Crown
} from 'lucide-react';
import { colors } from '../theme/colors.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const location = useLocation();
  const { t } = useLanguage();

  const menuItems = [
    { path: '/', label: t('nav.dashboard'), icon: LayoutDashboard },
    { path: '/study-plan', label: t('nav.studyPlan'), icon: CalendarDays },
    { path: '/lessons', label: t('nav.courses'), icon: BookOpen },
    { path: '/videos', label: t('nav.videos'), icon: PlayCircle },
    { path: '/exercises', label: t('nav.exercises'), icon: Dumbbell },
    { path: '/exam', label: t('nav.exam'), icon: ClipboardCheck },
    { path: '/weak-topics', label: t('nav.weakTopics'), icon: AlertTriangle },
    { path: '/project', label: t('nav.project'), icon: FolderKanban }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>EFF</div>
          <div>
            <div className={styles.logoTitle}>Exam Prep</div>
            <div className={styles.logoSubtitle}>Full Stack</div>
          </div>
        </div>
      </div>

      <nav className={styles.nav}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.navItem} ${active ? styles.navItemActive : ''}`}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.backgroundColor = 'rgba(79, 142, 247, 0.1)';
                  e.currentTarget.style.borderLeftColor = colors.primary;
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderLeftColor = 'transparent';
                }
              }}
            >
              <Icon size={20} className={styles.navIcon} />
              <span className={styles.navLabel}>{item.label}</span>
              {active && <div className={styles.activeGlow} />}
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <div className={styles.proBadge}>
          <Crown size={16} />
          <span>{t('nav.pro')}</span>
        </div>
        <div className={styles.footerText}>© 2026 EFF Prep</div>
      </div>
    </aside>
  );
};

export default Sidebar;
