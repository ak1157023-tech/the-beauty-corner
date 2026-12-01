import { IS_PREVIEW } from '../../config/env.js';
import styles from './TopBars.module.css';

export function PreviewBanner() {
  if (!IS_PREVIEW) return null;
  return (
    <div className={styles.preview} role="note">
      Preview mode: these are sample products. Your real catalogue appears once the store backend is connected.
    </div>
  );
}

export function AnnouncementBar({ announcement }) {
  if (!announcement?.active || !announcement.text) return null;
  return (
    <div className={styles.announcement}>
      <p>{announcement.text}</p>
    </div>
  );
}
