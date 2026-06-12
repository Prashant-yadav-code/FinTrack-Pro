import MainLayout from "../../layouts/MainLayout";
import { useEffect, useState } from "react";
import AddExpenseModal from "../../components/AddExpenseModal";
import Loader from "../../components/Loader";

import toast from "react-hot-toast";

import { useExpenses } from "../../hooks/useExpenses";
import { useDebounce } from "../../hooks/useDebounce";

const Expenses = () => {

  const [showModal, setShowModal] = useState(false);

  // 🔥 FILTER STATES
  const [search, setSearch] = useState(""); 
  const debouncedSearch = useDebounce(search, 500);

  const [category, setCategory] = useState("");
  const [month, setMonth] = useState("");

  const {
    expenses,
    loading,
    error,
    fetchExpenses,
    addExpense,
    deleteExpense,
    pageInfo,
  } = useExpenses();

  // 🔥 REUSABLE FILTER OBJECT
  const buildFilters = (page = 0) => ({
    page,
    amount: debouncedSearch
      ? Number(debouncedSearch)
      : null,
    category: category || null,
    month: month || null,
  });

  // 🔥 FETCH WHEN FILTERS CHANGE
  useEffect(() => {
    fetchExpenses(buildFilters());
  }, [debouncedSearch, category, month]);

  // 🔥 PAGINATION
  const handleNext = () => {

    if (!pageInfo.last) {
      fetchExpenses(
        buildFilters(pageInfo.page + 1)
      );
    }

  };

  const handlePrev = () => {

    if (pageInfo.page > 0) {
      fetchExpenses(
        buildFilters(pageInfo.page - 1)
      );
    }

  };

  // 🔥 DELETE HANDLER
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Delete this expense?"
    );

    if (!confirmDelete) return;

    try {

      await deleteExpense(id);

      toast.success("Expense deleted");

    } catch (err) {

      toast.error("Failed to delete expense");

    }

  };

  // 🔥 CLEAR FILTERS
  const clearFilters = () => {

    setSearch("");
    setCategory("");
    setMonth("");

  };

  return (
    <MainLayout>

      <div className="space-y-6">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>

            <h1 className="text-2xl font-semibold text-(--color-text)">
              Expenses
            </h1>

            <p className="text-sm text-(--color-text-light) mt-1">
              Manage and track all your expenses
            </p>

          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-(--color-primary) hover:bg-(--color-primary-dark) transition px-4 py-2 rounded-xl text-white font-medium"
          >
            + Add Expense
          </button>

        </div>

        {/* FILTER SECTION */}
        <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-4 shadow-sm">

          <div className="flex flex-col lg:flex-row gap-4">

            {/* SEARCH */}
            <input
              type="number"
              placeholder="Search amount..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-bg) text-(--color-text) outline-none"
            />

            {/* CATEGORY */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-bg) text-(--color-text) outline-none"
            >

              <option value="">All Categories</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Entertainment">Entertainment</option>

            </select>

            {/* MONTH */}
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-bg) text-(--color-text) outline-none"
            />

            {/* CLEAR */}
            <button
              onClick={clearFilters}
              className="px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-surface) hover:bg-(--color-primary-light)/10 transition"
            >
              Clear
            </button>

          </div>

        </div>

        {/* ERROR */}
        {error && (
          <p className="text-red-500 text-sm">
            {error}
          </p>
        )}

        {/* EXPENSE LIST */}
        <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl shadow-sm overflow-hidden">

          {loading ? (

            <Loader />

          ) : expenses.length === 0 ? (

            // 🔥 EMPTY STATE
            <div className="py-16 text-center">

              <h2 className="text-lg font-semibold text-(--color-text-light)">

                {search || category || month
                  ? "No matching expenses"
                  : "No expenses found"}

              </h2>

              <p className="text-sm text-(--color-text-muted) mt-2">
                Try adjusting filters or add a new expense.
              </p>

            </div>

          ) : (

            expenses.map((item, index) => (

              <div
                key={item.id}
                className={`flex justify-between items-center px-5 py-4 hover:bg-(--color-primary-light)/10 transition ${
                  index !== expenses.length - 1
                    ? "border-b border-(--color-border)"
                    : ""
                }`}
              >

                {/* LEFT SIDE */}
                <div>

                  <p className="font-medium text-(--color-text)">
                    {item.category}
                  </p>

                  <p className="text-sm text-(--color-text-light) mt-1">
                    Date: {item.date}
                  </p>

                  <p className="text-sm text-(--color-text-muted) mt-1">
                    {item.description}
                  </p>

                </div>

                {/* RIGHT SIDE */}
                <div className="flex items-center gap-4">

                  <span className="font-semibold text-red-500">
                    -₹{item.amount}
                  </span>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-400 hover:text-red-600 transition"
                  >
                    ❌
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center pt-2">

          <button
            onClick={handlePrev}
            disabled={pageInfo.page === 0}
            className="px-4 py-2 rounded-xl border border-(--color-border) bg-(--color-surface) disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-sm text-(--color-text-light)">

            Page {pageInfo.page + 1} of {pageInfo.totalPages}

          </span>

          <button
            onClick={handleNext}
            disabled={pageInfo.last}
            className="px-4 py-2 rounded-xl border border-(--color-border) bg-(--color-surface) disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>

      {/* MODAL */}
      {showModal && (
        <AddExpenseModal
          onClose={() => setShowModal(false)}
          onSave={addExpense}
        />
      )}

    </MainLayout>
  );
};

export default Expenses;