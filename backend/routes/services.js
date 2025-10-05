import express from "express";
import db from "../db/connection.js";

const router = express.Router();

// GET all services with customer name
router.get("/", (req, res) => {
  const sql = `
    SELECT s.id, s.customer_id, c.name as customer, s.name, s.monthly_cost
    FROM services s
    JOIN customers c ON s.customer_id = c.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// POST new service
router.post("/", (req, res) => {
  db.query("INSERT INTO services SET ?", req.body, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json({ id: results.insertId, ...req.body });
  });
});

// PUT update service
router.put("/:id", (req, res) => {
  db.query("UPDATE services SET ? WHERE id = ?", [req.body, req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ id: req.params.id, ...req.body });
  });
});

// DELETE service
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM services WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ deleted: true });
  });
});

export default router;
