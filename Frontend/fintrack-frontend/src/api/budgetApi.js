import API from "./axios";

export const createBudget = async (data) => {
  const res = await API.post("/budgets", data);
  return res.data;
};

// If your backend supports month filter → use this
export const getBudgets = async (month) => {
  const url = month ? `/budgets?month=${month}` : "/budgets";
  const res = await API.get(url);
  return res.data;
};