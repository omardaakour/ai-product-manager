export function normalizeProposal(proposal) {
  return {
    title: proposal.title || proposal.projectName || 'Project Proposal',
    executiveSummary: proposal.executiveSummary || proposal.summary,
    problemStatement: proposal.problemStatement || proposal.problem,
    targetAudience: proposal.targetAudience || proposal.audience,
    valueProposition: proposal.valueProposition,
    keyFeatures: proposal.keyFeatures || proposal.features || [],
    userStories: proposal.userStories || [],
    techStack: proposal.techStack || proposal.technology || [],
    timeline: proposal.timeline || proposal.phases || [],
    monetization: proposal.monetization || proposal.businessModel,
    competitiveAnalysis: proposal.competitiveAnalysis || proposal.competitors,
    risks: proposal.risks || [],
    successMetrics: proposal.successMetrics || proposal.metrics || proposal.kpis || [],
    mvpScope: proposal.mvpScope || proposal.mvp || [],
    nextSteps: proposal.nextSteps || proposal.recommendations || [],
  };
}
