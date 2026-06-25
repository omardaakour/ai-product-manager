require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");
const { buildProposalPrompt } = require("../prompts/proposalPrompt");
const { buildReviewPrompt } = require("../prompts/reviewPrompt");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

function parseJsonResponse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error("AI response was not valid JSON");
  }
}

async function generateProposal(idea) {
  if (!idea || idea.trim() === "") {
    throw new Error("Business idea is required");
  }

  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY in .env file");
  }

  const prompt = buildProposalPrompt(idea);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  return parseJsonResponse(response.text);
}

async function reviewProposal(proposal) {
  if (!proposal) {
    throw new Error("Proposal is required");
  }

  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY in .env file");
  }

  const prompt = buildReviewPrompt(proposal);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  return parseJsonResponse(response.text);
}

module.exports = {
  generateProposal,
  reviewProposal,
};