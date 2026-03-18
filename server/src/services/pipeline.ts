import { uploadImage, removeBackground, generateStylizedArt } from "./falClient.js";
import { buildPrompt } from "./prompts.js";

interface PlayerInfo {
  name: string;
  team: string;
  jerseyNumber: string;
  position: string;
}

interface Stats {
  ppg: string;
  rpg: string;
  apg: string;
  fgPct: string;
  threePct: string;
  rating: string;
  season: string;
}

interface GenerateCardArtParams {
  photoBase64: string;
  playerInfo: PlayerInfo;
  stats: Stats;
  style: string;
}

export async function generateCardArt(params: GenerateCardArtParams): Promise<string> {
  const { photoBase64, playerInfo, style } = params;

  console.log("Step 1: Uploading photo to fal storage...");
  const uploadedUrl = await uploadImage(photoBase64);
  console.log("Step 1 complete. Uploaded URL:", uploadedUrl);

  console.log("Step 2: Removing background...");
  const noBgUrl = await removeBackground(uploadedUrl);
  console.log("Step 2 complete. Background removed URL:", noBgUrl);

  console.log("Step 3: Building prompt for style:", style);
  const prompt = buildPrompt(style, playerInfo);
  console.log("Step 3 complete. Prompt:", prompt);

  console.log("Step 4: Generating stylized art with FLUX Kontext Pro...");
  const finalImageUrl = await generateStylizedArt(noBgUrl, prompt);
  console.log("Step 4 complete. Final image URL:", finalImageUrl);

  return finalImageUrl;
}
