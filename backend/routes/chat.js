const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const Expense = require("../models/Expense");
const Budget = require("../models/Budget");
const User = require("../models/User");
const router = express.Router();

router.use(authMiddleware);

// AI Chat Endpoint - Get smart responses with user data context
router.post("/", async (req, res) => {
  const { message } = req.body;
  
  if (!message || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    // Fetch user data for context
    const user = await User.findById(req.user.id);
    const expenses = await Expense.find({ user_id: req.user.id });
    const budgets = await Budget.find({ user_id: req.user.id });

    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const monthlyExpenses = expenses.filter((expense) => expense.date.startsWith(currentMonth));
    const totalExpense = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const monthlyIncome = user?.monthly_income || 0;
    const savings = monthlyIncome - totalExpense;

    // Category totals
    const categoryTotals = {};
    monthlyExpenses.forEach((exp) => {
      categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
    });

    // Get highest category
    const highestCategory = Object.keys(categoryTotals).length > 0
      ? Object.keys(categoryTotals).reduce((a, b) => 
          categoryTotals[a] > categoryTotals[b] ? a : b
        )
      : "None";

    const response = generateResponse(message, {
      totalExpense,
      monthlyIncome,
      savings,
      categoryTotals,
      highestCategory,
      expenseCount: monthlyExpenses.length,
      budgetCount: budgets.length,
    });

    res.json({ response });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Failed to process message" });
  }
});

// Smart response generation based on user data
function generateResponse(userMessage, userData) {
  const text = userMessage.toLowerCase();
  const {
    totalExpense,
    monthlyIncome,
    savings,
    categoryTotals,
    highestCategory,
    expenseCount,
    budgetCount,
  } = userData;

  // Expense/Spending queries
  if (/\b(?:how much|spent|spending|expense|expenses)\b/.test(text)) {
    return `💰 You've spent ₹${totalExpense.toLocaleString()} this month. Your highest spending is in **${highestCategory}** with ₹${categoryTotals[highestCategory]?.toLocaleString() || 0}.`;
  }

  // Savings queries
  if (/\b(?:saving|savings|save)\b/.test(text)) {
    return `💵 Your current-month savings are ₹${savings.toLocaleString()}. ${
      savings > monthlyIncome * 0.2
        ? `✅ Great! You're saving more than 20% of your income.`
        : `⚠️ You might want to increase savings. Aim for 20% of your income (₹${Math.round(monthlyIncome * 0.2).toLocaleString()}).`
    }`;
  }

  // Budget help
  if (/\b(?:budget|budgets|limit|limits)\b/.test(text)) {
    return `📊 You have ${budgetCount} category budgets set. I recommend using the 50/30/20 rule: 50% for needs, 30% for wants, 20% for savings. Visit Budget Planner to set or adjust your limits!`;
  }

  // Income queries
  if (/\b(?:income|earn|salary)\b/.test(text)) {
    return `💼 Your monthly income is ₹${monthlyIncome.toLocaleString()}. ${
      monthlyIncome > 0
        ? `Your expense-to-income ratio is ${((totalExpense / monthlyIncome) * 100).toFixed(1)}%.`
        : `Please update your monthly income in Profile settings.`
    }`;
  }

  // Category-specific insights
  if (/\b(?:category|categories)\b/.test(text)) {
    const categories = Object.entries(categoryTotals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([cat, amount]) => `**${cat}**: ₹${amount.toLocaleString()}`)
      .join(", ");
    return `📈 Top 3 spending categories: ${categories}. Would you like to reduce spending in any category?`;
  }

  // Predictions
  if (/\b(?:predict|prediction|forecast|next month)\b/.test(text)) {
    const predictedExpense = Math.round(totalExpense * 1.05);
    return `🔮 Based on your spending pattern, next month you'll likely spend around ₹${predictedExpense.toLocaleString()} (5% inflation factor included). Check the Predictions page for detailed analysis!`;
  }

  // AI Insights
  if (/\b(?:insight|insights|advice|recommendation)\b/.test(text)) {
    return `🤖 Visit the AI Insights page for personalized financial recommendations based on the 50/30/20 budgeting rule. You'll get smart tips to optimize your spending!`;
  }

  // Help request
  if (/\b(?:help|what can you do)\b/.test(text)) {
    return `🎯 I can help you with:\n✔ Expense tracking\n✔ Budget planning\n✔ Savings goals\n✔ Spending analysis\n✔ Financial predictions\n\nAsk me anything like "how much did I spend?" or "what's my savings?"`;
  }

  if (/^(?:hello|hi|hey)\b/.test(text)) {
    return `👋 Hello! I'm your AI Expense Assistant. I can see you've made ${expenseCount} transactions this month. What would you like to know about your finances?`;
  }

  // Default response
  return `I'm here to help! You can ask me about your expenses, budgets, savings, or financial predictions. What would you like to know? 🤖`;
}

module.exports = router;
