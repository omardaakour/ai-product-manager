import HeroBanner from '../components/HeroBanner';
import IdeaForm from '../components/IdeaForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import ProposalDisplay from '../components/proposal/ProposalDisplay';
import { useProposal } from '../hooks/useProposal';
import styles from './HomePage.module.css';

function HomePage() {
  const { proposal, loading, error, submitIdea, reset } = useProposal();

  const handleReset = () => {
    reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  console.log("home page proposal");

  return (
    <div className={styles.page}>
      {!proposal && <HeroBanner />}

      <ErrorAlert message={!proposal ? error : null} onDismiss={reset} />

      {!proposal && (
        <IdeaForm onSubmit={submitIdea} loading={loading} disabled={loading} />
      )}

      {loading && (
        <div className="mt-4">
          <LoadingSpinner />
        </div>
      )}

      {proposal && (
        <ProposalDisplay proposal={proposal} onReset={handleReset} />
      )}
    </div>
  );
}

export default HomePage;
