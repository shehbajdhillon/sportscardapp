import { fal } from "@fal-ai/client";

export async function uploadImage(base64: string): Promise<string> {
  const buffer = Buffer.from(base64, "base64");
  const blob = new Blob([buffer], { type: "image/png" });
  const url = await fal.storage.upload(blob);
  return url;
}

export async function removeBackground(imageUrl: string): Promise<string> {
  const result = await fal.subscribe("fal-ai/birefnet", {
    input: { image_url: imageUrl },
  });
  return (result as any).data.image.url;
}

export async function generateStylizedArt(
  imageUrl: string,
  prompt: string
): Promise<string> {
  const result = await fal.subscribe("fal-ai/flux-pro/kontext", {
    input: { image_url: imageUrl, prompt: prompt },
  });
  return (result as any).data.images[0].url;
}
