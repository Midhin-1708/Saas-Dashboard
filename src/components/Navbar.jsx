import { useEffect, useRef, useState } from "react";
import {
  FaBars,
  FaBell,
  FaChevronDown,
  FaSearch,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Navbar({ setIsSidebarOpen }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 min-w-0 items-center justify-between gap-3 px-3 sm:h-20 sm:px-5 md:px-6 lg:px-7 xl:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setIsSidebarOpen(true)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-[#173B67] lg:hidden"
          >
            <FaBars />
          </button>

          <div className="relative hidden w-full max-w-md sm:block">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" />

            <input
              type="text"
              placeholder="Search..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="min-w-0 sm:hidden">
            <h1 className="truncate text-base font-bold text-slate-900">
              SaaSify
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-blue-50 hover:text-[#173B67]"
          >
            <FaBell />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>

          <div className="hidden h-8 w-px bg-slate-200 sm:block" />

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setIsProfileOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#173B67] text-xs font-bold text-white shadow-sm sm:h-10 sm:w-10">
                MM
              </div>

              <div className="hidden min-w-0 text-left md:block">
                <p className="truncate text-sm font-bold text-slate-800">
                  Midhin M
                </p>

                <p className="truncate text-[11px] font-medium text-slate-400">
                  Full Stack Developer
                </p>
              </div>

              <FaChevronDown
                className={`hidden text-[10px] text-slate-400 transition-transform duration-200 sm:block ${
                  isProfileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 top-full mt-3 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_15px_40px_rgba(15,23,42,0.12)]">
                <div className="bg-[#173B67] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-bold text-[#173B67]">
                      MM
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-white">
                        Midhin M
                      </h3>

                      <p className="mt-0.5 truncate text-xs text-blue-100">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-2">
                  <div className="px-3 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Account Details
                    </p>

                    <div className="mt-3 space-y-3">
                      <div>
                        <p className="text-[11px] font-medium text-slate-400">
                          Name
                        </p>

                        <p className="mt-0.5 text-sm font-semibold text-slate-700">
                          Midhin M
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-slate-400">
                          Role
                        </p>

                        <p className="mt-0.5 text-sm font-semibold text-slate-700">
                          Full Stack Developer
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-slate-400">
                          Status
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />

                          <span className="text-sm font-semibold text-emerald-600">
                            Online
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <FaUser className="text-xs" />
                    Profile
                  </button>

                  <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <FaCog className="text-xs" />
                    Settings
                  </button>

                  <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-500 transition hover:bg-rose-50"
                  >
                    <FaSignOutAlt className="text-xs" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;