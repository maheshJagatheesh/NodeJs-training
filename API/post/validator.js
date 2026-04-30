exports.validateCreatePost = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== "object") {
    return ["Payload must be a valid JSON object"];
  }

  if (!payload.title || typeof payload.title !== "string" || !payload.title.trim()) {
    errors.push("title is required and must be a non-empty string");
  }

  if (!payload.content || typeof payload.content !== "string" || !payload.content.trim()) {
    errors.push("content is required and must be a non-empty string");
  }

  return errors;
};

exports.validateUpdatePost = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== "object") {
    return ["Payload must be a valid JSON object"];
  }

  if (payload.title !== undefined) {
    if (typeof payload.title !== "string" || !payload.title.trim()) {
      errors.push("title must be a non-empty string when provided");
    }
  }

  if (payload.content !== undefined) {
    if (typeof payload.content !== "string" || !payload.content.trim()) {
      errors.push("content must be a non-empty string when provided");
    }
  }

  if (payload.title === undefined && payload.content === undefined) {
    errors.push("At least one field (title or content) is required for update");
  }

  return errors;
};
