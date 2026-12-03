import styles from './Logo.module.css';

/**
 * Typographic wordmark. Size follows the surrounding font-size, so the same
 * component works in the header, footer and (later) the admin area.
 * variant: "default" (dark text) or "light" (white text for dark backgrounds)
 */
export default function Logo({ variant = 'default', className = '', imageUrl = '', imageAlt = 'The Beauty Corner' }) {
  if (imageUrl) return <img src={imageUrl} alt={imageAlt} className={className} style={{ maxWidth: '100%', maxHeight: '42px', objectFit: 'contain' }} />;
  return (
    <span className={`${styles.logo} ${variant === 'light' ? styles.light : ''} ${className}`}>
      <span className={styles.the}>The</span>
      <span className={styles.name}>Beauty Corner</span>
    </span>
  );
}
