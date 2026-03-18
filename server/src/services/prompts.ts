interface PlayerInfo {
  name: string;
  team: string;
  jerseyNumber: string;
  position: string;
}

const promptTemplates: Record<string, (playerInfo: PlayerInfo) => string> = {
  classic: (playerInfo) =>
    `Transform this person into a professional basketball trading card portrait. Classic sports card style with clean sharp lines, professional studio lighting, wearing a ${playerInfo.team} basketball jersey #${playerInfo.jerseyNumber}. Traditional Topps/Upper Deck card art aesthetic. Dynamic pose, determined expression.`,

  holographic: (playerInfo) =>
    `Transform this person into a futuristic holographic basketball card portrait. Prismatic rainbow light effects, metallic sheen, iridescent colors reflecting off the surface. Wearing a ${playerInfo.team} basketball jersey #${playerInfo.jerseyNumber}. Ethereal glow, sci-fi sports aesthetic.`,

  rookie: (playerInfo) =>
    `Transform this person into a golden rookie basketball card portrait. Warm golden glow emanating from behind, special rookie energy. Fresh and dynamic, wearing a ${playerInfo.team} basketball jersey #${playerInfo.jerseyNumber}. Young superstar energy, dramatic golden hour lighting.`,

  "all-star": (playerInfo) =>
    `Transform this person into an explosive All-Star basketball card portrait. Flames, stars, and cosmic energy surrounding them. Superhero-like intensity, wearing a ${playerInfo.team} basketball jersey #${playerInfo.jerseyNumber}. Maximum dramatic effect, explosive power radiating outward.`,

  street: (playerInfo) =>
    `Transform this person into an urban streetball basketball card portrait. Graffiti art style, bold street art aesthetic, vibrant spray paint effects. Wearing a ${playerInfo.team} basketball jersey #${playerInfo.jerseyNumber}. Urban playground energy, bold artistic style.`,
};

export function buildPrompt(style: string, playerInfo: PlayerInfo): string {
  const templateFn = promptTemplates[style] ?? promptTemplates["classic"];
  return templateFn!(playerInfo);
}
