import { useState } from "react";
import {
  FaUser,
  FaBell,
  FaLock,
  FaPalette,
  FaSave,
} from "react-icons/fa";

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <section className="min-w-0 space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Settings
        </h2>

        <p className="mt-1 text-sm font-medium text-slate-500">
          Manage your profile, preferences, and account settings.
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[240px_minmax(0,1fr)]">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_5px_24px_rgba(15,23,42,0.05)]">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl bg-[#173B67] px-4 py-3 text-sm font-semibold text-white"
          >
            <FaUser />
            Profile
          </button>

          <button
            type="button"
            className="mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-blue-50 hover:text-[#173B67]"
          >
            <FaBell />
            Notifications
          </button>

          <button
            type="button"
            className="mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-blue-50 hover:text-[#173B67]"
          >
            <FaLock />
            Security
          </button>

          <button
            type="button"
            className="mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-blue-50 hover:text-[#173B67]"
          >
            <FaPalette />
            Appearance
          </button>
        </div>

        <div className="min-w-0 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_5px_24px_rgba(15,23,42,0.05)] sm:p-6">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-slate-900">
                Profile Information
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Update your personal information.
              </p>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#173B67] text-xl font-bold text-white shadow-md">
                MM
              </div>

              <div className="min-w-0">
                <h4 className="text-base font-bold text-slate-800">
                  Midhin M
                </h4>

                <p className="text-sm text-slate-400">
                  Frontend Developer
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Full Name
                </label>

                <input
                  type="text"
                  defaultValue="Midhin M"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Email Address
                </label>

                <input
                  type="email"
                  defaultValue="midhin@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Role
                </label>

                <input
                  type="text"
                  defaultValue="Frontend Developer"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Phone Number
                </label>

                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                className="flex items-center gap-2 rounded-xl bg-[#173B67] px-5 py-3 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#2563EB]"
              >
                <FaSave />
                Save Changes
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_5px_24px_rgba(15,23,42,0.05)] sm:p-6">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-slate-900">
                Preferences
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Control how you receive updates.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 p-4">
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-800">
                    Push Notifications
                  </h4>

                  <p className="mt-1 text-xs text-slate-400">
                    Receive notifications about important activity.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setNotifications(!notifications)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    notifications ? "bg-[#173B67]" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 p-4">
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-800">
                    Email Updates
                  </h4>

                  <p className="mt-1 text-xs text-slate-400">
                    Receive weekly reports and account updates.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setEmailUpdates(!emailUpdates)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    emailUpdates ? "bg-[#173B67]" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      emailUpdates ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 p-4">
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-800">
                    Two-Factor Authentication
                  </h4>

                  <p className="mt-1 text-xs text-slate-400">
                    Add an extra layer of security to your account.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setTwoFactor(!twoFactor)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    twoFactor ? "bg-[#173B67]" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      twoFactor ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Settings;