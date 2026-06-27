import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={`${styles.footer} border-top`}>
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div className="d-flex align-items-center gap-2">
            <span className={styles.logoMark} aria-hidden="true">
              <i className="bi bi-lightbulb-fill" />
            </span>
            <span className={styles.brand}>AI Product Manager</span>
          </div>
          <p className={`${styles.copy} mb-0 text-center text-md-end`}>
            Transform ideas into actionable product proposals
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
