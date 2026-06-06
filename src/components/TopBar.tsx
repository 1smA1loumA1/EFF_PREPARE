import { Search, Bell, User, Flame } from 'lucide-react';
import { colors } from '../theme/colors.ts';
import { streakStorage } from '../utils/storage.ts';
import { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import LanguageSwitch from './LanguageSwitch.tsx';
import styles from './TopBar.module.css';

const TopBar = () => {
  const [streak, setStreak] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const streakData = streakStorage.getStreak();
    setStreak(streakData.current);
  }, []);

  return (
    <div className={styles.topBar}>
      <div className={styles.searchSection}>
        <div className={styles.searchWrapper}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder={t('topBar.search')}
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.actions}>
        <div className={styles.streakBadge}>
          <Flame size={18} className={styles.streakIcon} />
          <span className={styles.streakText}>{streak} {t('topBar.dayStreak')}</span>
        </div>

        <LanguageSwitch />

        <button className={styles.iconButton}>
          <Bell size={20} />
        </button>

        <button className={styles.profileButton}>
          <User size={18} />
          <span>{t('topBar.profile')}</span>
        </button>
      </div>
    </div>
  );
};

export default TopBar;
