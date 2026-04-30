const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.validateRegister = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== "object") {
    return ["Payload must be a valid JSON object"];
  }

  if (!payload.name || typeof payload.name !== "string" || !payload.name.trim()) {
    errors.push("name is required and must be a non-empty string");
  }

  if (!payload.email || typeof payload.email !== "string" || !emailRegex.test(payload.email)) {
    errors.push("email is required and must be a valid email address");
  }

  if (!payload.password || typeof payload.password !== "string" || payload.password.length < 6) {
    errors.push("password is required and must be at least 6 characters long");
  }

  return errors;
};

exports.validateLogin = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== "object") {
    return ["Payload must be a valid JSON object"];
  }

  if (!payload.email || typeof payload.email !== "string" || !emailRegex.test(payload.email)) {
    errors.push("email is required and must be a valid email address");
  }

  if (!payload.password || typeof payload.password !== "string") {
    errors.push("password is required and must be a string");
  }

  return errors;
};
