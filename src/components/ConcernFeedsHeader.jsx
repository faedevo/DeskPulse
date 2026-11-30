import { Clock, Search, Flag, Compass} from 'lucide-react';



const ConcernsHeader = ({ studentData = [], searchQuery, setSearchQuery }) => {
  
  const totalAlert = studentData.filter(
    (items) => items.student?.status === 'alert'
  ).length;

  const allSeated = studentData.filter(
    (seatedStudents) =>
      Boolean(seatedStudents.student) &&
      seatedStudents.student.status !== 'unassigned'
  ).length;

  const flagged = studentData.filter(
    (flaggedStudent) => flaggedStudent.student?.flagged === true
  ).length;

  const parseUptimeToSeconds = (uptimeStr) => {
    if (!uptimeStr) return 0;
    const parts = String(uptimeStr).match(/(\d+)/g);
    if (!parts) return 0;
    if (parts.length === 2) {
      return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    }
    return parseInt(parts[0], 10) || 0;
  };

  const peakUptime = studentData.reduce((peak, curr) => {
    const currUptime = curr.student?.uptime || '0m 0s';
    return parseUptimeToSeconds(currUptime) > parseUptimeToSeconds(peak)
      ? currUptime
      : peak;
  }, studentData[0]?.student?.uptime || '0m 0s');

  return (
    <div className="space-y-7 mb-6 mt-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100 shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-slate-900">
                Studio Lab 204 // Live Display
              </h1>
              <span className="inline-flex items-center px-2 py-1 md:py-0.5 rounded-full text-[10px] text-nowrap font-mono font-semibold bg-amber-100 text-amber-800">
                Total Alert: {totalAlert}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Monitor active station alerts, flagged concern notes, and student session uptime.
            </p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-2 px-3.5 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs text-slate-600">
          <Clock className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            Peak Uptime:{' '}
            <strong className="font-semibold text-slate-900 font-mono">
              {peakUptime}
            </strong>
          </span>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 cursor-pointer"
            >
              All Seated
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-200">
                {allSeated}
              </span>
            </button>

            <button
              type="button"
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl border border-amber-200/80 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800 transition hover:bg-amber-100 cursor-pointer"
            >
              <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
              Alerts
              <span className="rounded-md bg-amber-200/70 px-2 py-0.5 text-[10px] font-mono font-bold text-amber-900">
                {totalAlert}
              </span>
            </button>

            <button
              type="button"
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl border border-indigo-200/80 bg-indigo-50 px-3.5 py-2 text-xs font-medium text-indigo-800 transition hover:bg-indigo-100 cursor-pointer"
            >
              <Flag className="h-3.5 w-3.5 fill-indigo-500 text-indigo-600 shrink-0" />
              Flagged Notes
              <span className="rounded-md bg-indigo-200/70 px-2 py-0.5 text-[10px] font-mono font-bold text-indigo-900">
                {flagged}
              </span>
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2 w-full sm:w-auto justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600">
            <span className="text-slate-500">Peak Session Uptime:</span>
            <strong className="font-semibold text-slate-900 font-mono">
              {peakUptime}
            </strong>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              type="text"
              placeholder="Search by student name, desk (e.g., A1, A2), assignment, or notes..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-xs sm:text-sm transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ConcernsHeader;