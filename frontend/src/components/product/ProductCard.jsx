import { Link } from 'react-router-dom';
import ImagePlaceholder from '../ui/ImagePlaceholder.jsx';
import PriceTag from './PriceTag.jsx';
import { discountPercent } from '../../utils/format.js';
import styles from './ProductCard.module.css';
import { useOptionalCart } from '../../context/CartContext.jsx';

const MAX_SWATCHES = 4;

export default function ProductCard({ product, symbol = '৳' }) {
  const { slug, name, images = [], regularPrice, salePrice, isNewArrival, inStock, colors = [] } = product;
  const { wishlist, toggleWishlist } = useOptionalCart();
  const isSaved = wishlist.some((item) => item.id === product.id);
  const href = `/product/${slug}`;
  const percent = discountPercent(regularPrice, salePrice);
  const [primary, secondary] = images;
  const fallbackImage = product.departmentImageUrl || '';
  const category = product.subcategoryName || product.departmentName;

  // One badge at a time: sold out beats sale, sale beats new.
  let badge = null;
  if (!inStock) badge = { text: 'Sold out', light: true };
  else if (percent > 0) badge = { text: `-${percent}%` };
  else if (isNewArrival) badge = { text: 'New' };

  return (
    <article className={styles.card}>
      <Link to={href} className={styles.media} tabIndex={-1} aria-hidden="true">
        {primary?.url || fallbackImage ? (
          <img
            className={styles.image}
            src={primary?.url || fallbackImage}
            onError={(event) => {
              if (fallbackImage && event.currentTarget.src !== fallbackImage) {
                event.currentTarget.onerror = () => { event.currentTarget.hidden = true; };
                event.currentTarget.src = fallbackImage;
              } else {
                event.currentTarget.hidden = true;
              }
            }}
            alt=""
            width="600"
            height="800"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <ImagePlaceholder label={`${name}, image coming soon`} />
        )}
        {primary?.url && secondary && (
          <img className={styles.hoverImage} src={secondary.url} alt="" width="600" height="800" loading="lazy" decoding="async" />
        )}
        {badge && <span className={`${styles.badge} ${badge.light ? styles.badgeLight : ''}`}>{badge.text}</span>}
      </Link>

      <button type="button" className={styles.wishlistButton} aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={isSaved} onClick={() => toggleWishlist(product)}>{isSaved ? '♥' : '♡'}</button>
      <div className={styles.info}>
        <h3 className={styles.name}>
          <Link to={href}>{name}</Link>
        </h3>
        {category && <p className={styles.category}>{category}</p>}
        <PriceTag regularPrice={regularPrice} salePrice={salePrice} symbol={symbol} />
        {colors.length > 0 && (
          <ul className={styles.swatches} aria-label="Available colours">
            {colors.slice(0, MAX_SWATCHES).map((color) => (
              <li key={color.name} className={styles.swatch} style={{ background: color.hex || 'var(--color-beige)' }}>
                <span className="sr-only">{color.name}</span>
              </li>
            ))}
            {colors.length > MAX_SWATCHES && <li className={styles.more}>+{colors.length - MAX_SWATCHES}</li>}
          </ul>
        )}
      </div>
    </article>
  );
}
