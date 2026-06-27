import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className="container py-3 py-md-4">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <div className={styles.logo} aria-hidden="true">
              <i className="bi bi-lightbulb-fill" />
            </div>
            <div>
              <h1 className={`${styles.title} mb-0`}>AI Product Manager</h1>
              <p className={`${styles.subtitle} mb-0`}>
                From concept to complete project plan
              </p>
            </div>
          </div>
          <span className={`badge ${styles.statusBadge} d-none d-sm-inline-flex`}>
            <span className={styles.statusDot} aria-hidden="true" />
            Ready to connect
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;
