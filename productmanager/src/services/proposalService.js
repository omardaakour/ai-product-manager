import apiClient from './apiClient';

export async function generateProposal(idea) {
  const { data } = await apiClient.post('/proposals/generate', { idea });
  return data.proposal;
}