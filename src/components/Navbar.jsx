import {
  FaBars,
  FaBell,
  FaSearch,
  FaChevronDown,
} from "react-icons/fa";

function Navbar({ setIsSidebarOpen }) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="flex min-h-20 w-full min-w-0 items-center gap-3 px-3 sm:px-5 md:px-6 lg:px-7 xl:px-8">
        <button
          type="button"
          aria-label="Open sidebar"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-[#173B67] lg:hidden"
          onClick={() => setIsSidebarOpen(true)}
        >
          <FaBars />
        </button>

        <div className="min-w-0 flex-1">
          <div className="relative w-full max-w-xl">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400" />

            <input
              type="search"
              placeholder="Search anything..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm font-medium text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
            />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-[#173B67]"
          >
            <FaBell className="text-sm" />

            <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>

          <div className="hidden h-8 w-px bg-slate-200 sm:block" />

          <button
            type="button"
            className="flex min-w-0 items-center gap-2 rounded-xl p-1.5 transition-all duration-200 hover:bg-slate-50 sm:gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#173B67] text-sm font-bold text-white shadow-sm">
              MK
            </div>

            <div className="hidden min-w-0 text-left md:block">
              <p className="truncate text-sm font-bold text-slate-800">
                Midhin M
              </p>

              <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                Administrator
              </p>
            </div>

            <FaChevronDown className="hidden shrink-0 text-[9px] text-slate-400 md:block" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;