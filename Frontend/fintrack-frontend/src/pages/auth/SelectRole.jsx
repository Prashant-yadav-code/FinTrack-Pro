import { useNavigate } from "react-router-dom";

const SelectRole = () => {

  const navigate = useNavigate();

  const roles = JSON.parse(
    localStorage.getItem("roles")
  ) || [];

  return (

    <div className="min-h-screen bg-(--color-bg) flex items-center justify-center p-6">

      <div className="bg-(--color-surface) border border-(--color-border) rounded-3xl p-8 w-full max-w-md shadow-sm">

        <h1 className="text-2xl font-semibold text-center text-(--color-text)">
          Choose Role
        </h1>

        <p className="text-sm text-center text-(--color-text-light) mt-2">
          Continue using FinTrack Pro as
        </p>

        <div className="mt-8 space-y-4">

          {/* ADMIN */}
          {roles.includes("ADMIN") && (

            <button
              onClick={() =>
                navigate("/admin/users")
              }
              className="w-full py-4 rounded-2xl bg-blue-500 text-white font-medium hover:opacity-90 transition"
            >
              Continue as Admin
            </button>
          )}

          {/* CUSTOMER */}
          {roles.includes("CUSTOMER") && (

            <button
              onClick={() =>
                navigate("/dashboard")
              }
              className="w-full py-4 rounded-2xl bg-(--color-primary) text-white font-medium hover:opacity-90 transition"
            >
              Continue as User
            </button>
          )}

        </div>

      </div>

    </div>
  );
};

export default SelectRole;