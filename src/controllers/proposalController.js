const generateProposal = (req, res) => {
  const { idea } = req.body;

  if (!idea) {
    return res.status(400).json({ message: "Idea is required" });
  }

  res.json({
    message: "Proposal generated",
    idea: idea,
  });
};

module.exports = {
  generateProposal,
};