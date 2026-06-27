import styles from './ProposalSections.module.css';

function ProposalListSection({ title, icon, items }) {
  if (!items?.length) return null;

  return (
    <div className="col-12 col-md-6 col-lg-4">
      <div className={`card h-100 border-0 shadow-sm ${styles.sectionCard}`}>
        <div className="card-body p-4">
          <div className={styles.sectionHeader}>
            <span className={styles.iconCircle} aria-hidden="true">
              <i className={`bi ${icon}`} />
            </span>
            <h3 className={`h6 fw-semibold mb-0 ${styles.sectionTitle}`}>{title}</h3>
          </div>
          <ul className={`list-unstyled mb-0 ${styles.list}`}>
            {items.map((item, index) => (
              <li key={`${title}-${index}`}>
                <i className="bi bi-check2-circle me-2" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProposalListSection;
