import styles from './ImagePlaceholder.module.css';

// Shown wherever a photo has not been uploaded yet. Real photography arrives through
// Cloudinary once product images are added in the admin dashboard.
export default function ImagePlaceholder({ label = 'Image coming soon', tone = 'soft' }) {
  return (
    <div className={`${styles.placeholder} ${tone === 'deep' ? styles.deep : ''}`} role="img" aria-label={label}>
      <span className={styles.mark} aria-hidden="true">
        TBC
      </span>
    </div>
  );
}
