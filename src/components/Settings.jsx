import React, { useState } from "react";

const Setting = () => {
  // States for forms
  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });
  const [logoutPassword, setLogoutPassword] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // ✅ Handle Password Change
  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!passwords.current || !passwords.newPass || !passwords.confirm) {
      alert("Please fill all fields!");
      return;
    }

    if (passwords.newPass !== passwords.confirm) {
      alert("New password and confirm password do not match!");
      return;
    }

    alert("✅ Password changed successfully!");
    setPasswords({ current: "", newPass: "", confirm: "" });
  };

  // ✅ Handle Log Out Other Sessions
  const handleLogoutSessions = (e) => {
    e.preventDefault();

    if (!logoutPassword) {
      alert("Please enter your password!");
      return;
    }

    alert("✅ You’ve been logged out from other devices!");
    setLogoutPassword("");
  };

  // ✅ Handle Delete Account
  const handleDeleteAccount = (e) => {
    e.preventDefault();

    if (isDeleting) {
      alert("❌ Your account has been permanently deleted.");
      setIsDeleting(false);
    } else {
      const confirmDelete = window.confirm(
        "Are you sure? This action cannot be undone."
      );
      if (confirmDelete) {
        setIsDeleting(true);
        setTimeout(() => {
          alert("❌ Your account has been deleted successfully!");
          setIsDeleting(false);
        }, 1500);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6] flex font-sans">
      {/* ===== Sidebar ===== */}
      <aside className="w-64 bg-white shadow-md border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-100 flex items-center">

        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2 text-black  space-y-6 overflow-y-auto">
          <div>
            <h3 className="text-sm 
            text-gray-500  font-bold mb-3 uppercase font-semibold">
              Your Account
            </h3>
            <ul className="space-y-1  ">
              {[
                { name: "Your Orders", icon: "📦" },
                { name: "Prime Membership", icon: "⭐" },
                { name: "Payment Options", icon: "💳" },
                { name: "Addresses", icon: "📍" },
                { name: "Settings", icon: "⚙️" },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href="#"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-yellow-100 hover:text-yellow-900 transition  focus:outline-none focus:ring-0"
                  >
                    <span>{item.icon}</span>
                    {item.name}
                  </a>

                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 mb-3 uppercase font-semibold">
              Your Teams
            </h3>
            <ul className="space-y-1">
              {["Planetaria", "Protocol", "Tailwind Labs"].map((team) => (
                <li key={team}>
                  <a
                    href="#"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-yellow-100 hover:text-yellow-900 transition"
                  >
                    <span className="h-6 w-6 flex items-center justify-center bg-yellow-500 text-white rounded-full text-sm font-semibold">
                      {team[0]}
                    </span>
                    {team}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Profile */}
        <div className="border-t border-gray-200 p-4 flex items-center space-x-3">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="Profile"
            className="h-10 w-10 rounded-full"
          />
          <div>
            <p className="text-gray-900 text-sm font-medium">Tom Cook</p>
            <p className="text-gray-500 text-xs">Your profile</p>
          </div>
        </div>
      </aside>

      {/* ===== Main Content ===== */}
      <main className="flex-1 p-10 space-y-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Your Account Settings
        </h1>

        {/* Change Password */}
        <section className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-2 text-gray-900">
            Change Password
          </h2>
          <p className="text-gray-600 mb-6">
            Update your password to keep your account secure.
          </p>

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label
                htmlFor="current-password"
                className="block text-sm font-medium text-gray-700"
              >
                Current Password
              </label>
              <input
                id="current-password"
                type="password"
                value={passwords.current}
                onChange={(e) =>
                  setPasswords({ ...passwords, current: e.target.value })
                }
                className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-yellow-500 focus:border-yellow-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="new-password"
                className="block text-sm font-medium text-gray-700"
              >
                New Password
              </label>
              <input
                id="new-password"
                type="password"
                value={passwords.newPass}
                onChange={(e) =>
                  setPasswords({ ...passwords, newPass: e.target.value })
                }
                className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-yellow-500 focus:border-yellow-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="block text-sm font-medium text-gray-700"
              >
                Confirm Password
              </label>
              <input
                id="confirm-password"
                type="password"
                value={passwords.confirm}
                onChange={(e) =>
                  setPasswords({ ...passwords, confirm: e.target.value })
                }
                className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-yellow-500 focus:border-yellow-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-yellow-400 text-gray-900 font-semibold px-5 py-2 rounded-lg hover:bg-yellow-500 transition"
            >
              Save Changes
            </button>
          </form>
        </section>

        {/* Log Out Other Sessions */}
        <section className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-2 text-gray-900">
            Log Out Other Sessions
          </h2>
          <p className="text-gray-600 mb-6">
            Enter your password to log out of your other devices.
          </p>

          <form onSubmit={handleLogoutSessions} className="space-y-4">
            <div>
              <label
                htmlFor="logout-password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                id="logout-password"
                type="password"
                value={logoutPassword}
                onChange={(e) => setLogoutPassword(e.target.value)}
                className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-yellow-500 focus:border-yellow-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-yellow-400 text-gray-900 font-semibold px-5 py-2 rounded-lg hover:bg-yellow-500 transition"
            >
              Log Out Other Sessions
            </button>
          </form>
        </section>

        {/* Delete Account */}
        <section className="bg-white border border-red-200 rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-2 text-red-600">
            Delete Account
          </h2>
          <p className="text-gray-600 mb-6">
            Once you delete your account, all data will be permanently removed.
            <strong> This action cannot be undone.</strong>
          </p>

          <form onSubmit={handleDeleteAccount}>
            <button
              type="submit"
              className="bg-red-500 text-white font-semibold px-5 py-2 rounded-lg hover:bg-red-600 transition"
            >
              {isDeleting ? "Deleting..." : "Yes, Delete My Account"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};

export default Setting;
