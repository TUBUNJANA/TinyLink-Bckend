import { Router } from "express";
import { pool } from "../db.js";
import { isValidUrl } from "../utils/validateUrl.js";

const router = Router();

// Function to generate a random 6-8 character code
function generateRandomCode(length = 6) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// Ensure the generated code is unique in DB
async function generateUniqueCode() {
  let unique = false;
  let code;
  while (!unique) {
    code = generateRandomCode(6); // 6 characters, you can change 6-8 as needed
    const exists = await pool.query("SELECT code FROM links WHERE code=$1", [code]);
    if (exists.rowCount === 0) unique = true;
  }
  return code;
}

// CREATE
router.post("/", async (req, res) => {
  let { url, code } = req.body;

  if (!isValidUrl(url))
    return res.status(400).json({ error: "Invalid URL" });

  // If no code provided, generate one
  if (!code || code.trim() === "") {
    code = await generateUniqueCode();
  } else {
    // If user provides code, check uniqueness
    const exists = await pool.query("SELECT code FROM links WHERE code=$1", [code]);
    if (exists.rowCount > 0)
      return res.status(409).json({ error: "Code already exists" });
  }

  // Insert link
  await pool.query(
    "INSERT INTO links (code, url) VALUES ($1, $2)",
    [code, url]
  );

  res.status(201).json({ ok: true, code });
});

// LIST
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM links ORDER BY created_at DESC");
  res.json(result.rows);
});

// STATS
router.get("/:code", async (req, res) => {
  const { code } = req.params;

  const result = await pool.query("SELECT * FROM links WHERE code=$1", [code]);

  if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });

  res.json(result.rows[0]);
});

// DELETE
router.delete("/:code", async (req, res) => {
  const { code } = req.params;

  await pool.query("DELETE FROM links WHERE code=$1", [code]);
  res.json({ ok: true });
});

export default router;
