import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => res.json({ ok: true, app: "MEGA DONAT" }));

// Telegram webhook endpoint placeholder.
// Configure TELEGRAM_BOT_TOKEN and a verified webhook before enabling real bot actions.
app.post("/telegram/webhook", async (req, res) => {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return res.status(503).json({ error: "Bot token is not configured" });
  // Webhook processing will be added after deployment and bot setup.
  return res.sendStatus(200);
});

app.listen(PORT, () => console.log(`MEGA DONAT running on ${PORT}`));
