import styles from './ProposalSections.module.css';

function ProposalTextSection({ title, icon, content }) {
  if (!content) return null;

  return (
    <div className="col-12 col-lg-6">
      <div className={`card h-100 border-0 shadow-sm ${styles.sectionCard}`}>
        <div className="card-body p-4">
          <div className={styles.sectionHeader}>
            <span className={styles.iconCircle} aria-hidden="true">
              <i className={`bi ${icon}`} />
            </span>
            <h3 className={`h6 fw-semibold mb-0 ${styles.sectionTitle}`}>{title}</h3>
          </div>
          <p className={`mb-0 ${styles.bodyText}`}>{content}</p>
        </div>
      </div>
    </div>
  );
}

export default ProposalTextSection;
