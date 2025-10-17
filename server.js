import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/session", async (_req, res) => {
  try {
    const upstream = await fetch("https://api.openai.com/v1/realtime/sessions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ model: "gpt-realtime-mini", voice: "alloy" }),
    });

    const data = await upstream.json();

    // 统一扁平化
    const token =
      data?.client_secret?.value ||
      data?.client_secret ||
      data?.value ||
      data?.token ||
      null;

    if (!token) {
      console.error("No client_secret in upstream payload:", data);
      return res.status(500).json({ error: "No client_secret" });
    }

    res.set("Cache-Control", "no-store");
    return res.json({ client_secret: token }); // ← 关键：扁平返回
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create session" });
  }
});

app.listen(3000, () => {
  console.log("✅ Realtime server running at http://localhost:3000");
  console.log("Using server file:", new URL('', import.meta.url).pathname);
});
