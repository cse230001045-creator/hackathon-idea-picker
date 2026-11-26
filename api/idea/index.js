const ideasByTheme = new Map([
  ["campus", [
    "Build a campus map that shows quiet study spots.",
    "Make a lost-and-found board for your college.",
    "Build a tool that matches students for study sessions."
  ]],
  ["community", [
    "Create a board for sharing surplus food.",
    "Build a map of public water refill stations.",
    "Make a calendar for neighborhood volunteering."
  ]]
]);

module.exports = async function getIdea(_context, request) {
  const choices = ideasByTheme.get(request.query.theme ?? "campus");
  const headers = { "content-type": "application/json", "cache-control": "no-store" };

  if (!choices) {
    return { status: 400, headers, body: { error: "Choose campus or community." } };
  }

  const idea = choices[Math.floor(Math.random() * choices.length)];
  return { status: 200, headers, body: { idea } };
};
