import {
  FaDollarSign,
  FaUsers,
  FaProjectDiagram,
  FaTasks,
} from "react-icons/fa";

import SummaryCard from "./SummaryCard";
import Analytics from "./Analytics";
import RecentProjects from "./RecentProjects";
import RecentActivities from "./RecentActivities";
import TeamMembers from "./TeamMembers";
import Messages from "./Messages";
import Settings from "./Settings";

const summaryCards = [
  {
    title: "Total Revenue",
    value: "$84,250",
    percentage: "12.5%",
    isIncrease: true,
    icon: FaDollarSign,
  },
  {
    title: "Total Users",
    value: "24,580",
    percentage: "8.2%",
    isIncrease: true,
    icon: FaUsers,
  },
  {
    title: "Active Projects",
    value: "148",
    percentage: "5.4%",
    isIncrease: true,
    icon: FaProjectDiagram,
  },
  {
    title: "Pending Tasks",
    value: "36",
    percentage: "3.1%",
    isIncrease: false,
    icon: FaTasks,
  },
];

function Dashboard() {
  return (
    <section className="min-w-0 space-y-8">
      <section id="dashboard" className="scroll-mt-24">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Dashboard
            </h2>

            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-600 ring-1 ring-blue-100">
              Overview
            </span>
          </div>

          <p className="mt-1 max-w-2xl text-sm font-medium leading-6 text-slate-500">
            Welcome back! Here's what's happening with your business today.
          </p>
        </div>

        <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <SummaryCard
              key={card.title}
              title={card.title}
              value={card.value}
              percentage={card.percentage}
              isIncrease={card.isIncrease}
              icon={card.icon}
            />
          ))}
        </div>
      </section>

      <section id="analytics" className="scroll-mt-24 min-w-0">
        <Analytics />
      </section>

      <section id="projects" className="scroll-mt-24 min-w-0">
        <RecentProjects />
      </section>

      <section id="tasks" className="scroll-mt-24 min-w-0">
        <RecentActivities />
      </section>

      <section id="team" className="scroll-mt-24 min-w-0">
        <TeamMembers />
      </section>

      <section id="messages" className="scroll-mt-24 min-w-0">
        <Messages />
      </section>

      <section id="settings" className="scroll-mt-24 min-w-0">
        <Settings />
      </section>
    </section>
  );
}

export default Dashboard;