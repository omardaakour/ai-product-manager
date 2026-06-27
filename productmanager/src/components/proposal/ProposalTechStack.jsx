import styles from './ProposalSections.module.css';

function ProposalTechStack({ techStack }) {
  if (!techStack?.length) return null;

  const isObjectArray = typeof techStack[0] === 'object';

  return (
    <div className="col-12">
      <div className={`card border-0 shadow-sm ${styles.sectionCard}`}>
        <div className="card-body p-4">
          <div className={`${styles.sectionHeader} mb-3`}>
            <span className={styles.iconCircle} aria-hidden="true">
              <i className="bi bi-stack" />
            </span>
            <h3 className={`h6 fw-semibold mb-0 ${styles.sectionTitle}`}>
              Recommended Tech Stack
            </h3>
          </div>
          {isObjectArray ? (
            <div className="row g-3">
              {techStack.map((group, index) => (
                <div key={index} className="col-6 col-md-4 col-lg-3">
                  <div className={styles.techGroup}>
                    <span className={styles.techCategory}>
                      {group.category || group.layer}
                    </span>
                    <div className="d-flex flex-wrap gap-1 mt-2">
                      {(group.technologies || group.items || []).map((tech) => (
                        <span key={tech} className={styles.techBadge}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="d-flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span key={tech} className={styles.techBadge}>
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProposalTechStack;
