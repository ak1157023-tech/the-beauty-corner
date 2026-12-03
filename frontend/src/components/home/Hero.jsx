import Button from '../ui/Button.jsx';
import ImagePlaceholder from '../ui/ImagePlaceholder.jsx';
import styles from './Hero.module.css';

export default function Hero({ hero }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>THE BEAUTY CORNER · FASHION · BEAUTY · MORE</p>
        <h1 id="hero-title" className={styles.title}>{hero.title}</h1>
        {hero.subtitle && <p className={styles.subtitle}>{hero.subtitle}</p>}
        <div className={styles.actions}>
          {hero.ctaLabel && <Button to={hero.ctaLink || '/shop'}>{hero.ctaLabel}</Button>}
          {hero.secondaryLabel && (
            <Button to={hero.secondaryLink || '/shop'} variant="outline">{hero.secondaryLabel}</Button>
          )}
        </div>
      </div>
      <div className={styles.media}>
        {hero.imageUrl ? (
          <img src={hero.imageUrl} alt={hero.imageAlt || ''} className={styles.image} fetchpriority="high" />
        ) : (
          <ImagePlaceholder label="Upload your campaign image from Home Page Editor" tone="deep" />
        )}
        <span className={styles.imageCaption}>A little elegance, every day</span>
      </div>
    </section>
  );
}
