function ErrorAlert({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="alert alert-danger d-flex align-items-start gap-3 mb-4" role="alert">
      <i className="bi bi-exclamation-triangle-fill fs-5 flex-shrink-0 mt-1" aria-hidden="true" />
      <div className="flex-grow-1">
        <strong className="d-block mb-1">Something went wrong</strong>
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          className="btn-close"
          aria-label="Dismiss error"
          onClick={onDismiss}
        />
      )}
    </div>
  );
}

export default ErrorAlert;
