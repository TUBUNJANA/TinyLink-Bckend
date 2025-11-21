import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

router.get("/:code", async (req, res) => {
  const { code } = req.params;

  const result = await pool.query("SELECT * FROM links WHERE code=$1", [code]);

  if (result.rowCount === 0) return res.status(404).send("Not Found");

  const link = result.rows[0];

  // Update click stats
  await pool.query(
    "UPDATE links SET total_clicks = total_clicks + 1, last_clicked = NOW() WHERE code=$1",
    [code]
  );

  return res.redirect(302, link.url);
});

export default router;
