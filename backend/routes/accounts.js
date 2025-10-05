import express from "express";
import db from "../db/connection.js";

const router = express.Router();

// GET all accounts with customer name
router.get("/", (req, res) => {
  const sql = `
    SELECT a.id, a.customer_id, c.name as customer, a.type, a.balance
    FROM accounts a
    JOIN customers c ON a.customer_id = c.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// POST new account
router.post("/", (req, res) => {
  db.query("INSERT INTO accounts SET ?", req.body, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json({ id: results.insertId, ...req.body });
  });
});

// PUT update account
router.put("/:id", (req, res) => {
  db.query("UPDATE accounts SET ? WHERE id = ?", [req.body, req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ id: req.params.id, ...req.body });
  });
});

// DELETE account
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM accounts WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ deleted: true });
  });
});

export default router;
