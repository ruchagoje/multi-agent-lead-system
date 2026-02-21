export function qualificationAgent(message) {
  const text = message.toLowerCase();

  if (text.includes("urgent") || text.includes("immediately")) {
    return "high";
  }

  return "normal";
}
