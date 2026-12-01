import Button from './Button.jsx';
import styles from './StateMessage.module.css';

// One consistent way to show "nothing here" and "something went wrong".
export default function StateMessage({ title, message, actionLabel, onAction, actionTo }) {
  return (
    <div className={styles.box} role={onAction ? 'alert' : undefined}>
      {title && <h3 className={styles.title}>{title}</h3>}
      {message && <p className={styles.message}>{message}</p>}
      {actionLabel && (onAction || actionTo) && (
        <Button variant="outline" to={actionTo} onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
