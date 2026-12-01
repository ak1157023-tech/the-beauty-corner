import Button from '../ui/Button.jsx';
import ImagePlaceholder from '../ui/ImagePlaceholder.jsx';
import styles from './BrandStory.module.css';

export default function BrandStory({ story }) {
  if (!story?.title) return null;
  return (
    <section className="section" aria-labelledby="story-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.media}>
          {story.imageUrl ? (
            <img src={story.imageUrl} alt="" loading="lazy" decoding="async" className={styles.image} />
          ) : (
            <ImagePlaceholder label="Brand image coming soon" />
          )}
        </div>
        <div className={styles.copy}>
          <h2 id="story-title" className={styles.title}>
            {story.title}
          </h2>
          {story.body && <p className={styles.body}>{story.body}</p>}
          {story.ctaLabel && (
            <Button to={story.ctaLink || '/about'} variant="text">
              {story.ctaLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
