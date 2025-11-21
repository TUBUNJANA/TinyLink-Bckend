import express from "express";
import cors from "cors";
import linksRoutes from "./routes/links.js";
import redirectRoutes from "./routes/redirect.js";

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/healthz", (req, res) => {
  res.json({ ok: true, version: "1.0" });
});

// API
app.use("/api/links", linksRoutes);

// Redirect handler must be last
app.use("/", redirectRoutes);

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`API running on ${port}`));
