import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../layouts/MainLayout";
import DashboardCard from "../../components/DashboardCard";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { getExpenses } from "../../api/expenseApi";
import { getBudgets } from "../../api/budgetApi";

import toast from "react-hot-toast";

const COLORS = [
  "#C084FC",
  "#F59E0B",
  "#F97316",
  "#FACC15",
  "#A16207",
];

const Dashboard = () => {

  const [expenses, setExpenses] = useState([]);

  const [budgets, setBudgets] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    fetchDashboardData();

  }, []);

  const fetchDashboardData = async () => {

    try {

      setLoading(true);

      const [
        expensesResponse,
        budgetsData,
      ] = await Promise.all([

        getExpenses(),

        getBudgets(),
      ]);

      // EXPENSES
      setExpenses(
        expensesResponse.data?.content || []
      );

      // BUDGETS
      setBudgets(
        budgetsData || []
      );

    } catch (error) {

      console.log(error);

      toast.error("Failed to load dashboard");

    } finally {

      setLoading(false);
    }
  };

  // TOTAL EXPENSE
  const totalExpense = useMemo(() => {

    return expenses.reduce(
      (sum, expense) =>
        sum + expense.amount,
      0
    );

  }, [expenses]);

  // TOTAL BUDGET
  const totalBudget = useMemo(() => {

    return budgets.reduce(
      (sum, budget) =>
        sum + budget.amount,
      0
    );

  }, [budgets]);

  // REMAINING BUDGET
  const remainingBudget =
    totalBudget - totalExpense;

  // RECENT EXPENSES
  const recentExpenses =
    expenses.slice(0, 5);

  // CATEGORY BREAKDOWN
  const categoryData = useMemo(() => {

    const grouped = {};

    expenses.forEach((expense) => {

      if (!grouped[expense.category]) {

        grouped[expense.category] = 0;
      }

      grouped[expense.category] +=
        expense.amount;

    });

    return Object.keys(grouped).map(
      (key) => ({
        name: key,
        value: grouped[key],
      })
    );

  }, [expenses]);

  return (

    <MainLayout>

      <div className="space-y-6">

        {/* ================= HEADER ================= */}
        <div>

          <h1 className="text-2xl font-semibold text-(--color-text)">
            Dashboard
          </h1>

          <p className="text-sm text-(--color-text-light) mt-1">
            Complete financial overview
          </p>

        </div>

        {/* ================= LOADING ================= */}
        {loading ? (

          <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-10 text-center text-(--color-text-light)">
            Loading dashboard...
          </div>

        ) : (

          <>

            {/* ================= STATS ================= */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

              {/* TOTAL EXPENSE */}
              <DashboardCard
                title="Total Expenses"
                amount={`₹${totalExpense}`}
                type="expense"
              />

              {/* TOTAL BUDGET */}
              <DashboardCard
                title="Total Budget"
                amount={`₹${totalBudget}`}
                type="balance"
              />

              {/* REMAINING */}
              <DashboardCard
                title="Remaining Budget"
                amount={`₹${remainingBudget}`}
                type="income"
              />

              {/* TRANSACTIONS */}
              <DashboardCard
                title="Transactions"
                amount={expenses.length}
                type="savings"
              />

            </div>

            {/* ================= CHART + BUDGETS ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* PIE CHART */}
              <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 shadow-sm">

                <div className="mb-5">

                  <h2 className="font-semibold text-(--color-text)">
                    Spending Breakdown
                  </h2>

                  <p className="text-sm text-(--color-text-light) mt-1">
                    Expense categories overview
                  </p>

                </div>

                {categoryData.length === 0 ? (

                  <div className="h-72 flex items-center justify-center text-(--color-text-light)">
                    📭 No analytics data
                  </div>

                ) : (

                  <div className="h-72">

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <PieChart>

                        <Pie
                          data={categoryData}
                          dataKey="value"
                          nameKey="name"
                          outerRadius={90}
                          label
                        >

                          {categoryData.map(
                            (entry, index) => (

                              <Cell
                                key={index}
                                fill={
                                  COLORS[
                                  index %
                                  COLORS.length
                                  ]
                                }
                              />
                            )
                          )}

                        </Pie>

                        <Tooltip />

                      </PieChart>

                    </ResponsiveContainer>

                  </div>
                )}

              </div>

              {/* BUDGET OVERVIEW */}
              <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 shadow-sm">

                <div className="mb-5">

                  <h2 className="font-semibold text-(--color-text)">
                    Budget Overview
                  </h2>

                  <p className="text-sm text-(--color-text-light) mt-1">
                    Your active budgets
                  </p>

                </div>

                {budgets.length === 0 ? (

                  <div className="py-10 text-center text-(--color-text-light)">
                    📭 No budgets available
                  </div>

                ) : (

                  <div className="space-y-5">

                    {budgets.map((budget) => {

                      const spent = expenses
                        .filter(
                          (expense) =>
                            expense.category ===
                            budget.category
                        )
                        .reduce(
                          (sum, item) =>
                            sum + item.amount,
                          0
                        );

                      const percentage =
                        (spent /
                          budget.amount) *
                        100;

                      return (

                        <div
                          key={budget.id}
                        >

                          <div className="flex justify-between mb-2">

                            <div>

                              <h3 className="font-medium text-(--color-text)">
                                {budget.category}
                              </h3>

                              <p className="text-xs text-(--color-text-light)">
                                Budget for {budget.month}
                              </p>

                            </div>

                            <p className="font-semibold text-(--color-primary)">
                              ₹{budget.amount}
                            </p>

                          </div>

                          {/* PROGRESS */}
                          <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">

                            <div
                              style={{
                                width: `${Math.min(
                                  percentage,
                                  100
                                )}%`,
                              }}
                              className="h-full bg-(--color-primary)"
                            />

                          </div>

                        </div>
                      );
                    })}

                  </div>
                )}

              </div>

            </div>

            {/* ================= RECENT ACTIVITY ================= */}
            <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 shadow-sm">

              <div className="flex items-center justify-between mb-5">

                <div>

                  <h2 className="font-semibold text-(--color-text)">
                    Recent Activity
                  </h2>

                  <p className="text-sm text-(--color-text-light) mt-1">
                    Latest financial activity
                  </p>

                </div>

                <span className="text-sm text-(--color-text-light)">
                  {expenses.length} records
                </span>

              </div>

              {recentExpenses.length === 0 ? (

                <div className="py-10 text-center text-(--color-text-light)">
                  📭 No recent activity
                </div>

              ) : (

                <div className="space-y-4">

                  {recentExpenses.map((expense) => (

                    <div
                      key={expense.id}
                      className="flex items-center justify-between border border-(--color-border) rounded-xl p-4"
                    >

                      {/* LEFT */}
                      <div className="flex items-center gap-4">

                        <div className="w-10 h-10 rounded-full bg-red-100 text-red-500 flex items-center justify-center">
                          💸
                        </div>

                        <div>

                          <h3 className="font-medium text-(--color-text)">
                            {expense.description}
                          </h3>

                          <p className="text-sm text-(--color-text-light)">
                            {expense.category}
                          </p>

                        </div>

                      </div>

                      {/* RIGHT */}
                      <div className="text-right">

                        <p className="font-semibold text-red-500">
                          ₹{expense.amount}
                        </p>

                        <p className="text-xs text-(--color-text-light)">
                          {expense.date}
                        </p>

                      </div>

                    </div>
                  ))}

                </div>
              )}

            </div>

          </>

        )}

      </div>

    </MainLayout>
  );
};

export default Dashboard;