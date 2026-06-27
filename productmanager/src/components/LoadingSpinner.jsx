import styles from './LoadingSpinner.module.css';

function LoadingSpinner({ message = 'Generating your project proposal…' }) {
  return (
    <div
      className={`card shadow-sm ${styles.wrapper}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="card-body p-5 text-center">
        <div className={`spinner-border ${styles.spinner}`} aria-hidden="true" />
        <p className="mt-4 mb-2 fw-semibold">{message}</p>
        <p className="text-muted small mb-0">
          This may take a minute while the AI analyzes your idea.
        </p>
      </div>
    </div>
  );
}

export default LoadingSpinner;
