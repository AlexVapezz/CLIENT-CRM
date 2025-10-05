import express from "express";
import db from "../db/connection.js";

const router = express.Router();

// GET all customers
router.get("/", (req, res) => {
  db.query("SELECT * FROM customers", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// POST new customer
router.post("/", (req, res) => {
  db.query("INSERT INTO customers SET ?", req.body, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json({ id: results.insertId, ...req.body });
  });
});

// PUT update customer
router.put("/:id", (req, res) => {
  db.query("UPDATE customers SET ? WHERE id = ?", [req.body, req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ id: req.params.id, ...req.body });
  });
});

// DELETE customer
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM customers WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ deleted: true });
  });
});

export default router;
