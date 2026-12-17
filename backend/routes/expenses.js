const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const Expense = require("../models/Expense");
const router = express.Router();

router.use(authMiddleware);

const validateExpense = (body) => {
  const title = String(body.title || "").trim();
  const category = String(body.category || "").trim();
  const amount = Number(body.amount);
  const date = String(body.date || "");
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? new Date(`${date}T00:00:00Z`)
    : null;

  if (!title) return { error: "Title is required." };
  if (!category) return { error: "Category is required." };
  if (!Number.isFinite(amount) || amount <= 0) {
    return { error: "Amount must be a finite number greater than zero." };
  }
  if (!parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    return { error: "Date must be a valid YYYY-MM-DD date." };
  }

  return { value: { title, category, amount, date } };
};

// Get all expenses for logged in user
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find({ user_id: req.user.id }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new expense
router.post("/", async (req, res) => {
  const validation = validateExpense(req.body);
  if (validation.error) return res.status(400).json({ message: validation.error });

  try {
    const expense = await Expense.create({
      user_id: req.user.id,
      ...validation.value,
    });
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: "Failed to add expense." });
  }
});

router.put("/:id", async (req, res) => {
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({ message: "Invalid expense ID." });
  }

  const validation = validateExpense(req.body);
  if (validation.error) return res.status(400).json({ message: validation.error });

  try {
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, user_id: req.user.id },
      validation.value,
      { new: true, runValidators: true }
    );
    if (!expense) return res.status(404).json({ message: "Expense not found." });
    return res.json(expense);
  } catch (error) {
    console.error("update expense error:", error);
    return res.status(500).json({ message: "Failed to update expense." });
  }
});

// Delete an expense
router.delete("/:id", async (req, res) => {
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({ message: "Invalid expense ID." });
  }

  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, user_id: req.user.id });
    if (!expense) return res.status(404).json({ message: "Expense not found" });
    res.json({ message: "Expense deleted" });
  } catch (error) {
    console.error("delete expense error:", error);
    res.status(500).json({ message: "Failed to delete expense." });
  }
});

module.exports = router;
