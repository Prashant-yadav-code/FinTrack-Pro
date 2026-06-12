import MainLayout from "../../layouts/MainLayout";

import { useMemo, useState } from "react";

import { useAnalytics } from "../../hooks/useAnalytics";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = [
  "#C084FC",
  "#F59E0B",
  "#F97316",
  "#FACC15",
  "#A16207",
];

const Analytics = () => {

  // MONTH FILTER
  const [month, setMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  // BACKEND DATA
  const {
    summary,
    categories,
    loading,
  } = useAnalytics(month);

  // PIE CHART DATA
  const pieData = useMemo(() => {

    return categories.map((item) => ({
      name: item.category,
      value: item.total,
    }));

  }, [categories]);

  // BAR CHART DATA
  const barData = useMemo(() => {

    return categories.map((item) => ({
      category: item.category,
      amount: item.total,
    }));

  }, [categories]);

  // TOP CATEGORY
  const topCategory = useMemo(() => {

    if (!categories.length) {
      return null;
    }

    return categories.reduce(
      (max, item) =>
        item.total > max.total
          ? item
          : max
    );

  }, [categories]);

  // TOTAL CATEGORIES
  const totalCategories =
    categories.length;

  return (

    <MainLayout>

      <div className="space-y-6">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>

            <h1 className="text-2xl font-semibold text-(--color-text)">
              Analytics
            </h1>

            <p className="text-sm text-(--color-text-light) mt-1">
              Financial insights and spending patterns
            </p>

          </div>

          {/* MONTH FILTER */}
          <input
            type="month"
            value={month}
            onChange={(e) =>
              setMonth(e.target.value)
            }
            className="bg-(--color-surface) border border-(--color-border) px-4 py-3 rounded-xl outline-none"
          />

        </div>

        {/* ================= SUMMARY CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

          {/* TOTAL EXPENSE */}
          <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-5 shadow-sm">

            <p className="text-sm text-(--color-text-light)">
              Total Expense
            </p>

            <h2 className="text-3xl font-bold text-red-500 mt-2">
              ₹{summary?.totalExpense || 0}
            </h2>

          </div>

          {/* TOP CATEGORY */}
          <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-5 shadow-sm">

            <p className="text-sm text-(--color-text-light)">
              Top Spending Category
            </p>

            <h2 className="text-2xl font-bold text-(--color-text) mt-2">

              {topCategory?.category || "N/A"}

            </h2>

          </div>

          {/* CATEGORY COUNT */}
          <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-5 shadow-sm">

            <p className="text-sm text-(--color-text-light)">
              Categories Used
            </p>

            <h2 className="text-3xl font-bold text-(--color-primary) mt-2">

              {totalCategories}

            </h2>

          </div>

        </div>

        {/* ================= CHARTS ================= */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {/* PIE CHART */}
          <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 shadow-sm">

            <div className="mb-5">

              <h2 className="font-semibold text-(--color-text)">
                Expense Distribution
              </h2>

              <p className="text-sm text-(--color-text-light) mt-1">
                Spending breakdown by category
              </p>

            </div>

            {loading ? (

              <div className="h-72 flex items-center justify-center text-(--color-text-light)">
                Loading analytics...
              </div>

            ) : pieData.length === 0 ? (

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
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={100}
                      label
                    >

                      {pieData.map(
                        (_, index) => (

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

                    <Legend />

                  </PieChart>

                </ResponsiveContainer>

              </div>
            )}

          </div>

          {/* BAR CHART */}
          <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 shadow-sm">

            <div className="mb-5">

              <h2 className="font-semibold text-(--color-text)">
                Category Comparison
              </h2>

              <p className="text-sm text-(--color-text-light) mt-1">
                Compare spending across categories
              </p>

            </div>

            {loading ? (

              <div className="h-72 flex items-center justify-center text-(--color-text-light)">
                Loading analytics...
              </div>

            ) : barData.length === 0 ? (

              <div className="h-72 flex items-center justify-center text-(--color-text-light)">
                📭 No chart data
              </div>

            ) : (

              <div className="h-72">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <BarChart data={barData}>

                    <CartesianGrid
                      strokeDasharray="3 3"
                    />

                    <XAxis
                      dataKey="category"
                    />

                    <YAxis />

                    <Tooltip />

                    <Bar
                      dataKey="amount"
                      radius={[8, 8, 0, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </div>
            )}

          </div>

        </div>

        {/* ================= CATEGORY LIST ================= */}
        <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 shadow-sm">

          <div className="mb-5">

            <h2 className="font-semibold text-(--color-text)">
              Category Insights
            </h2>

            <p className="text-sm text-(--color-text-light) mt-1">
              Detailed category spending analysis
            </p>

          </div>

          {loading ? (

            <p className="text-(--color-text-light)">
              Loading...
            </p>

          ) : categories.length === 0 ? (

            <p className="text-(--color-text-light)">
              📭 No category data found
            </p>

          ) : (

            <div className="space-y-4">

              {categories.map(
                (item, index) => (

                  <div
                    key={index}
                    className="border border-(--color-border) rounded-xl p-4"
                  >

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-3">

                        <div
                          className="w-4 h-4 rounded-full"
                          style={{
                            backgroundColor:
                              COLORS[
                                index %
                                  COLORS.length
                              ],
                          }}
                        />

                        <div>

                          <h3 className="font-medium text-(--color-text)">
                            {item.category}
                          </h3>

                          <p className="text-sm text-(--color-text-light)">
                            Spending category
                          </p>

                        </div>

                      </div>

                      <div className="text-right">

                        <p className="font-semibold text-(--color-text)">
                          ₹{item.total}
                        </p>

                      </div>

                    </div>

                  </div>
                )
              )}

            </div>
          )}

        </div>

      </div>

    </MainLayout>
  );
};

export default Analytics;