import Button from '../ui/Button.jsx';
import StateMessage from '../ui/StateMessage.jsx';
import ProductCard from './ProductCard.jsx';
import styles from './ProductRail.module.css';

/**
 * A titled row of products used on the homepage.
 * Handles its own loading, error and empty states so the page never looks broken.
 */
export default function ProductRail({
  title,
  products,
  viewAllTo,
  viewAllLabel = 'View all',
  isLoading,
  isError,
  onRetry,
  emptyMessage = 'New pieces will appear here soon.',
  symbol,
  limit = 4,
  tone = 'plain',
}) {
  const items = (products ?? []).slice(0, limit);
  const headingId = `rail-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <section className={`section ${tone === 'beige' ? styles.beige : ''}`} aria-labelledby={headingId}>
      <div className="container">
        <div className={styles.header}>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          {viewAllTo && (
            <Button to={viewAllTo} variant="text">
              {viewAllLabel}
            </Button>
          )}
        </div>

        {isLoading && (
          <div className={styles.grid} aria-busy="true" aria-label={`Loading ${title}`}>
            {Array.from({ length: limit }, (_, i) => (
              <div key={i} className={styles.skeleton}>
                <div className={styles.skeletonImage} />
                <div className={styles.skeletonLine} />
                <div className={`${styles.skeletonLine} ${styles.short}`} />
              </div>
            ))}
          </div>
        )}

        {!isLoading && isError && (
          <StateMessage
            title="We could not load these products"
            message="Please check your connection and try again."
            actionLabel="Try again"
            onAction={onRetry}
          />
        )}

        {!isLoading && !isError && items.length === 0 && <StateMessage message={emptyMessage} />}

        {!isLoading && !isError && items.length > 0 && (
          <ul className={styles.grid}>
            {items.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} symbol={symbol} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
