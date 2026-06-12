import MainLayout from "../../layouts/MainLayout";

import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import {
  getCurrentUser,
  updateProfile,
} from "../../api/userApi";

const Profile = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  // FETCH USER
  useEffect(() => {

    fetchUser();

  }, []);

  const fetchUser = async () => {

    try {

      setLoading(true);

      const data = await getCurrentUser();

      setFormData({
        fullName: data.fullName || "",
        email: data.email || "",
        password: "",
      });

    } catch (error) {

      toast.error("Failed to fetch profile");

    } finally {

      setLoading(false);
    }
  };

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATE PROFILE
  const handleUpdate = async () => {

    try {

      setLoading(true);

      await updateProfile(formData);

      toast.success("Profile updated successfully");

      // // OPTIONAL:
      // // FORCE RELOGIN AFTER EMAIL/PASSWORD CHANGE

      // localStorage.removeItem("token");

      // navigate("/");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to update profile"
      );

    } finally {

      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/");
  };

  return (

    <MainLayout>

      <div className="space-y-6">

        {/* PAGE HEADER */}
        <div>

          <h1 className="text-2xl font-semibold text-(--color-text)">
            Profile Settings
          </h1>

          <p className="text-sm text-(--color-text-light) mt-1">
            Manage your personal account settings
          </p>

        </div>

        {/* PROFILE CARD */}
        <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 shadow-sm">

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">

            {/* AVATAR */}
            <div className="w-20 h-20 rounded-full bg-(--color-primary) text-white flex items-center justify-center text-2xl font-semibold">

              {formData.fullName?.charAt(0)}

            </div>

            {/* USER INFO */}
            <div>

              <h2 className="text-xl font-semibold text-(--color-text)">
                {formData.fullName}
              </h2>

              <p className="text-(--color-text-light)">
                {formData.email}
              </p>

            </div>

          </div>

        </div>

        {/* ACCOUNT SETTINGS */}
        <div className="bg-(--color-surface) border border-(--color-border) rounded-2xl p-6 shadow-sm space-y-5">

          <div>

            <h2 className="text-lg font-semibold text-(--color-text)">
              Account Settings
            </h2>

            <p className="text-sm text-(--color-text-light) mt-1">
              Update your account information
            </p>

          </div>

          {/* INPUTS */}
          <div className="space-y-4">

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-bg) text-(--color-text) outline-none focus:ring-2 focus:ring-(--color-primary-light)"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-bg) text-(--color-text) outline-none focus:ring-2 focus:ring-(--color-primary-light)"
            />

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="New Password"
              className="w-full px-4 py-3 rounded-xl border border-(--color-border) bg-(--color-bg) text-(--color-text) outline-none focus:ring-2 focus:ring-(--color-primary-light)"
            />

          </div>

          {/* UPDATE BUTTON */}
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="bg-(--color-primary) hover:bg-(--color-primary-dark) transition px-5 py-3 rounded-xl text-white font-medium disabled:opacity-50"
          >

            {loading ? "Updating..." : "Update Profile"}

          </button>

        </div>

        {/* LOGOUT SECTION */}
        <div className="bg-(--color-surface) border border-red-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>

            <h2 className="font-semibold text-(--color-text)">
              Logout
            </h2>

            <p className="text-sm text-(--color-text-light) mt-1">
              Securely sign out from your account
            </p>

          </div>

          <button
            onClick={handleLogout}
            className="px-5 py-3 rounded-xl border border-red-300 text-red-500 hover:bg-red-50 transition font-medium"
          >
            Logout
          </button>

        </div>

      </div>

    </MainLayout>
  );
};

export default Profile;