const { generateProposal: generateAiProposal } = require("../services/aiService");

const generateProposal = async (req, res) => {
  const { idea } = req.body;

  if (!idea || idea.trim() === "") {
    return res.status(400).json({ message: "Idea is required" });
  }

  try {
    const proposal = await generateAiProposal(idea);

    return res.status(200).json({
      message: "Proposal generated",
      proposal,
    });
  } catch (error) {
    console.error("Generate proposal error:", error.message);

    return res.status(500).json({
      message: "Failed to generate proposal",
      error: error.message,
    });
  }
};

module.exports = {
  generateProposal,
};