import { useState } from "react";
import {
  getExpenses,
  createExpense,
  deleteExpenses,
} from "../api/expenseApi";

export const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 Store pagination + filters together
  const [queryParams, setQueryParams] = useState({
    page: 0,
    size: 5,
    sortBy: "date",
  });

  // 🔥 Store pagination info from backend
  const [pageInfo, setPageInfo] = useState({
    page: 0,
    totalPages: 1,
    last: false,
  });

  // 🔥 FETCH EXPENSES (with filters + pagination)
 const fetchExpenses = async (params = {}) => {
  setLoading(true);
  try {
    const res = await getExpenses({
      page: 0,
      size: 5,
      sortBy: "date",
      ...params,
    });

    const data = res.data;

    setExpenses(data.content);

    // 🔥 STORE PAGINATION INFO
    setPageInfo({
      page: data.number,
      totalPages: data.totalPages,
      last: data.last,
    });

  } catch (err) {
    setError("Failed to load expenses");
  } finally {
    setLoading(false);
  }
};

  // 🔥 ADD EXPENSE
  const addExpense = async (payload) => {
    try {
      await createExpense(payload);

      // ✅ re-fetch to keep filters + pagination correct
      fetchExpenses();
    } catch (err) {
      setError("Failed to add expense");
    }
  };

  // 🔥 DELETE EXPENSE
  const deleteExpense = async (id) => {
    try {
      await deleteExpenses(id);

      // ✅ re-fetch instead of manual update
      fetchExpenses();
    } catch (err) {
      setError("Failed to delete expense");
    }
  };

  return {
    expenses,
    loading,
    error,
    fetchExpenses,
    addExpense,
    deleteExpense,
    pageInfo, // 🔥 expose pagination
  };
};