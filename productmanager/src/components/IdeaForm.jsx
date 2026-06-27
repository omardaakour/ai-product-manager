import { useState } from 'react';
import styles from './IdeaForm.module.css';

const EXAMPLE_IDEAS = [
  'Food delivery application for Mars',
  'AI-powered personal finance coach for freelancers',
  'Marketplace for sustainable home renovation materials',
];

function IdeaForm({ onSubmit, loading, disabled }) {
  const [idea, setIdea] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = idea.trim();
    if (!trimmed || loading) return;
    onSubmit(trimmed);
  };

  const handleExampleClick = (example) => {
    setIdea(example);
  };

  return (
    <section className={`card shadow-sm ${styles.card}`}>
      <div className="card-body p-4 p-md-5">
        <div className={styles.formHeader}>
          <h2 className={`${styles.formTitle} mb-2`}>Describe your business idea</h2>
          <p className={`${styles.formDesc} mb-0`}>
            Enter a product concept and our AI will generate a full project proposal — features,
            timeline, tech stack, and more.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="business-idea" className="form-label fw-medium">
              Business idea
            </label>
            <textarea
              id="business-idea"
              className={`form-control ${styles.textarea}`}
              rows={4}
              placeholder="e.g. Food delivery application for Mars"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              disabled={loading}
              required
              minLength={10}
              maxLength={2000}
            />
            <div className={`form-text text-end ${styles.charCount}`}>{idea.length} / 2000</div>
          </div>

          <div className="d-flex flex-column flex-sm-row gap-2 align-items-stretch align-items-sm-center">
            <button
              type="submit"
              className={`btn btn-primary ${styles.submitBtn}`}
              disabled={disabled || loading || idea.trim().length < 10}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  />
                  Generating proposal…
                </>
              ) : (
                <>
                  <i className="bi bi-stars me-2" aria-hidden="true" />
                  Generate Proposal
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-4 pt-4 border-top">
          <p className={`${styles.examplesLabel} mb-3`}>Try an example</p>
          <div className="d-flex flex-wrap gap-2">
            {EXAMPLE_IDEAS.map((example) => (
              <button
                key={example}
                type="button"
                className={`btn btn-sm btn-outline-secondary ${styles.exampleBtn}`}
                onClick={() => handleExampleClick(example)}
                disabled={loading}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default IdeaForm;
