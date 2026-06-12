import API from "./axios";

// GET CURRENT USER
export const getCurrentUser = async () => {

  const response = await API.get("/users/me");

  return response.data;
};

// UPDATE PROFILE
export const updateProfile = async (data) => {

  const response = await API.put(
    "/users/update",
    data
  );

  return response.data;
};