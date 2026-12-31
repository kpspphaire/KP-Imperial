import { useId, useState } from 'react';
import styles from './PasswordField.module.css';

export default function PasswordField({ label, ...props }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const action = (visible ? 'Hide ' : 'Show ') + (label || 'Password').toLowerCase();
  return (
    <div className={styles.field}>
      {label && <label htmlFor={id}>{label}</label>}
      <div className={styles.control}>
        <input {...props} id={id} aria-label={label || 'Password'} type={visible ? 'text' : 'password'} />
        <button type="button" aria-label={action} title={action} aria-controls={id}
          onMouseDown={event => event.preventDefault()} onClick={() => setVisible(value => !value)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            {visible && <path d="M3 3l18 18" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
