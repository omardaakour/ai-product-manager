import styles from './ProposalSections.module.css';

function ProposalRisks({ risks }) {
  if (!risks?.length) return null;

  return (
    <div className="col-12 col-lg-6">
      <div className={`card h-100 border-0 shadow-sm ${styles.sectionCard}`}>
        <div className="card-body p-4">
          <div className={`${styles.sectionHeader} mb-3`}>
            <span className={styles.iconCircle} aria-hidden="true">
              <i className="bi bi-shield-exclamation" />
            </span>
            <h3 className={`h6 fw-semibold mb-0 ${styles.sectionTitle}`}>
              Risks & Mitigations
            </h3>
          </div>
          <div className="d-flex flex-column gap-3">
            {risks.map((item, index) => {
              const risk = typeof item === 'string' ? item : item.risk;
              const mitigation = typeof item === 'object' ? item.mitigation : null;

              return (
                <div key={index} className={styles.riskItem}>
                  <p className="mb-1 fw-medium">{risk}</p>
                  {mitigation && (
                    <p className="small text-muted mb-0">
                      <i className="bi bi-arrow-return-right me-1" aria-hidden="true" />
                      {mitigation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProposalRisks;
