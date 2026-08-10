import {
  FaUserPlus,
  FaCheckCircle,
  FaTasks,
  FaMoneyBillWave,
  FaArrowRight,
} from "react-icons/fa";

const activities = [
  {
    title: "New user registered",
    description: "Sarah Johnson joined the platform",
    time: "5 minutes ago",
    icon: FaUserPlus,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    title: "Project completed",
    description: "E-Commerce Platform was completed",
    time: "32 minutes ago",
    icon: FaCheckCircle,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Task assigned",
    description: "New task assigned to Alex Morgan",
    time: "1 hour ago",
    icon: FaTasks,
    iconStyle: "bg-violet-50 text-violet-600",
  },
  {
    title: "Payment received",
    description: "Payment of $8,450 received from NammaCart",
    time: "2 hours ago",
    icon: FaMoneyBillWave,
    iconStyle: "bg-amber-50 text-amber-600",
  },
];

function RecentActivities() {
  return (
    <section className="min-w-0">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Recent Activities
          </h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Stay updated with the latest activities.
          </p>
        </div>

        <button className="group flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#173B67] px-4 py-2.5 text-xs font-bold text-white shadow-[0_6px_16px_rgba(23,59,103,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:shadow-[0_8px_20px_rgba(37,99,235,0.20)]">
          View All

          <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_5px_24px_rgba(15,23,42,0.05)]">
        <div className="divide-y divide-slate-100">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.title}
                className="group flex items-start gap-3 p-4 transition-all duration-200 hover:bg-blue-50/40 sm:items-center sm:gap-4 sm:p-5"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.iconStyle} transition-all duration-300 group-hover:scale-105 group-hover:shadow-sm sm:h-11 sm:w-11`}
                >
                  <Icon className="text-sm sm:text-base" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-slate-800">
                    {activity.title}
                  </h3>

                  <p className="mt-0.5 truncate text-xs font-medium text-slate-400">
                    {activity.description}
                  </p>
                </div>

                <span className="shrink-0 pt-0.5 text-right text-[9px] font-semibold text-slate-400 sm:pt-0 sm:text-xs">
                  {activity.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default RecentActivities;