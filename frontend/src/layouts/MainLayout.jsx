import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import AddExpenseModal from "../components/AddExpenseModal";
import ChatBot from "../components/ChatBot";
import FloatingButton from "../components/FloatingButton";

const MainLayout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const openAddExpense = () => {
    setEditingExpense(null);
    setIsModalOpen(true);
  };

  const closeExpenseModal = () => {
    setIsModalOpen(false);
    setEditingExpense(null);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#111827] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {isSidebarOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 bg-slate-950/50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <Sidebar
        open={isSidebarOpen}
        collapsed={isSidebarCollapsed}
        onClose={() => setIsSidebarOpen(false)}
        onToggleCollapsed={() => setIsSidebarCollapsed((value) => !value)}
      />

      <div className={`flex-1 flex flex-col min-w-0 transition-[margin] duration-300 ${isSidebarCollapsed ? "lg:ml-20" : "lg:ml-64"}`}>
        <TopNavbar
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 bg-[#f7f7fc] p-4 dark:bg-brand-dark sm:p-6 lg:p-8">
          <Outlet context={{
            openAddExpense,
            editExpense: (expense) => {
              setEditingExpense(expense);
              setIsModalOpen(true);
            },
          }} />
        </main>
      </div>

      <AddExpenseModal
        open={isModalOpen}
        onClose={closeExpenseModal}
        expense={editingExpense}
      />
      <FloatingButton onClick={openAddExpense} />
      <ChatBot />
    </div>
  );
};

export default MainLayout;