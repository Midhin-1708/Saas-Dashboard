import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50">
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <div className="min-w-0 lg:ml-[260px]">
        <Navbar setIsSidebarOpen={setIsSidebarOpen} />

        <main className="min-w-0 overflow-x-hidden px-3 py-5 sm:px-5 sm:py-6 md:px-6 lg:px-7 lg:py-7 xl:px-8">
          <div className="mx-auto w-full max-w-[1800px] min-w-0">
            <Dashboard />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;