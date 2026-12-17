import ExpenseTable from "../components/ExpenseTable";
import { useOutletContext } from "react-router-dom";

export default function Transactions() {
  const { openAddExpense, editExpense } = useOutletContext();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">All Transactions</h2>
      </div>

      <div className="bg-white dark:bg-[#1f2937] p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm transition-colors">
        <ExpenseTable onEdit={editExpense} onAddExpense={openAddExpense} />
      </div>
    </div>
  );
}