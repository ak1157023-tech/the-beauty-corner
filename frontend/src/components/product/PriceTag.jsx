import { formatPrice } from '../../utils/format.js';
import styles from './PriceTag.module.css';

export default function PriceTag({ regularPrice, salePrice, symbol = '৳' }) {
  const onSale = salePrice !== null && salePrice !== undefined && salePrice < regularPrice;
  if (!onSale) {
    return <p className={styles.price}>{formatPrice(regularPrice, symbol)}</p>;
  }
  return (
    <p className={styles.price}>
      <span className="sr-only">Sale price </span>
      <span className={styles.now}>{formatPrice(salePrice, symbol)}</span>
      <span className="sr-only">, regular price </span>
      <del className={styles.was}>{formatPrice(regularPrice, symbol)}</del>
    </p>
  );
}
