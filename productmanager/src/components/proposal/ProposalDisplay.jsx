import ProposalHero from './ProposalHero';
import ProposalTextSection from './ProposalTextSection';
import ProposalListSection from './ProposalListSection';
import ProposalTimeline from './ProposalTimeline';
import ProposalTechStack from './ProposalTechStack';
import ProposalRisks from './ProposalRisks';
import { normalizeProposal } from './proposalUtils';
import styles from './ProposalDisplay.module.css';

function ProposalDisplay({ proposal, onReset }) {
  console.log("proposal display ",proposal);
  if (!proposal) return null;

  const data = normalizeProposal(proposal);

  return (
    <section className={styles.proposal} aria-label="Generated project proposal">
      <ProposalHero
        title={data.title}
        executiveSummary={data.executiveSummary}
        onReset={onReset}
      />

      <div className="row g-4">
      <ProposalListSection
  title="Acceptance Criteria"
  icon="bi-check-circle"
  items={data.acceptanceCriteria}
/>

<ProposalListSection
  title="API Suggestions"
  icon="bi-code-slash"
  items={data.apiSuggestions}
/>

<ProposalListSection
  title="Database Design"
  icon="bi-database"
  items={data.databaseDesign}
/>
        <ProposalTextSection
          title="Problem Statement"
          icon="bi-bullseye"
          content={data.problemStatement}
        />
        <ProposalTextSection
          title="Target Audience"
          icon="bi-people"
          content={data.targetAudience}
        />
        <ProposalTextSection
          title="Value Proposition"
          icon="bi-gem"
          content={data.valueProposition}
        />
        <ProposalTextSection
          title="Monetization Strategy"
          icon="bi-currency-dollar"
          content={data.monetization}
        />
        <ProposalTextSection
          title="Competitive Landscape"
          icon="bi-bar-chart"
          content={data.competitiveAnalysis}
        />

        <ProposalListSection title="Key Features" icon="bi-list-check" items={data.keyFeatures} />
        <ProposalListSection title="MVP Scope" icon="bi-rocket-takeoff" items={data.mvpScope} />
        <ProposalListSection
          title="User Stories"
          icon="bi-person-lines-fill"
          items={data.userStories}
        />
        <ProposalListSection
          title="Success Metrics"
          icon="bi-graph-up-arrow"
          items={data.successMetrics}
        />
        <ProposalListSection title="Next Steps" icon="bi-signpost-split" items={data.nextSteps} />

        <ProposalTechStack techStack={data.techStack} />
        <ProposalTimeline timeline={data.timeline} />
        <ProposalRisks risks={data.risks} />
      </div>
    </section>
  );
}

export default ProposalDisplay;
