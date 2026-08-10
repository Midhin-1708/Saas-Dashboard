import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  const handleLogout = () => {
    setIsLoggedOut(true);
  };

  if (isLoggedOut) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB] p-5">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-[0_10px_40px_rgba(15,23,42,0.08)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#173B67] text-xl font-bold text-white">
            MM
          </div>

          <h2 className="mt-5 text-2xl font-bold text-slate-900">
            You have been logged out
          </h2>

          <p className="mt-2 text-sm font-medium text-slate-500">
            Your dashboard session has ended successfully.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen min-w-0 overflow-x-hidden bg-[#F4F7FB]">
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        onLogout={handleLogout}
      />

      <div className="min-w-0 lg:ml-[260px]">
        <Navbar setIsSidebarOpen={setIsSidebarOpen} />

        <main className="min-w-0 p-3 sm:p-5 md:p-6 lg:p-7 xl:p-8">
          <div className="mx-auto w-full max-w-[1800px]">
            <Dashboard />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;