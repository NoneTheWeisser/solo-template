const express = require("express");
const pool = require("../modules/pool");
const router = express.Router();

router.post("/", async (req, res) => {
  const { instructions, image_url } = req.body;

  const sqlText = `
    INSERT INTO test_recipes (instructions, image_url)
    VALUES ($1, $2)
    RETURNING *;
    `;

  try {
    const result = await pool.query(sqlText, [instructions, image_url]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error adding recipe:", error);
    res.sendStatus(500);
  }
});

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM test_recipes ORDER BY id DESC;"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching recipes:", error);
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
});

module.exports = router;
