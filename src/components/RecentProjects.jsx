import {
  FaEllipsisH,
  FaFolder,
  FaCheckCircle,
  FaClock,
  FaHourglassHalf,
} from "react-icons/fa";

const projects = [
  {
    name: "Website Redesign",
    client: "Acme Corporation",
    status: "Completed",
    progress: 100,
    dueDate: "Aug 08, 2026",
  },
  {
    name: "Mobile Application",
    client: "TechNova",
    status: "In Progress",
    progress: 72,
    dueDate: "Aug 18, 2026",
  },
  {
    name: "Marketing Dashboard",
    client: "Bright Labs",
    status: "In Progress",
    progress: 54,
    dueDate: "Aug 24, 2026",
  },
  {
    name: "CRM Integration",
    client: "CloudWorks",
    status: "Pending",
    progress: 25,
    dueDate: "Sep 02, 2026",
  },
  {
    name: "E-Commerce Platform",
    client: "Nova Store",
    status: "Completed",
    progress: 100,
    dueDate: "Sep 06, 2026",
  },
];

const statusConfig = {
  Completed: {
    icon: FaCheckCircle,
    className: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  },
  "In Progress": {
    icon: FaClock,
    className: "bg-blue-50 text-blue-600 ring-blue-100",
  },
  Pending: {
    icon: FaHourglassHalf,
    className: "bg-amber-50 text-amber-600 ring-amber-100",
  },
};

function StatusBadge({ status }) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${config.className}`}
    >
      <Icon className="text-[10px]" />
      {status}
    </span>
  );
}

function ProgressBar({ progress }) {
  return (
    <div className="flex min-w-[140px] items-center gap-3">
      <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <span className="w-9 shrink-0 text-right text-xs font-semibold text-slate-500">
        {progress}%
      </span>
    </div>
  );
}

function RecentProjects() {
  return (
    <section className="min-w-0">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Recent Projects
          </h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Keep track of your team's latest projects.
          </p>
        </div>

        <button className="w-fit rounded-lg px-3 py-2 text-sm font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 sm:block">
          View all
        </button>
      </div>

      <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_24px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_32px_rgba(15,23,42,0.08)]">
        <div className="hidden w-full overflow-x-auto md:block">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                <th className="whitespace-nowrap px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Project
                </th>

                <th className="whitespace-nowrap px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Client
                </th>

                <th className="whitespace-nowrap px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Status
                </th>

                <th className="whitespace-nowrap px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Progress
                </th>

                <th className="whitespace-nowrap px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Due Date
                </th>

                <th className="whitespace-nowrap px-6 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {projects.map((project) => (
                <tr
                  key={project.name}
                  className="group border-b border-slate-100 transition-colors duration-200 last:border-0 hover:bg-slate-50/80"
                >
                  <td className="px-6 py-4.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 transition-all duration-200 group-hover:bg-indigo-100">
                        <FaFolder className="text-sm" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {project.name}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-400">
                          Project
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4.5 text-sm font-medium text-slate-500">
                    {project.client}
                  </td>

                  <td className="px-6 py-4.5">
                    <StatusBadge status={project.status} />
                  </td>

                  <td className="px-6 py-4.5">
                    <ProgressBar progress={project.progress} />
                  </td>

                  <td className="whitespace-nowrap px-6 py-4.5 text-sm font-medium text-slate-500">
                    {project.dueDate}
                  </td>

                  <td className="px-6 py-4.5 text-right">
                    <button className="rounded-lg p-2 text-slate-400 transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-600">
                      <FaEllipsisH />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-slate-100 md:hidden">
          {projects.map((project) => (
            <div
              key={project.name}
              className="p-4 transition-colors duration-200 hover:bg-slate-50 sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <FaFolder />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-slate-800">
                      {project.name}
                    </h3>

                    <p className="mt-0.5 truncate text-xs text-slate-400">
                      {project.client}
                    </p>
                  </div>
                </div>

                <button className="shrink-0 rounded-lg p-2 text-slate-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600">
                  <FaEllipsisH />
                </button>
              </div>

              <div className="mt-4 flex min-w-0 items-center justify-between gap-3">
                <StatusBadge status={project.status} />

                <span className="shrink-0 text-xs font-medium text-slate-400">
                  {project.dueDate}
                </span>
              </div>

              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500">
                    Progress
                  </span>

                  <span className="shrink-0 text-xs font-semibold text-indigo-600">
                    {project.progress}%
                  </span>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RecentProjects;