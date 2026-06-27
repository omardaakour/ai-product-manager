import { useState } from 'react';

function RenderValue({ value }) {
  if (value === null || value === undefined || value === '') return null;

  if (Array.isArray(value)) {
    return (
      <ul className="mb-0">
        {value.map((item, index) => (
          <li key={index}>
            <RenderValue value={item} />
          </li>
        ))}
      </ul>
    );
  }

  if (typeof value === 'object') {
    return (
      <div className="ms-2">
        {Object.entries(value).map(([key, val]) => (
          <div key={key} className="mb-2">
            <strong>{formatTitle(key)}:</strong>{' '}
            <RenderValue value={val} />
          </div>
        ))}
      </div>
    );
  }

  return <span>{String(value)}</span>;
}

function formatTitle(text) {
  return text
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (char) => char.toUpperCase());
}

function ProposalCard({ title, value }) {
  if (value === null || value === undefined || value === '') return null;

  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-body">
        <h4 className="h5 mb-3">{formatTitle(title)}</h4>
        <RenderValue value={value} />
      </div>
    </div>
  );
}

function App() {
  const [idea, setIdea] = useState('');
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate(e) {
    e.preventDefault();

    if (!idea.trim()) {
      setError('Please enter a business idea.');
      return;
    }

    setLoading(true);
    setError('');
    setProposal(null);

    try {
      const response = await fetch('/api/proposals/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idea }),
      });

      const data = await response.json();

      console.log('Backend response:', data);

      if (!response.ok) {
        throw new Error(data.error || data.message || 'Failed to generate proposal');
      }
      console.log("proposal",data)
      setProposal(data.proposal || data);
      
    } catch (err) {
      console.error('Frontend error:', err);
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }

  }

  console.log("app ",proposal)
  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand mb-0 h1">
            AI Product Manager
          </span>
        </div>
      </nav>

      <main className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-9">
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body p-4">
                <h1 className="h3 mb-3">Generate Software Project Proposal</h1>

                <form onSubmit={handleGenerate}>
                  <label className="form-label fw-semibold">
                    Business idea
                  </label>

                  <textarea
                    className="form-control mb-3"
                    rows="5"
                    placeholder="Example: Food delivery app for students"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                  />

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Generating...' : 'Generate AI Proposal'}
                  </button>
                </form>

                {error && (
                  <div className="alert alert-danger mt-3 mb-0">
                    {error}
                  </div>
                )}
              </div>
            </div>

            {proposal && (
              <div>
                <div className="card shadow-sm border-0 mb-4">
                  <div className="card-body">
                    <h2 className="h3 mb-2">
                      {proposal.productName || proposal.title || 'Generated Proposal'}
                    </h2>

                    {proposal.elevatorPitch && (
                      <p className="lead mb-0">{proposal.elevatorPitch}</p>
                    )}
                  </div>
                </div>

                {Object.entries(proposal).map(([key, value]) => {
                  if (key === 'productName' || key === 'elevatorPitch') {
                    return null;
                  }

                  return (
                    <ProposalCard
                      key={key}
                      title={key}
                      value={value}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;