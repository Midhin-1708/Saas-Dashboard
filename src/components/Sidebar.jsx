import { useState } from "react";
import {
  FaHome,
  FaChartLine,
  FaProjectDiagram,
  FaUsers,
  FaTasks,
  FaComments,
  FaCog,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

const navigationItems = [
  {
    label: "Dashboard",
    icon: FaHome,
    sectionId: "dashboard",
  },
  {
    label: "Analytics",
    icon: FaChartLine,
    sectionId: "analytics",
  },
  {
    label: "Projects",
    icon: FaProjectDiagram,
    sectionId: "projects",
  },
  {
    label: "Team",
    icon: FaUsers,
    sectionId: "team",
  },
  {
    label: "Tasks",
    icon: FaTasks,
    sectionId: "tasks",
  },
  {
    label: "Messages",
    icon: FaComments,
    sectionId: "messages",
  },
  {
    label: "Settings",
    icon: FaCog,
    sectionId: "settings",
  },
];

function Sidebar({  isSidebarOpen,
  setIsSidebarOpen,
  onLogout, }) {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const handleNavigation = (item) => {
    setActiveMenu(item.label);

    const section = document.getElementById(item.sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setIsSidebarOpen(false);
  };

  return (
    <>
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col overflow-hidden border-r border-slate-200 bg-white shadow-xl transition-transform duration-300 lg:translate-x-0 lg:shadow-none ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173B67] text-white shadow-md">
              <FaChartLine className="text-lg" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold tracking-tight text-slate-900">
                SaaSify
              </h1>

              <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Business Dashboard
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close sidebar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-5">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          <div className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.label;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavigation(item)}
                  className={`group flex w-full min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-[#173B67] text-white shadow-[0_6px_16px_rgba(23,59,103,0.16)]"
                      : "text-slate-500 hover:bg-blue-50 hover:text-[#173B67]"
                  }`}
                >
                  <Icon
                    className={`shrink-0 text-base transition-transform duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 group-hover:scale-110 group-hover:text-[#173B67]"
                    }`}
                  />

                  <span className="min-w-0 flex-1 truncate">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="shrink-0 border-t border-slate-100 p-3">
          <button
  type="button"
  onClick={onLogout}
  className="group flex w-full min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-500 transition-all duration-200 hover:bg-rose-50 hover:text-rose-600"
>
            <FaSignOutAlt className="shrink-0 text-base text-slate-400 transition-colors group-hover:text-rose-500" />

            <span className="truncate">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;