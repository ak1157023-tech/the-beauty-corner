import { Link } from 'react-router-dom';
import styles from './Button.module.css';

/**
 * One button for the whole site.
 * variant: "solid" (black), "outline", "inverse" (white, for dark backgrounds), "text" (underlined link)
 * Pass `to` for an in-site link, `href` for an outside link, otherwise it renders a real <button>.
 */
export default function Button({ to, href, variant = 'solid', full = false, className = '', children, ...rest }) {
  const classes = [styles.btn, styles[variant], full && styles.full, className].filter(Boolean).join(' ');
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
