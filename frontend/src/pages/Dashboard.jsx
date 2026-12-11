import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import SummaryCard from "../components/SummaryCard";
import { useExpense } from "../context/ExpenseContext";

// Placeholders for charts
import PieChartComponent from "../components/PieChartComponent";
import BarChartComponent from "../components/BarChartComponent";
import LineChartComponent from "../components/LineChartComponent";

// Minimal expense table placeholder if we don't have the new one yet
import ExpenseTable from "../components/ExpenseTable";
import { getLocalDateString, getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";
import { motion, useReducedMotion } from "framer-motion";

export default function Dashboard() {
  const { openAddExpense, editExpense } = useOutletContext();
  const reduceMotion = useReducedMotion();
  const { expenses, budgets, totalIncome, totalExpense, monthlyExpense, savings } = useExpense();
  
  // Calculate today's expense
  const today = getLocalDateString();
  const todaysExpense = expenses
    .filter(e => e.date === today)
    .reduce((sum, item) => sum + item.amount, 0);

  // Calculate monthly expense
  const currentMonth = getLocalMonthString();
  const priorMonthDate = new Date();
  priorMonthDate.setDate(1);
  priorMonthDate.setMonth(priorMonthDate.getMonth() - 1);
  const priorMonth = `${priorMonthDate.getFullYear()}-${String(priorMonthDate.getMonth() + 1).padStart(2, "0")}`;
  const priorMonthExpense = expenses
    .filter((expense) => expense.date.startsWith(priorMonth))
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const categoryTotals = expenses
    .filter((expense) => expense.date.startsWith(currentMonth))
    .reduce((totals, expense) => {
      totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount);
      return totals;
    }, {});
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  const budgetCategories = Object.entries(budgets).filter(([, limit]) => Number(limit) > 0);
  const budgetRemaining = budgetCategories.length
    ? budgetCategories.reduce((sum, [category, limit]) => sum - (categoryTotals[category] || 0) + Number(limit), 0)
    : null;
  const change = priorMonthExpense
    ? ((monthlyExpense - priorMonthExpense) / priorMonthExpense) * 100
    : null;
  const insightText = monthlyExpense === 0
    ? "Add your first expense this month to see a personalized spending insight."
    : `You spent ${formatCurrency(monthlyExpense)} this month, ${
        change === null
          ? "with no last-month comparison available"
          : `${Math.abs(change).toFixed(1)}% ${change >= 0 ? "more" : "less"} than last month`
      }. ${topCategory ? `${topCategory[0]} is your top category at ${formatCurrency(topCategory[1])}.` : ""}`;

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      
      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          ["TOTAL INCOME", totalIncome, "text-green-500"],
          ["TOTAL EXPENSE", totalExpense, "text-rose-500"],
          ["CURRENT BALANCE", savings, ""],
          ["TODAY'S EXPENSE", todaysExpense, ""],
          ["MONTHLY EXPENSE", monthlyExpense, ""],
          ["SAVINGS", savings, ""],
          ["BUDGET REMAINING", budgetRemaining, ""],
          ["TRANSACTIONS", expenses.length, ""],
        ].map(([title, amount, color], index) => (
          <motion.div
            key={title}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.06 }}
          >
            <SummaryCard
              title={title}
              value={amount === null ? "Not set" : String(amount)}
              numericValue={amount === null ? undefined : amount}
              formatValue={title === "TRANSACTIONS" ? undefined : formatCurrency}
              valueColor={color}
            />
          </motion.div>
        ))}
        
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/60 dark:bg-[#1f2937]/60 backdrop-blur-xl p-6 rounded-3xl border border-white/40 dark:border-slate-700/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] min-h-[300px] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            Expense by Category
          </h3>
          <div className="flex items-center justify-center h-full">
            <PieChartComponent />
          </div>
        </div>
        <div className="bg-white/60 dark:bg-[#1f2937]/60 backdrop-blur-xl p-6 rounded-3xl border border-white/40 dark:border-slate-700/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] min-h-[300px] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            Income vs Expense
          </h3>
          <div className="flex items-center justify-center h-full">
            <BarChartComponent mode="incomeExpense" />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div className="space-y-8">
          <div className="bg-white/60 dark:bg-[#1f2937]/60 backdrop-blur-xl p-6 rounded-3xl border border-white/40 dark:border-slate-700/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] min-h-[250px] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Monthly Trend
            </h3>
            <div className="flex items-center justify-center h-full">
              <LineChartComponent />
            </div>
          </div>
          <div className="bg-white/60 dark:bg-[#1f2937]/60 backdrop-blur-xl p-6 rounded-3xl border border-white/40 dark:border-slate-700/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] min-h-[250px] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Weekly Spending
            </h3>
            <div className="flex items-center justify-center h-full">
              <BarChartComponent mode="weekly" />
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-3xl shadow-lg text-white transform hover:scale-[1.02] transition-transform duration-300">
            <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
              ✨ AI Insights
            </h3>
            <p className="text-white/90 text-sm leading-relaxed">
              {insightText}
            </p>
          </div>

          <div className="bg-white/60 dark:bg-[#1f2937]/60 backdrop-blur-xl p-6 rounded-3xl border border-white/40 dark:border-slate-700/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex-1 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Recent Transactions
            </h3>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              <ExpenseTable onEdit={editExpense} onAddExpense={openAddExpense} />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}