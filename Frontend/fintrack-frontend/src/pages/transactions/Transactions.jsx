import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import { getExpenses } from "../../api/expenseApi";
import { getBudgets } from "../../api/budgetApi";

import { useDebounce } from "../../hooks/useDebounce";

import toast from "react-hot-toast";

const Transactions = () => {

  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(false);

  // SEARCH
  const [search, setSearch] = useState("");

  // DEBOUNCE
  const debouncedSearch = useDebounce(search, 500);

  // CATEGORY
  const [category, setCategory] = useState("");

  // MONTH
  const [month, setMonth] = useState("");

  // FETCH
  useEffect(() => {

    fetchTransactions();

  }, [debouncedSearch, category, month]);

  const fetchTransactions = async () => {

    try {

      setLoading(true);

      // EXPENSE FILTERS
      const expenseParams = {};

      if (debouncedSearch) {
        expenseParams.amount = Number(
          debouncedSearch
        );
      }

      if (category) {
        expenseParams.category = category;
      }

      if (month) {
        expenseParams.month = month;
      }

      // API CALLS
      const [expenseRes, budgetRes] =
        await Promise.all([

          getExpenses(expenseParams),

          getBudgets(month || null),
        ]);

      // EXPENSES
      const expenses =
        expenseRes.data?.content || [];

      // BUDGETS
      const budgets = budgetRes || [];

      // FORMAT EXPENSES
      const formattedExpenses =
        expenses.map((item) => ({
          id: `expense-${item.id}`,
          type: "expense",
          title: item.category,
          description:
            item.description,
          amount: item.amount,
          date: item.date,
          icon: "💸",
          color: "text-red-500",
          bg: "bg-red-100",
        }));

      // FORMAT BUDGETS
      const formattedBudgets =
        budgets.map((item) => ({
          id: `budget-${item.id}`,
          type: "budget",
          title: `${item.category} Budget`,
          description:
            "Budget created",
          amount: item.amount,
          date: item.month,
          icon: "🎯",
          color: "text-blue-500",
          bg: "bg-blue-100",
        }));

      // COMBINE
      const combined = [
        ...formattedExpenses,
        ...formattedBudgets,
      ];

      // SORT BY DATE
      combined.sort(
        (a, b) =>
          new Date(b.date) -
          new Date(a.date)
      );

      setTransactions(combined);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to load transactions"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <MainLayout>

      <div className="space-y-6">

        {/* HEADER */}
        <div>

          <h1 className="text-2xl font-semibold text-(--color-text)">
            Transactions
          </h1>

          <p className="text-sm text-(--color-text-light) mt-1">
            Complete financial activity history
          </p>

        </div>

        {/* FILTERS */}
        <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-4 shadow-sm">

          <div className="flex flex-col lg:flex-row gap-4">

            {/* SEARCH */}
            <input
              type="number"
              placeholder="Search amount..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="flex-1 px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-bg) text-(--color-text) outline-none"
            />

            {/* CATEGORY */}
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-bg) text-(--color-text) outline-none"
            >

              <option value="">
                All Categories
              </option>

              <option value="Food">
                Food
              </option>

              <option value="Shopping">
                Shopping
              </option>

              <option value="Entertainment">
                Entertainment
              </option>

              <option value="Bills">
                Bills
              </option>

            </select>

            {/* MONTH */}
            <input
              type="month"
              value={month}
              onChange={(e) =>
                setMonth(e.target.value)
              }
              className="px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-bg) text-(--color-text) outline-none"
            />

          </div>

        </div>

        {/* TRANSACTION LIST */}
        <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl shadow-sm overflow-hidden">

          {loading ? (

            <div className="p-10 text-center text-(--color-text-light)">
              Loading transactions...
            </div>

          ) : transactions.length === 0 ? (

            <div className="p-10 text-center text-(--color-text-light)">
              📭 No transactions found
            </div>

          ) : (

            transactions.map(
              (item, index) => (

                <div
                  key={item.id}
                  className={`flex items-center justify-between px-5 py-4 hover:bg-(--color-primary-light)/10 transition ${
                    index !==
                    transactions.length - 1
                      ? "border-b border-(--color-border)"
                      : ""
                  }`}
                >

                  {/* LEFT */}
                  <div className="flex items-center gap-4">

                    {/* ICON */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm ${item.bg} ${item.color}`}
                    >
                      {item.icon}
                    </div>

                    {/* DETAILS */}
                    <div>

                      <h3 className="font-medium text-sm text-(--color-text)">
                        {item.title}
                      </h3>

                      <p className="text-xs text-(--color-text-light) mt-1">
                        {item.description}
                      </p>

                      <p className="text-xs text-(--color-text-muted) mt-1">
                        {item.date}
                      </p>

                    </div>

                  </div>

                  {/* RIGHT */}
                  <div className="text-right">

                    <p
                      className={`font-semibold text-base ${item.color}`}
                    >
                      ₹{item.amount}
                    </p>

                    <p className="text-xs text-(--color-text-light) mt-1 capitalize">
                      {item.type}
                    </p>

                  </div>

                </div>
              )
            )
          )}

        </div>

      </div>

    </MainLayout>
  );
};

export default Transactions;