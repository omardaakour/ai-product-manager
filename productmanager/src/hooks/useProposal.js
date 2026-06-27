import { useCallback, useState } from 'react';
import { generateProposal } from '../services/proposalService';

export function useProposal() {
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submitIdea = useCallback(async (idea) => {
    setLoading(true);
    setError(null);
    setProposal(null);

    try {
      const data = await generateProposal(idea);
      console.log('Frontend received proposal:', data);
      setProposal(data);
    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        'Failed to generate proposal. Please try again.';

      setError(message);
      console.error('Frontend proposal error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setProposal(null);
    setError(null);
  }, []);

  return { proposal, loading, error, submitIdea, reset };
}