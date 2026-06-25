function validateIdea(idea) {
  if (!idea || typeof idea !== "string") {
    return "Idea is required and must be text";
  }

  if (idea.trim().length < 5) {
    return "Idea must be at least 5 characters long";
  }

  if (idea.trim().length > 500) {
    return "Idea is too long. Max 500 characters";
  }

  return null;
}

module.exports = validateIdea;