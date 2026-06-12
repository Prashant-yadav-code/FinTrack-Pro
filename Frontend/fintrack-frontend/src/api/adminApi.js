import API from "./axios";

// GET ALL USERS
export const getAllUsers = async () => {

  const response = await API.get("/admin");

  return response.data;
};

// DELETE USER
export const deleteUser = async (id) => {

  const response = await API.delete(
    `/admin/${id}`
  );

  return response.data;
};

// MAKE ADMIN
export const makeAdmin = async (id) => {

  const response = await API.put(
    `/admin/${id}/make-admin`
  );

  return response.data;
};