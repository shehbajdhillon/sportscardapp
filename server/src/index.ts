import "dotenv/config";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";
import { fal } from "@fal-ai/client";
import generate from "./routes/generate.js";

fal.config({
  credentials: process.env.FAL_KEY,
});

const app = new Hono();

app.use("*", cors());

app.get("/api/health", (c) => {
  return c.json({ status: "ok" });
});

app.get("/api/card-styles", (c) => {
  return c.json([
    {
      id: "classic",
      name: "Classic",
      description: "Traditional sports card aesthetic with clean lines and studio lighting",
      colors: ["#1a1a2e", "#e94560", "#0f3460"],
    },
    {
      id: "holographic",
      name: "Holographic",
      description: "Futuristic prismatic design with rainbow light effects",
      colors: ["#667eea", "#764ba2", "#f093fb"],
    },
    {
      id: "rookie",
      name: "Rookie",
      description: "Golden rookie card with warm glow and special energy",
      colors: ["#f7971e", "#ffd200", "#e1a100"],
    },
    {
      id: "all-star",
      name: "All-Star",
      description: "Explosive cosmic design with flames and star energy",
      colors: ["#ff416c", "#ff4b2b", "#ffb347"],
    },
    {
      id: "street",
      name: "Street",
      description: "Urban graffiti art style with bold spray paint effects",
      colors: ["#11998e", "#38ef7d", "#1f4037"],
    },
  ]);
});

app.route("/", generate);

serve(
  {
    fetch: app.fetch,
    port: 3000,
    hostname: "0.0.0.0",
  },
  (info) => {
    console.log(`Server running on http://0.0.0.0:${info.port}`);
  }
);
