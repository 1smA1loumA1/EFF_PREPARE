import { useState, useEffect } from 'react';
import { Search, PlayCircle, Clock, BookOpen, BarChart3, CheckCircle2 } from 'lucide-react';
import { videos } from '../data/videos';
import { colors } from '../theme/colors.ts';
import VideoModal from '../components/VideoModal';

const Videos = () => {
  const [videoList, setVideoList] = useState([]);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = () => {
    const stored = localStorage.getItem('eff_videos_progress');
    if (stored) {
      const progress = JSON.parse(stored);
      const updated = videos.map(v => ({
        ...v,
        completed: progress[v.id] || false
      }));
      setVideoList(updated);
    } else {
      setVideoList(videos);
    }
  };

  const handleMarkComplete = (videoId) => {
    const stored = localStorage.getItem('eff_videos_progress');
    const progress = stored ? JSON.parse(stored) : {};
    progress[videoId] = true;
    localStorage.setItem('eff_videos_progress', JSON.stringify(progress));
    loadVideos();
    setSelectedVideo(null);
  };

  const categories = ['All', 'SQL/MySQL', 'Laravel', 'React', 'MongoDB', 'EFF Exam Strategy', 'Full Stack Project'];

  const filteredVideos = videoList.filter(video => {
    const matchesCategory = filter === 'All' || video.category === filter;
    const matchesSearch = video.title.toLowerCase().includes(search.toLowerCase()) ||
                          video.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const completedCount = videoList.filter(v => v.completed).length;
  const continueWatching = videoList.filter(v => !v.completed).slice(0, 3);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Video Courses</h1>
          <p style={styles.subtitle}>Learn with comprehensive video tutorials</p>
        </div>
        <div style={styles.stats}>
          <div style={styles.statBadge}>
            <CheckCircle2 size={18} style={{ color: colors.success }} />
            <span>{completedCount} / {videos.length} completed</span>
          </div>
        </div>
      </div>

      {/* Continue Watching */}
      {continueWatching.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Continue Watching</h2>
          <div style={styles.continueGrid}>
            {continueWatching.map(video => (
              <div key={video.id} style={styles.continueCard} onClick={() => setSelectedVideo(video)}>
                <div style={styles.thumbnail}>
                  <img src={video.thumbnail} alt={video.title} style={styles.thumbnailImg} />
                  <div style={styles.playOverlay}>
                    <PlayCircle size={48} style={{ color: colors.textPrimary }} />
                  </div>
                </div>
                <div style={styles.continueInfo}>
                  <h3 style={styles.continueTitle}>{video.title}</h3>
                  <span style={styles.categoryBadge}>{video.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search and Filter */}
      <div style={styles.controls}>
        <div style={styles.searchWrapper}>
          <Search size={18} style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search videos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        <div style={styles.filterTabs}>
          {categories.map(category => (
            <button
              key={category}
              style={{
                ...styles.filterTab,
                ...(filter === category ? styles.filterTabActive : {})
              }}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Video Grid */}
      <div style={styles.videoGrid}>
        {filteredVideos.map(video => (
          <div key={video.id} style={styles.videoCard}>
            <div style={styles.thumbnail} onClick={() => setSelectedVideo(video)}>
              <img src={video.thumbnail} alt={video.title} style={styles.thumbnailImg} />
              <div style={styles.playOverlay}>
                <PlayCircle size={56} style={{ color: colors.textPrimary }} />
              </div>
              {video.completed && (
                <div style={styles.completedBadge}>
                  <CheckCircle2 size={20} />
                </div>
              )}
            </div>

            <div style={styles.videoContent}>
              <span style={styles.categoryBadge}>{video.category}</span>
              <h3 style={styles.videoTitle}>{video.title}</h3>
              <p style={styles.videoDescription}>{video.description}</p>

              <div style={styles.videoMeta}>
                <div style={styles.metaItem}>
                  <Clock size={14} />
                  <span>{video.duration}</span>
                </div>
                <div style={styles.metaItem}>
                  <BookOpen size={14} />
                  <span>{video.chapters} chapters</span>
                </div>
                <div style={styles.metaItem}>
                  <BarChart3 size={14} />
                  <span>{video.difficulty}</span>
                </div>
              </div>

              <button 
                style={styles.watchButton}
                onClick={() => setSelectedVideo(video)}
              >
                <PlayCircle size={18} />
                Watch Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredVideos.length === 0 && (
        <div style={styles.emptyState}>
          <h3>No videos found</h3>
          <p>Try adjusting your search or filter</p>
        </div>
      )}

      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
          onMarkComplete={handleMarkComplete}
        />
      )}
    </div>
  );
};

const styles = {
  page: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '32px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: colors.textSecondary,
  },
  stats: {
    display: 'flex',
    gap: '12px',
  },
  statBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '8px',
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  section: {
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: '20px',
  },
  continueGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '20px',
  },
  continueCard: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
  },
  continueInfo: {
    padding: '16px',
  },
  continueTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: '8px',
  },
  controls: {
    marginBottom: '32px',
  },
  searchWrapper: {
    position: 'relative',
    marginBottom: '20px',
    maxWidth: '500px',
  },
  searchIcon: {
    position: 'absolute',
    left: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: colors.textMuted,
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px 12px 44px',
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '8px',
    color: colors.textPrimary,
    fontSize: '0.95rem',
  },
  filterTabs: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  filterTab: {
    padding: '8px 16px',
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '8px',
    color: colors.textSecondary,
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  filterTabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    color: colors.textPrimary,
    boxShadow: `0 0 20px ${colors.primaryGlow}`,
  },
  videoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px',
  },
  videoCard: {
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    overflow: 'hidden',
    transition: 'all 0.25s ease',
  },
  thumbnail: {
    position: 'relative',
    paddingBottom: '56.25%',
    overflow: 'hidden',
    cursor: 'pointer',
  },
  thumbnailImg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  playOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.25s ease',
  },
  completedBadge: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: colors.success,
    color: colors.textPrimary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
  },
  videoContent: {
    padding: '20px',
  },
  categoryBadge: {
    display: 'inline-block',
    padding: '4px 10px',
    backgroundColor: 'rgba(79, 142, 247, 0.15)',
    color: colors.primary,
    borderRadius: '6px',
    fontSize: '0.75rem',
    fontWeight: '600',
    marginBottom: '12px',
    border: `1px solid rgba(79, 142, 247, 0.3)`,
  },
  videoTitle: {
    fontSize: '1.15rem',
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: '8px',
    lineHeight: '1.4',
  },
  videoDescription: {
    fontSize: '0.9rem',
    color: colors.textSecondary,
    marginBottom: '16px',
    lineHeight: '1.6',
  },
  videoMeta: {
    display: 'flex',
    gap: '16px',
    marginBottom: '16px',
    flexWrap: 'wrap',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: colors.textSecondary,
    fontSize: '0.85rem',
  },
  watchButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px',
    backgroundColor: colors.primary,
    color: colors.textPrimary,
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: `0 4px 12px ${colors.primaryGlow}`,
  },
  emptyState: {
    textAlign: 'center',
    padding: '80px 20px',
    color: colors.textMuted,
  },
};

export default Videos;
