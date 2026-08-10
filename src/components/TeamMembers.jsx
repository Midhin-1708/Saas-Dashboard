import {
  FaCircle,
  FaEllipsisH,
  FaUserFriends,
  FaArrowRight,
} from "react-icons/fa";

const teamMembers = [
  {
    name: "Arjun Kumar",
    role: "UI/UX Designer",
    status: "Online",
  },
  {
    name: "Kavya Menon",
    role: "Frontend Developer",
    status: "Online",
  },
  {
    name: "Vishnu Prasad",
    role: "Backend Developer",
    status: "Offline",
  },
  {
    name: "Ananya Nair",
    role: "Project Manager",
    status: "Online",
  },
  {
    name: "Karthik Raj",
    role: "Full Stack Developer",
    status: "Offline",
  },
  {
    name: "Meera Krishnan",
    role: "Product Designer",
    status: "Online",
  },
];

function TeamMembers() {
  return (
    <section className="min-w-0">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Team Members
            </h2>

            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-600 ring-1 ring-blue-100">
              6 Members
            </span>
          </div>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Meet the people working on your projects.
          </p>
        </div>

        <button className="group flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#173B67] px-4 py-2.5 text-xs font-bold text-white shadow-[0_6px_16px_rgba(23,59,103,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:shadow-[0_8px_20px_rgba(37,99,235,0.20)]">
          View Team

          <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {teamMembers.map((member) => (
          <div
            key={member.name}
            className="group relative min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_5px_24px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_35px_rgba(37,99,235,0.10)]"
          >
            <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-blue-50 opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />

            <div className="relative flex min-w-0 items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative shrink-0">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173B67] text-base font-bold text-white shadow-md transition-all duration-300 group-hover:bg-[#2563EB] group-hover:shadow-lg sm:h-12 sm:w-12 sm:text-lg">
                    {member.name.charAt(0).toUpperCase()}
                  </div>

                  <span
                    className={`absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white ${
                      member.status === "Online"
                        ? "bg-emerald-500"
                        : "bg-slate-300"
                    }`}
                  >
                    <FaCircle className="text-[5px] text-white" />
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-slate-800">
                    {member.name}
                  </h3>

                  <p className="mt-0.5 truncate text-xs font-medium text-slate-400">
                    {member.role}
                  </p>
                </div>
              </div>

              <button className="shrink-0 rounded-lg p-2 text-slate-400 transition-all duration-200 hover:bg-blue-50 hover:text-blue-600">
                <FaEllipsisH />
              </button>
            </div>

            <div className="relative mt-5 flex min-w-0 items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex shrink-0 items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    member.status === "Online"
                      ? "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]"
                      : "bg-slate-300"
                  }`}
                />

                <span
                  className={`text-xs font-bold ${
                    member.status === "Online"
                      ? "text-emerald-600"
                      : "text-slate-400"
                  }`}
                >
                  {member.status}
                </span>
              </div>

              <span className="flex min-w-0 items-center gap-1.5 truncate text-[10px] font-semibold text-slate-400">
                <FaUserFriends className="shrink-0" />
                <span className="truncate">Team Member</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TeamMembers;