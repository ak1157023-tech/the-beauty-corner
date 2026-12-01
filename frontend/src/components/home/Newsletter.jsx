import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import Button from '../ui/Button.jsx';
import { subscribeToNewsletter } from '../../services/newsletterService.js';
import styles from './Newsletter.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState('');
  const mutation = useMutation({ mutationFn: subscribeToNewsletter });

  const onSubmit = (event) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setFieldError('Please enter a valid email address.');
      return;
    }
    setFieldError('');
    mutation.mutate(value, { onSuccess: () => setEmail('') });
  };

  return (
    <section className={styles.section} aria-labelledby="newsletter-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="newsletter-title" className={styles.title}>
          Join The Beauty Corner
        </h2>
        <p className={styles.text}>Be the first to hear about new arrivals and store news.</p>

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Your email address"
            className={styles.input}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFieldError('');
              if (mutation.isError || mutation.isSuccess) mutation.reset();
            }}
            aria-invalid={Boolean(fieldError)}
            aria-describedby="newsletter-status"
          />
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Subscribing' : 'Subscribe'}
          </Button>
        </form>

        <p id="newsletter-status" className={styles.status} role="status" aria-live="polite">
          {fieldError && <span className={styles.error}>{fieldError}</span>}
          {mutation.isError && <span className={styles.error}>{mutation.error.message}</span>}
          {mutation.isSuccess && <span>Thank you for subscribing.</span>}
        </p>
      </div>
    </section>
  );
}
