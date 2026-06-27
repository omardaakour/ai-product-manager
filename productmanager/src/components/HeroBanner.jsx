import styles from './HeroBanner.module.css';

const HIGHLIGHTS = [
  {
    icon: 'bi-cpu',
    title: 'AI Analysis',
    description: 'Deep understanding of your market and problem space',
  },
  {
    icon: 'bi-file-earmark-richtext',
    title: 'Full Proposal',
    description: 'Features, timeline, tech stack, and monetization',
  },
  {
    icon: 'bi-signpost-2',
    title: 'Action Plan',
    description: 'Clear next steps to move from idea to MVP',
  },
];

function HeroBanner() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <div className="text-center mb-4 mb-md-5">
        <span className={styles.eyebrow}>
          <i className="bi bi-stars me-2" aria-hidden="true" />
          Powered by AI
        </span>
        <h2 className={styles.headline}>
          Turn any business idea into a{' '}
          <span className={styles.highlight}>complete product proposal</span>
        </h2>
        <p className={styles.lead}>
          Describe your concept below. Get a structured plan with features, user stories,
          roadmap, and technical recommendations.
        </p>
      </div>

      <div className="row g-3 g-md-4">
        {HIGHLIGHTS.map(({ icon, title, description }) => (
          <div key={title} className="col-12 col-md-4">
            <div className={styles.highlightCard}>
              <div className={styles.iconWrap} aria-hidden="true">
                <i className={`bi ${icon}`} />
              </div>
              <h3 className="h6 fw-semibold mb-1">{title}</h3>
              <p className="small text-muted mb-0">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HeroBanner;
