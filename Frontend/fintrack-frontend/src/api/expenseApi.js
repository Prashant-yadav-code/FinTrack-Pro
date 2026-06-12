import API from "./axios";

// GET (with params support for your backend)
export const getExpenses = (params) =>
  API.get("/expenses", { params });


export const getTransaction = async (params = {}) => {

  const response = await API.get(
    "/expenses",
    {
      params,
    }
  );

  return response.data;
};

// ADD
export const createExpense = (data) =>
  API.post("/expenses", data);

// DELETE
export const deleteExpenses = (id) =>
  API.delete(`/expenses/${id}`);