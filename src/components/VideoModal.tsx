import { X, BookOpen, Clock, BarChart3 } from 'lucide-react';
import { colors } from '../theme/colors.ts';

const VideoModal = ({ video, onClose, onMarkComplete }) => {
  if (!video) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeButton} onClick={onClose}>
          <X size={24} />
        </button>

        <div style={styles.videoWrapper}>
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${video.videoId}`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={styles.iframe}
          />
        </div>

        <div style={styles.content}>
          <div style={styles.header}>
            <h2 style={styles.title}>{video.title}</h2>
            <span style={styles.categoryBadge}>{video.category}</span>
          </div>

          <div style={styles.meta}>
            <div style={styles.metaItem}>
              <Clock size={16} />
              <span>{video.duration}</span>
            </div>
            <div style={styles.metaItem}>
              <BookOpen size={16} />
              <span>{video.chapters} chapters</span>
            </div>
            <div style={styles.metaItem}>
              <BarChart3 size={16} />
              <span>{video.difficulty}</span>
            </div>
          </div>

          {video.description && (
            <p style={styles.description}>{video.description}</p>
          )}

          <div style={styles.actions}>
            <button style={styles.primaryButton} onClick={() => onMarkComplete(video.id)}>
              Mark as Complete
            </button>
            <button style={styles.secondaryButton} onClick={onClose}>
              Continue Learning
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modal: {
    backgroundColor: colors.bgCard,
    borderRadius: '12px',
    maxWidth: '1000px',
    width: '100%',
    maxHeight: '90vh',
    overflow: 'auto',
    position: 'relative',
    border: `1px solid ${colors.border}`,
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6)',
  },
  closeButton: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    border: 'none',
    color: colors.textPrimary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10,
    transition: 'all 0.2s ease',
  },
  videoWrapper: {
    position: 'relative',
    paddingBottom: '56.25%',
    height: 0,
    overflow: 'hidden',
    borderRadius: '12px 12px 0 0',
  },
  iframe: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  content: {
    padding: '32px',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '16px',
    marginBottom: '16px',
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: '600',
    color: colors.textPrimary,
    margin: 0,
    flex: 1,
  },
  categoryBadge: {
    padding: '6px 12px',
    backgroundColor: 'rgba(79, 142, 247, 0.15)',
    color: colors.primary,
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: '600',
    border: `1px solid rgba(79, 142, 247, 0.3)`,
  },
  meta: {
    display: 'flex',
    gap: '24px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: colors.textSecondary,
    fontSize: '0.9rem',
  },
  description: {
    color: colors.textSecondary,
    lineHeight: '1.7',
    marginBottom: '24px',
  },
  actions: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  primaryButton: {
    padding: '12px 24px',
    backgroundColor: colors.primary,
    color: colors.textPrimary,
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(79, 142, 247, 0.3)',
  },
  secondaryButton: {
    padding: '12px 24px',
    backgroundColor: colors.bgElevated,
    color: colors.textPrimary,
    border: `1px solid ${colors.border}`,
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
};

export default VideoModal;
