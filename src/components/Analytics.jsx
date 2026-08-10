import {
  FaChartLine,
  FaUsers,
  FaCalendarAlt,
  FaEllipsisH,
  FaArrowUp,
} from "react-icons/fa";

const revenueData = [
  { month: "Jan", value: 45 },
  { month: "Feb", value: 58 },
  { month: "Mar", value: 52 },
  { month: "Apr", value: 70 },
  { month: "May", value: 63 },
  { month: "Jun", value: 82 },
  { month: "Jul", value: 76 },
  { month: "Aug", value: 94 },
  { month: "Sep", value: 88 },
  { month: "Oct", value: 102 },
  { month: "Nov", value: 96 },
  { month: "Dec", value: 118 },
];

const userData = [
  { month: "Jan", value: 28 },
  { month: "Feb", value: 36 },
  { month: "Mar", value: 42 },
  { month: "Apr", value: 39 },
  { month: "May", value: 51 },
  { month: "Jun", value: 58 },
  { month: "Jul", value: 64 },
  { month: "Aug", value: 72 },
  { month: "Sep", value: 69 },
  { month: "Oct", value: 81 },
  { month: "Nov", value: 87 },
  { month: "Dec", value: 94 },
];

function RevenueChart() {
  const maxValue = Math.max(...revenueData.map((item) => item.value));

  return (
    <div className="mt-6 min-w-0 overflow-hidden">
      <div className="relative h-56 min-w-0 w-full sm:h-64">
        <div className="absolute inset-0 flex flex-col justify-between">
          {[120, 90, 60, 30, 0].map((value) => (
            <div key={value} className="flex items-center gap-2">
              <span className="w-7 shrink-0 text-right text-[9px] font-semibold text-slate-400">
                {value}k
              </span>

              <div className="h-px min-w-0 flex-1 bg-slate-100" />
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 left-9 right-0 top-0 flex items-end gap-1 overflow-visible sm:left-11 sm:gap-2">
          {revenueData.map((item) => {
            const height = `${(item.value / maxValue) * 88}%`;

            return (
              <div
                key={item.month}
                className="group relative flex h-full min-w-0 flex-1 items-end justify-center"
              >
                <div
                  className="relative w-full max-w-8 rounded-t-lg bg-[#173B67] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#2563EB] group-hover:shadow-[0_8px_18px_rgba(37,99,235,0.25)]"
                  style={{ height }}
                >
                  <div className="absolute -top-9 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0F2747] px-2 py-1 text-[10px] font-bold text-white shadow-lg group-hover:block">
                    ${item.value}k
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="ml-9 mt-3 flex min-w-0 sm:ml-11">
        {revenueData.map((item) => (
          <span
            key={item.month}
            className="min-w-0 flex-1 text-center text-[9px] font-semibold text-slate-400 sm:text-[10px]"
          >
            {item.month}
          </span>
        ))}
      </div>
    </div>
  );
}

function UserGrowthChart() {
  const maxValue = Math.max(...userData.map((item) => item.value));

  return (
    <div className="mt-6 min-w-0 overflow-hidden">
      <div className="relative h-56 min-w-0 w-full sm:h-64">
        <div className="absolute inset-0 flex flex-col justify-between">
          {[100, 75, 50, 25, 0].map((value) => (
            <div key={value} className="flex items-center gap-2">
              <span className="w-7 shrink-0 text-right text-[9px] font-semibold text-slate-400">
                {value}k
              </span>

              <div className="h-px min-w-0 flex-1 bg-slate-100" />
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 left-9 right-0 top-0 flex items-end gap-1 overflow-visible px-1 sm:left-11 sm:gap-2">
          {userData.map((item) => {
            const height = `${(item.value / maxValue) * 88}%`;

            return (
              <div
                key={item.month}
                className="group relative flex h-full min-w-0 flex-1 items-end"
              >
                <div
                  className="w-full rounded-t-lg bg-[#173B67] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#2563EB] group-hover:shadow-[0_8px_18px_rgba(37,99,235,0.20)]"
                  style={{ height }}
                />

                <span className="absolute -top-7 left-1/2 z-10 hidden -translate-x-1/2 rounded-md bg-[#0F2747] px-1.5 py-1 text-[9px] font-bold text-white shadow-lg group-hover:block">
                  {item.value}k
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="ml-9 mt-3 flex min-w-0 sm:ml-11">
        {userData.map((item) => (
          <span
            key={item.month}
            className="min-w-0 flex-1 text-center text-[9px] font-semibold text-slate-400 sm:text-[10px]"
          >
            {item.month}
          </span>
        ))}
      </div>
    </div>
  );
}

function Analytics() {
  return (
    <section className="min-w-0">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Analytics
            </h2>

            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-600 ring-1 ring-blue-100">
              Overview
            </span>
          </div>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Track your business performance and user growth.
          </p>
        </div>

        <button className="flex w-fit shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 shadow-sm transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md">
          <FaCalendarAlt />
          This Year
        </button>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="group min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_5px_24px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_35px_rgba(37,99,235,0.10)] sm:p-6">
          <div className="flex min-w-0 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173B67] text-white shadow-md transition-all duration-300 group-hover:bg-[#2563EB] group-hover:shadow-[0_8px_18px_rgba(37,99,235,0.25)] sm:h-11 sm:w-11">
                <FaChartLine className="text-base sm:text-lg" />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                  Revenue Overview
                </h3>

                <p className="mt-0.5 truncate text-xs font-medium text-slate-400">
                  Monthly revenue performance
                </p>
              </div>
            </div>

            <button className="shrink-0 rounded-lg p-2 text-slate-400 transition-all duration-200 hover:bg-blue-50 hover:text-blue-600">
              <FaEllipsisH />
            </button>
          </div>

          <div className="mt-6 flex min-w-0 flex-wrap items-end gap-3">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              $128.4K
            </h3>

            <span className="mb-1 flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
              <FaArrowUp />
              12.5%
            </span>
          </div>

          <p className="mt-1 text-xs font-medium text-slate-400">
            Compared with last year
          </p>

          <RevenueChart />
        </div>

        <div className="group min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_5px_24px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_35px_rgba(37,99,235,0.10)] sm:p-6">
          <div className="flex min-w-0 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173B67] text-white shadow-md transition-all duration-300 group-hover:bg-[#2563EB] group-hover:shadow-[0_8px_18px_rgba(37,99,235,0.25)] sm:h-11 sm:w-11">
                <FaUsers className="text-base sm:text-lg" />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                  User Growth
                </h3>

                <p className="mt-0.5 truncate text-xs font-medium text-slate-400">
                  Monthly active users
                </p>
              </div>
            </div>

            <button className="shrink-0 rounded-lg p-2 text-slate-400 transition-all duration-200 hover:bg-blue-50 hover:text-blue-600">
              <FaEllipsisH />
            </button>
          </div>

          <div className="mt-6 flex min-w-0 flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                24.5K
              </h3>

              <p className="mt-1 text-xs font-medium text-slate-400">
                Total active users
              </p>
            </div>

            <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[10px] font-bold text-emerald-600">
              <FaArrowUp />
              8.2%
            </span>
          </div>

          <UserGrowthChart />
        </div>
      </div>
    </section>
  );
}

export default Analytics;