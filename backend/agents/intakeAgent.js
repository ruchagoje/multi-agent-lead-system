export function intakeAgent(data) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(data.email)) {
    return { valid: false, reason: "Invalid email" };
  }

  if (data.message.length < 15) {
    return { valid: false, reason: "Message too short" };
  }

  const allowedSources = ["facebook", "google", "website"];
  if (!allowedSources.includes(data.source)) {
    return { valid: false, reason: "Invalid source" };
  }

  return { valid: true };
}