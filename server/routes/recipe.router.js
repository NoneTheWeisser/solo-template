const express = require("express");
const pool = require("../modules/pool");
const router = express.Router();

router.post("/", async (req , res) => {
    const { instructions, image_url } = req.body;

    const query = `
    INSERT INTO test_recipes (instructions, image_url)
    VALUES ($1, $2)
    RETURNING *;
    `;

    try{
        const result = await pool.query(query, [instructions, image_url]);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error("Error adding recipe:", error);
        res.sendStatus(500);
    }
})

module.exports = router;