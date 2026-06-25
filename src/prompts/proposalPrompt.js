function buildProposalPrompt(idea) {
  return `
You are an expert AI Product Manager.

The user will give you a simple business idea.
Your task is to transform it into a complete software project proposal.

Business idea:
"${idea}"

Return ONLY valid JSON.
Do not include markdown.
Do not include explanations outside the JSON.
Do not wrap the JSON in backticks.

The JSON must follow this exact structure:

{
  "productName": "string",
  "elevatorPitch": "string",
  "problemStatement": "string",
  "targetAudience": ["string"],
  "coreFeatures": ["string"],
  "userStories": [
    {
      "role": "string",
      "goal": "string",
      "benefit": "string"
    }
  ],
  "acceptanceCriteria": ["string"],
  "sprintPlan": [
    {
      "sprint": "string",
      "goal": "string",
      "tasks": ["string"]
    }
  ],
  "apiSuggestions": [
    {
      "method": "GET/POST/PUT/PATCH/DELETE",
      "endpoint": "string",
      "description": "string"
    }
  ],
  "databaseDesign": [
    {
      "tableOrCollection": "string",
      "fields": ["string"]
    }
  ],
  "risks": [
    {
      "risk": "string",
      "impact": "Low/Medium/High",
      "mitigation": "string"
    }
  ],
  "technologyStack": {
    "frontend": ["string"],
    "backend": ["string"],
    "database": ["string"],
    "ai": ["string"],
    "otherTools": ["string"]
  }
}

Make the proposal realistic, clear, and suitable for a beginner software development team.
`;
}

module.exports = {
  buildProposalPrompt,
};
