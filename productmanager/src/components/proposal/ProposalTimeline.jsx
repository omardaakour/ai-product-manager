import styles from './ProposalSections.module.css';

function ProposalTimeline({ timeline }) {
  if (!timeline?.length) return null;

  return (
    <div className="col-12">
      <div className={`card border-0 shadow-sm ${styles.sectionCard}`}>
        <div className="card-body p-4">
          <div className={`${styles.sectionHeader} mb-4`}>
            <span className={styles.iconCircle} aria-hidden="true">
              <i className="bi bi-calendar3" />
            </span>
            <h3 className={`h6 fw-semibold mb-0 ${styles.sectionTitle}`}>Project Timeline</h3>
          </div>
          <div className={styles.timelineTrack}>
            {timeline.map((phase, index) => (
              <div key={`phase-${index}`} className={styles.timelineItem}>
                <div className={styles.timelineMarker}>
                  <span>{index + 1}</span>
                </div>
                <div className={styles.timelineContent}>
                  <span className={styles.phaseBadge}>Phase {index + 1}</span>
                  <h4 className="h6 fw-semibold mt-2 mb-1">{phase.phase || phase.name}</h4>
                  {phase.duration && (
                    <p className="small text-muted mb-2">
                      <i className="bi bi-clock me-1" aria-hidden="true" />
                      {phase.duration}
                    </p>
                  )}
                  {phase.deliverables?.length > 0 && (
                    <ul className={`list-unstyled small mb-0 ${styles.list}`}>
                      {phase.deliverables.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {!phase.deliverables?.length && phase.description && (
                    <p className="small text-secondary mb-0">{phase.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProposalTimeline;
