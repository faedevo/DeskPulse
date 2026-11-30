import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Grid2x2, Tags, ShieldAlert, ArrowUpRight, Sparkles } from 'lucide-react';

const PREVIEW_DESKS = [
  {
    name: 'Jesse Kin',
    role: 'Cellular Respiration Lab',
    tag: 'active',
    dotColor: 'bg-emerald-500',
    tagColor: 'bg-emerald-100 text-emerald-800',
    id: 'A1',
    summary: 'Front-row workstation near projection wall • Uptime 42m 18s.',
  },
  {
    name: 'Rachel James',
    role: 'Social Science Research',
    tag: 'alert',
    dotColor: 'bg-amber-500',
    tagColor: 'bg-amber-100 text-amber-800',
    id: 'B2',
    summary: 'Flagged for quick check-in • Low-distraction zone placement.',
  },
  {
    name: 'Maker Tata',
    role: 'Chemistry Module 4',
    tag: 'idle',
    dotColor: 'bg-slate-400',
    tagColor: 'bg-slate-100 text-slate-700',
    id: 'C1',
    summary: 'Awaiting next lab module transition • Uptime 38m 05s.',
  },
  {
    name: 'Available Desk',
    role: 'Ready for assignment',
    tag: 'open',
    dotColor: 'bg-indigo-400',
    tagColor: 'bg-indigo-50 text-indigo-700',
    id: 'D3',
    summary: 'Unassigned workstation ready for incoming roster placement.',
  },
];

const Home = () => {
  const [selectedDeskId, setSelectedDeskId] = useState('A1');

  const inspectedDesk =
    PREVIEW_DESKS.find((desk) => desk.id === selectedDeskId) ||
    PREVIEW_DESKS[0];

  return (
    <main className="bg-[#F5F5F0] min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <span className="text-left md:text-center text-xs uppercase tracking-widest font-semibold text-indigo-600 block mb-3">
          Classroom Seating Intelligence
        </span>
        <h1 className="text-left md:text-center text-2xl sm:text-4xl md:text-5xl font-bold text-slate-800 tracking-tight leading-tight mb-4">
          Build seating plans with intent, not trial and error.
        </h1>
        <p className="text-left md:text-center text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
          DeskPulse turns your room layout into a visual canvas grid, helping you place students by behavior, needs, and classroom harmony.
        </p>
      </div>

      <section className="mt-12 max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 md:p-8 transition-all duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-slate-100 gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Interactive Preview
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Period 2 • Live Session
              </span>
            </div>

            <span className="text-xs bg-slate-100 text-slate-600 font-medium px-2.5 py-1 rounded-md self-start sm:self-auto">
              3 / 4 Desks Seated
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PREVIEW_DESKS.map((desk) => {
              const isSelected = inspectedDesk.id === desk.id;

              return (
                <button
                  key={desk.id}
                  type="button"
                  onClick={() => setSelectedDeskId(desk.id)}
                  className={`text-left rounded-xl p-4 flex flex-col justify-between h-32 transition-all duration-200 cursor-pointer group border ${
                    isSelected
                      ? 'bg-white border-indigo-400 ring-2 ring-indigo-500/15 shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-indigo-400/50 hover:shadow-sm'
                  }`}
                >
                  <div className="w-full flex justify-between items-center">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
                      {desk.id}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[10px] ${desk.tagColor} font-semibold px-2 py-0.5 rounded-full`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${desk.dotColor}`} />
                      {desk.tag}
                    </span>
                  </div>

                  <div className="w-full">
                    <p className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors truncate">
                      {desk.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {desk.role}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-600 flex items-center gap-2">
              <span className="font-mono font-bold text-[11px] text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                {inspectedDesk.id}
              </span>
              <span>{inspectedDesk.summary}</span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/demo"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Try Interactive Demo</span>
              </Link>
              <span className="text-slate-300">|</span>
              <Link
                to="/launch"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 hover:text-indigo-600 transition-colors"
              >
                <span>Open Workspace</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 max-w-4xl mx-auto px-4">
        <h2 className="text-left md:text-center text-xs uppercase tracking-widest font-semibold text-slate-500 mb-8">
          Core Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          <div>
            <div className="flex gap-2 mb-2 items-center">
              <Grid2x2 className="w-5 h-5 text-indigo-600 shrink-0" />
              <h3 className="font-semibold text-slate-800">Intentional Grid Layouts</h3>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              Arrange desks to match your exact room environment, from traditional rows and paired pods to U-shapes and flexible cluster groups.
            </p>
          </div>

          <div>
            <div className="flex gap-2 mb-2 items-center">
              <Tags className="w-5 h-5 text-indigo-600 shrink-0" />
              <h3 className="font-semibold text-slate-800">Contextual Student Tagging</h3>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              Attach behavioral, academic, and accessibility tags to student profiles to keep support needs and seating preferences top of mind.
            </p>
          </div>

          <div>
            <div className="flex gap-2 mb-2 items-center">
              <ShieldAlert className="w-5 h-5 text-indigo-600 shrink-0" />
              <h3 className="font-semibold text-slate-800">Proximity Rules & Alerts</h3>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              Catch high-distraction pairings and conflicting needs instantly with visual proximity indicators before finalizing your seating plan.
            </p>
          </div>
        </div>
      </section>

      <footer className="mt-24 max-w-5xl mx-auto px-4 border-t border-slate-200/70 pt-8">
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>DeskPulse • Classroom Seating Intelligence</p>
          <div className="flex gap-6 items-center">
            <span className="hover:text-slate-700 transition-colors">
              Runs locally. Stays private.
            </span>
            <span>•</span>
            <span className="hover:text-slate-700 transition-colors">
              Built for Educators
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Home;