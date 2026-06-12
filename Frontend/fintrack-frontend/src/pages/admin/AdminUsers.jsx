import { useEffect, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import toast from "react-hot-toast";

import {
  getAllUsers,
  deleteUser,
  makeAdmin,
} from "../../api/adminApi";

const AdminUsers = () => {

  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers = async () => {

    try {

      setLoading(true);

      const data = await getAllUsers();
     

      setUsers(data);

    } catch (error) {

      toast.error("Failed to fetch users");

    } finally {

      setLoading(false);
    }
  };

  // DELETE USER
  const handleDelete = async (id) => {

    try {

      await deleteUser(id);

      toast.success("User deleted");

      fetchUsers();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to delete user"
      );
    }
  };

  // MAKE ADMIN
  const handleMakeAdmin = async (id) => {

    try {

      await makeAdmin(id);

      toast.success("User promoted");

      fetchUsers();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to promote user"
      );
    }
  };

  return (

    <MainLayout>

      <div className="space-y-6">

        {/* HEADER */}
        <div>

          <h1 className="text-2xl font-semibold text-(--color-text)">
            Admin Users
          </h1>

          <p className="text-sm text-(--color-text-light)">
            Manage platform users
          </p>

        </div>

        {/* USERS */}
        <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 shadow-sm">

          {loading ? (

            <p className="text-(--color-text-light)">
              Loading users...
            </p>

          ) : users.length === 0 ? (

            <p className="text-(--color-text-light)">
              No users found
            </p>

          ) : (

            <div className="space-y-4">

              {users.map((user) => (

                <div
                  key={user.id}
                  className="border border-(--color-border) rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >

                  {/* USER INFO */}
                  <div>

                    <h2 className="font-semibold text-(--color-text)">
                      {user.name}
                    </h2>

                    <p className="text-sm text-(--color-text-light)">
                      {user.email}
                    </p>

                    {/* ROLE BADGES */}
                    <div className="flex gap-2 mt-2 flex-wrap">

                      {/* ADMIN */}
                      {user.roles?.includes("ADMIN") && (

                        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-xs font-medium">
                          ADMIN
                        </span>
                      )}

                      {/* CUSTOMER */}
                      {user.roles?.includes("CUSTOMER") && (

                        <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-xs font-medium">
                          CUSTOMER
                        </span>
                      )}

                    </div>

                  </div>

                  {/* ACTIONS */}
                  <div className="flex gap-3 flex-wrap">

                    {/* MAKE ADMIN */}
                    {!user.roles?.includes("ADMIN") && (

                      <button
                        onClick={() =>
                          handleMakeAdmin(user.id)
                        }
                        className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm"
                      >
                        Make Admin
                      </button>
                    )}

                    {/* DELETE */}
                    {!user.roles?.includes("ADMIN") && (

                      <button
                        onClick={() =>
                          handleDelete(user.id)
                        }
                        className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm"
                      >
                        Delete
                      </button>
                    )}

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>

    </MainLayout>
  );
};

export default AdminUsers;