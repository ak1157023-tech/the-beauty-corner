import { Link } from 'react-router-dom';
import styles from './AdminLoginPage.module.css';

export default function AdminLoginPage() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <Link to="/" className={styles.back}>← Back to store</Link>
        <div className={styles.mark}>B</div>
        <p className={styles.eyebrow}>THE BEAUTY CORNER</p>
        <h1>Admin sign in</h1>
        <p className={styles.intro}>Manage your store from one considered space.</p>
        <div className={styles.previewNotice}>
          <b>Sign-in preview</b>
          <span>Authentication is not connected yet. Login will be enabled after the secure backend setup.</span>
        </div>
        <label htmlFor="admin-email">Email address</label>
        <input id="admin-email" type="email" placeholder="admin@example.com" disabled />
        <label htmlFor="admin-password">Password</label>
        <input id="admin-password" type="password" placeholder="Enter your password" disabled />
        <button type="button" disabled className={styles.submit}>Sign in</button>
        <p className={styles.note}>For security, no demo credentials or temporary passwords are provided.</p>
        <Link to="/admin" className={styles.previewLink}>Open dashboard preview →</Link>
      </section>
    </main>
  );
}
