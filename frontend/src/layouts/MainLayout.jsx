import { Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { motion as Motion, useReducedMotion } from "framer-motion";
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
  const location = useLocation();
  const reduceMotion = useReducedMotion();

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
    <div className="fintech-canvas relative flex min-h-screen text-[#0F172A] transition-colors duration-200 dark:text-[#F9FAFB]">
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-[#0B0F19]/65 backdrop-blur-sm lg:hidden"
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
        className={`flex min-w-0 flex-1 flex-col transition-[padding] duration-300 ${
          isSidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        <TopNavbar
          onMenuClick={() => setIsSidebarOpen(true)}
          onAddExpense={openAddExpense}
          onEditExpense={openEditExpense}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-7">
          <Motion.div
            key={location.pathname}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            <Outlet
              context={{
                openAddExpense,
                editExpense: openEditExpense,
              }}
            />
          </Motion.div>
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
            "!rounded-xl !border !border-[#E2E8F0] !bg-white !text-[#0F172A] !shadow-bento dark:!border-white/[0.08] dark:!bg-[#151D2B] dark:!text-[#F9FAFB]",
        }}
      />
    </div>
  );
};

export default MainLayout;
