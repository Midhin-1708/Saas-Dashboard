import { FaArrowDown, FaArrowUp } from "react-icons/fa";

function SummaryCard({
  title,
  value,
  percentage,
  isIncrease,
  icon: Icon,
}) {
  return (
    <div className="group relative min-w-0 overflow-hidden rounded-2xl bg-[#173B67] p-5 shadow-[0_8px_30px_rgba(23,59,103,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(23,59,103,0.18)] sm:p-6">
      <div className="absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-indigo-400/10 blur-2xl" />

      <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-blue-400/10 blur-2xl transition-all duration-500 group-hover:scale-150" />

      <div className="relative min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-blue-100/75">
              {title}
            </p>

            <h3 className="mt-2 truncate text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {value}
            </h3>
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200/20 bg-white/10 text-blue-100 shadow-inner transition-all duration-300 group-hover:scale-110 group-hover:bg-white/15 sm:h-11 sm:w-11">
            {Icon && <Icon className="text-base sm:text-lg" />}
          </div>
        </div>

        <div className="mt-5 flex min-w-0 items-end justify-between gap-3 sm:mt-6">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                isIncrease
                  ? "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-300/20"
                  : "bg-rose-400/15 text-rose-300 ring-1 ring-rose-300/20"
              }`}
            >
              {isIncrease ? (
                <FaArrowUp className="text-[9px]" />
              ) : (
                <FaArrowDown className="text-[9px]" />
              )}

              {percentage}
            </span>

            <span className="hidden truncate text-xs text-blue-100/50 sm:block">
              vs last month
            </span>
          </div>

          <div className="flex h-7 shrink-0 items-end gap-1">
            <span className="h-3 w-1.5 rounded-full bg-blue-200/20 transition-all group-hover:bg-blue-200/30" />
            <span className="h-5 w-1.5 rounded-full bg-blue-200/30 transition-all group-hover:bg-blue-200/40" />
            <span className="h-4 w-1.5 rounded-full bg-blue-200/30 transition-all group-hover:bg-blue-200/50" />
            <span className="h-7 w-1.5 rounded-full bg-blue-200/60 transition-all group-hover:bg-blue-100/80" />
            <span className="h-6 w-1.5 rounded-full bg-indigo-200/70 transition-all group-hover:bg-indigo-100" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;