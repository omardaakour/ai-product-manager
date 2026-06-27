import styles from './ProposalSections.module.css';

function ProposalHero({ title, executiveSummary, onReset }) {
  return (
    <div className={`card border-0 shadow-sm mb-4 ${styles.heroCard}`}>
      <div className="card-body p-4 p-md-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3">
          <div>
            <span className={`badge ${styles.generatedBadge} mb-3`}>
              <i className="bi bi-stars me-1" aria-hidden="true" />
              AI Generated Proposal
            </span>
            <h2 className={`${styles.title} mb-2`}>{title}</h2>
            {executiveSummary && (
              <p className={`${styles.summary} mb-0`}>{executiveSummary}</p>
            )}
          </div>
          <button
            type="button"
            className={`btn btn-sm ${styles.resetBtn}`}
            onClick={onReset}
          >
            <i className="bi bi-arrow-left me-1" aria-hidden="true" />
            New Idea
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProposalHero;
