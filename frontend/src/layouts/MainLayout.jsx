import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Toaster } from "react-hot-toast";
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

  const openEditExpense = (expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };

  const closeExpenseModal = () => {
    setIsModalOpen(false);
    setEditingExpense(null);
  };

  return (
    <div className="glass-app-bg relative flex min-h-screen text-slate-900 transition-colors duration-200 dark:text-slate-100">
      {/* Decorative atmospheric aurora glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 bottom-8 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px] dark:bg-violet-600/30" />
        <div className="absolute right-[-6rem] top-20 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/10 blur-[130px] dark:bg-fuchsia-600/20" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[120px] dark:bg-indigo-600/20" />
      </div>

      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar
        open={isSidebarOpen}
        collapsed={isSidebarCollapsed}
        onClose={() => setIsSidebarOpen(false)}
        onToggleCollapsed={() => setIsSidebarCollapsed((value) => !value)}
      />

      <div
        className={`relative z-10 flex min-w-0 flex-1 flex-col transition-[padding] duration-300 ${
          isSidebarCollapsed ? "lg:pl-24" : "lg:pl-[17rem]"
        }`}
      >
        <TopNavbar
          onMenuClick={() => setIsSidebarOpen(true)}
          onAddExpense={openAddExpense}
          onEditExpense={openEditExpense}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-7">
          <Outlet
            context={{
              openAddExpense,
              editExpense: openEditExpense,
            }}
          />
        </main>
      </div>

      <AddExpenseModal
        open={isModalOpen}
        onClose={closeExpenseModal}
        expense={editingExpense}
      />
      <FloatingButton onClick={openAddExpense} />
      <ChatBot />
      <Toaster
        position="top-right"
        toastOptions={{
          className:
            "!rounded-2xl !border !border-white/15 !bg-[#161838]/90 !text-white !backdrop-blur-xl !shadow-glass",
        }}
      />
    </div>
  );
};

export default MainLayout;
