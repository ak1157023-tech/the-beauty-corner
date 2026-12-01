import Button from '../ui/Button.jsx';
import styles from './PromoBanner.module.css';

export default function PromoBanner({ promo }) {
  if (!promo?.active || !promo.title) return null;
  return (
    <section className={styles.banner} aria-labelledby="promo-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="promo-title" className={styles.title}>
          {promo.title}
        </h2>
        <div className={styles.side}>
          {promo.text && <p>{promo.text}</p>}
          {promo.ctaLabel && (
            <Button to={promo.ctaLink || '/shop'} variant="inverse">
              {promo.ctaLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
