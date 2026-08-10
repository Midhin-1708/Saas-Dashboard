import {
  FaSearch,
  FaPaperPlane,
  FaEllipsisH,
  FaPhone,
  FaVideo,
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

const messages = [
  {
    sender: "Arjun Kumar",
    message: "Can you check the latest dashboard design?",
    time: "10:38 AM",
    type: "received",
  },
  {
    sender: "Midhin M",
    message: "Sure. I'll review it and let you know.",
    time: "10:40 AM",
    type: "sent",
  },
  {
    sender: "Arjun Kumar",
    message: "Great. Please check the responsive layout as well.",
    time: "10:42 AM",
    type: "received",
  },
];

function Messages() {
  const selectedMember = teamMembers[0];

  return (
    <section className="min-w-0 space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Messages
          </h2>

          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-600 ring-1 ring-blue-100">
            Team Chat
          </span>
        </div>

        <p className="mt-1 text-sm font-medium text-slate-500">
          Communicate with your team and stay connected.
        </p>
      </div>

      <div className="grid min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_5px_24px_rgba(15,23,42,0.05)] lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="border-b border-slate-200 lg:border-b-0 lg:border-r">
          <div className="border-b border-slate-100 p-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400" />

              <input
                type="text"
                placeholder="Search team members..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-xs font-medium text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="max-h-[520px] overflow-y-auto">
            {teamMembers.map((member, index) => (
              <button
                key={member.name}
                type="button"
                className={`flex w-full items-center gap-3 border-b border-slate-100 p-4 text-left transition-colors ${
                  index === 0
                    ? "bg-blue-50/70"
                    : "hover:bg-blue-50/50"
                }`}
              >
                <div className="relative shrink-0">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173B67] font-bold text-white">
                    {member.name.charAt(0)}
                  </div>

                  <span
                    className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white ${
                      member.status === "Online"
                        ? "bg-emerald-500"
                        : "bg-slate-300"
                    }`}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-bold text-slate-800">
                      {member.name}
                    </h3>

                    <span className="shrink-0 text-[10px] text-slate-400">
                      {index === 0
                        ? "10:42 AM"
                        : index === 1
                        ? "9:35 AM"
                        : "Yesterday"}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-xs font-medium text-slate-400">
                    {index === 0
                      ? "Can you check the latest dashboard design?"
                      : index === 1
                      ? "The frontend changes are completed."
                      : member.role}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-[520px] min-w-0 flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 p-4 sm:p-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative shrink-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173B67] font-bold text-white">
                  {selectedMember.name.charAt(0)}
                </div>

                <span
                  className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white ${
                    selectedMember.status === "Online"
                      ? "bg-emerald-500"
                      : "bg-slate-300"
                  }`}
                />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-slate-800">
                  {selectedMember.name}
                </h3>

                <p
                  className={`text-xs font-medium ${
                    selectedMember.status === "Online"
                      ? "text-emerald-500"
                      : "text-slate-400"
                  }`}
                >
                  {selectedMember.status}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <FaPhone />
              </button>

              <button
                type="button"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <FaVideo />
              </button>

              <button
                type="button"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <FaEllipsisH />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/60 p-4 sm:p-6">
            {messages.map((message, index) => {
              const isSent = message.type === "sent";

              return (
                <div
                  key={index}
                  className={`flex ${
                    isSent ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                      isSent
                        ? "rounded-tr-md bg-[#173B67] text-white"
                        : "rounded-tl-md bg-white text-slate-600"
                    }`}
                  >
                    <p className="text-sm">{message.message}</p>

                    <span
                      className={`mt-1 block text-[10px] ${
                        isSent
                          ? "text-right text-blue-100"
                          : "text-slate-400"
                      }`}
                    >
                      {message.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-100 bg-white p-3 sm:p-4">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173B67] text-white shadow-md transition hover:bg-[#2563EB]"
              >
                <FaPaperPlane className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Messages;