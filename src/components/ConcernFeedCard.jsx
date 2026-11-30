import { Flag, MapPin, Check, ArrowUpDown, Clock, AlertCircle,} from 'lucide-react';
import { useState } from 'react';
import { formatSessionUptime } from '../utilities/classroomState';

const ConcernsCard = ({
  deskLabel,
  student,
  now,
  handleResolve,
  handleSaveNote,
  handleJumpToDesk,
  sortedBy,
  setSortedBy,
}) => {
  const [newNotes, setNewNotes] = useState('');

  const getStatusStyle = (status) => {
    switch (status) {
      case 'active':
        return {
          badgeBg: 'bg-emerald-100 text-emerald-800',
          dotBg: 'bg-emerald-500',
        };
      case 'alert':
        return {
          badgeBg: 'bg-amber-100 text-amber-800',
          dotBg: 'bg-amber-500',
        };
      case 'idle':
        return {
          badgeBg: 'bg-slate-100 text-slate-800',
          dotBg: 'bg-slate-400',
        };
      default:
        return {
          badgeBg: 'bg-gray-100 text-gray-800',
          dotBg: 'bg-gray-500',
        };
    }
  };

  const statusStyle = getStatusStyle(student?.status);
  const displayMessage = student?.flagged
    ? student?.concernNote || student?.notes || 'Flagged for instructor review.'
    : student?.notes || 'No instructor notes recorded.';

  const liveUptime =
    typeof student?.assignedAt === 'number'
      ? formatSessionUptime(student.assignedAt, now)
      : student?.uptime || '0m 00s';

  const onSaveClick = () => {
    if (!student?.id) return;
    handleSaveNote(student.id, newNotes);
    setNewNotes('');
  };

  return (
    <article className="mb-5 rounded-2xl border border-slate-200/80 border-l-4 bg-white p-4 sm:p-6 shadow-xs transition-all hover:shadow-md space-y-4">
      <div className="flex flex-wrap md:justify-end mb-9">
        <div className="relative">
          <select
            value={sortedBy}
            onChange={(e) => setSortedBy(e.target.value)}
            aria-label="Sort concerns"
            className="appearance-none rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 pr-8 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
          >
            <option value="status">Sort: Status</option>
            <option value="uptime">Sort: Uptime</option>
            <option value="desk">Sort: Desk</option>
          </select>
          <ArrowUpDown className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

     
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {/* Workstation Anchor Pill */}
          <div className="flex shrink-0 flex-col items-center justify-center rounded-xl bg-slate-900 px-3.5 py-2 text-white shadow-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Desk
            </span>
            <span className="font-mono text-base font-bold tracking-tight">
              {deskLabel}
            </span>
          </div>

      
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 shrink-0 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-bold text-xs">
              {student?.avatar}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  {student?.name}
                </h2>

            
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${statusStyle.badgeBg}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${statusStyle.dotBg}`}
                  />
                  {student?.status}
                </span>

               
                {student?.flagged && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-100">
                    <Flag className="h-3 w-3 fill-indigo-500 text-indigo-600" />
                    Flagged
                  </span>
                )}
              </div>

            
              <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                <span className="font-medium text-slate-700">
                  {student?.assignment}
                </span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1 font-mono text-slate-600">
                  <Clock className="w-3 h-3 text-slate-400" /> Uptime:{' '}
                  {liveUptime}
                </span>
              </div>
            </div>
          </div>
        </div>

      
        <div className="flex flex-wrap items-center gap-2 self-end sm:self-auto w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <button
            type="button"
            onClick={() => handleJumpToDesk(deskLabel)}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-slate-50 hover:text-indigo-600 cursor-pointer shadow-2xs"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Jump to Desk</span>
          </button>

          <button
            type="button"
            onClick={() => handleResolve(student?.id)}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700 cursor-pointer"
          >
            <Check className="h-3.5 w-3.5" />
            <span>Resolve</span>
          </button>
        </div>
      </div>

      <div
        className={`flex items-start gap-3 rounded-xl border p-3.5 sm:p-4 ${
          student?.flagged
            ? 'border-amber-200/70 bg-amber-50/60'
            : 'border-slate-200/70 bg-slate-50/60'
        }`}
      >
        <AlertCircle
          className={`mt-0.5 h-4 w-4 shrink-0 ${
            student?.flagged ? 'text-amber-600' : 'text-slate-500'
          }`}
        />
        <div
          className={`flex-1 text-xs sm:text-sm leading-relaxed ${
            student?.flagged ? 'text-amber-900' : 'text-slate-800'
          }`}
        >
          <span
            className={`font-semibold ${
              student?.flagged ? 'text-amber-900' : 'text-slate-900'
            }`}
          >
            {student?.flagged ? 'Flagged Concerns: ' : 'Instructor Notes: '}
          </span>
          “{displayMessage}”
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
          <span>ID: {student?.id}</span>
          <span>•</span>
          <span>Workstation {deskLabel}</span>
        </div>

       
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input
            type="text"
            value={newNotes}
            onChange={(e) => setNewNotes(e.target.value)}
            placeholder="Update instructor notes..."
            className="flex-1 sm:w-64 rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-1.5 text-xs focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            onClick={onSaveClick}
            type="button"
            className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700 shrink-0 cursor-pointer shadow-2xs"
          >
            Save
          </button>
        </div>
      </div>
    </article>
  );
};

export default ConcernsCard;