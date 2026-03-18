import { Hono } from "hono";
import { generateCardArt } from "../services/pipeline.js";

const generate = new Hono();

generate.post("/api/generate-card", async (c) => {
  try {
    const body = await c.req.json();
    const { photoBase64, playerInfo, stats, style } = body;

    if (!photoBase64) {
      return c.json({ error: "photoBase64 is required" }, 400);
    }

    if (
      !playerInfo ||
      !playerInfo.name ||
      !playerInfo.team ||
      !playerInfo.jerseyNumber ||
      !playerInfo.position
    ) {
      return c.json(
        {
          error:
            "playerInfo with name, team, jerseyNumber, and position is required",
        },
        400
      );
    }

    if (
      !stats ||
      !stats.ppg ||
      !stats.rpg ||
      !stats.apg ||
      !stats.fgPct ||
      !stats.threePct ||
      !stats.rating ||
      !stats.season
    ) {
      return c.json(
        {
          error:
            "stats with ppg, rpg, apg, fgPct, threePct, rating, and season is required",
        },
        400
      );
    }

    if (!style) {
      return c.json({ error: "style is required" }, 400);
    }

    const imageUrl = await generateCardArt({
      photoBase64,
      playerInfo,
      stats,
      style,
    });

    return c.json({ imageUrl });
  } catch (error) {
    console.error("Error generating card:", error);
    return c.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      500
    );
  }
});

export default generate;
