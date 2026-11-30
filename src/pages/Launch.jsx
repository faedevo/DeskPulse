import {Monitor, Presentation, DoorOpen, Wind, Compass, Maximize2, User, AlertCircle, CheckCircle2, Clock, Layers, Sparkles, BookOpen, RotateCcw,} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { formatSessionUptime } from '../utilities/classroomState';

const PLACEHOLDER_DESKS = [
  { id: 'A1', deskLabel: 'A1', row: 1, col: 1 },
  { id: 'A2', deskLabel: 'A2', row: 1, col: 2 },
  { id: 'A3', deskLabel: 'A3', row: 1, col: 3 },
  { id: 'B1', deskLabel: 'B1', row: 2, col: 1 },
  { id: 'B2', deskLabel: 'B2', row: 2, col: 2 },
  { id: 'B3', deskLabel: 'B3', row: 2, col: 3 },
];

const getStudentUptime = (student, now) => {
  if (!student) return '—';
  if (typeof student.assignedAt === 'number') {
    return formatSessionUptime(student.assignedAt, now);
  }
  return student.uptime || '0m 00s';
};

const Launch = ({
  studentData,
  students = [],
  focusedDeskId,
  resetKey = 0,
  onReset,
}) => {
  const hasConfiguredDesks = Array.isArray(studentData) && studentData.length > 0;
  const displayDesks = hasConfiguredDesks ? studentData : PLACEHOLDER_DESKS;

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const getOccupant = (desk) =>
    students.find((student) => student.deskLabel === desk.deskLabel) || null;

  const [selectedDeskId, setSelectedDeskId] = useState(() => {
    if (focusedDeskId) {
      const initialMatch = displayDesks.find(
        (d) => d.deskLabel === focusedDeskId || d.id === focusedDeskId
      );
      if (initialMatch) return initialMatch.id;
    }
    return displayDesks[0]?.id ?? null;
  });

  const deskRefs = useRef({});

  useEffect(() => {
    if (focusedDeskId && displayDesks.length > 0) {
      const targetDesk = displayDesks.find(
        (d) => d.deskLabel === focusedDeskId || d.id === focusedDeskId
      );
      if (targetDesk) {
        setSelectedDeskId(targetDesk.id);
      }

      const element = deskRefs.current[focusedDeskId];
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    }
  }, [focusedDeskId, displayDesks]);

  useEffect(() => {
    if (!focusedDeskId && displayDesks.length > 0) {
      setSelectedDeskId(displayDesks[0].id);
    }
  }, [resetKey, focusedDeskId, displayDesks]);

  const selectedDesk =
    displayDesks.find((d) => d.id === selectedDeskId) || displayDesks[0];
  const selectedStudent = selectedDesk ? getOccupant(selectedDesk) : null;

  const isSelectedActive = selectedStudent?.status === 'active';
  const isSelectedAlert = selectedStudent?.status === 'alert';
  const isSelectedIdle = selectedStudent?.status === 'idle';

  const totalDesk = displayDesks.length;

  const seatedCount = displayDesks.filter((desk) =>
    Boolean(getOccupant(desk))
  ).length;

  const activeCount = displayDesks.filter(
    (desk) => getOccupant(desk)?.status === 'active'
  ).length;

  const alertCount = displayDesks.filter(
    (desk) => getOccupant(desk)?.status === 'alert'
  ).length;

  return (
    <div className="h-full w-full overflow-auto bg-[#F4F3EF] p-6 lg:p-8 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row gap-6">
       
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:p-8 flex flex-col justify-between relative overflow-hidden">
          <div>
         
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6 text-[11px] font-mono uppercase tracking-widest text-slate-400">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-indigo-600" />
                <span>Floor Plan // Room 204</span>
              </div>
              <span>Scale 1:50 • 12.4m × 9.8m</span>
            </div>

            {!hasConfiguredDesks && (
              <div className="mb-6 rounded-xl border border-indigo-200/80 bg-indigo-50/70 px-4 py-3 text-xs text-indigo-900 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Showing preview floor layout — add desks or enroll students in the roster to assign live stations.
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider font-semibold text-indigo-700">
                  Preview Grid
                </span>
              </div>
            )}

          
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
              <div className="flex-1 max-w-md w-full bg-slate-900 text-white rounded-xl px-4 py-2.5 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-indigo-600/20 text-indigo-400 rounded-lg">
                    <Presentation className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wide">
                      Main Interactive Canvas
                    </p>
                    <p className="text-[10px] text-slate-400 font-mono">
                      Front of Classroom
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  ACTIVE
                </span>
              </div>

              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700">
                <div className="p-1.5 bg-slate-900 text-indigo-400 rounded-lg">
                  <Monitor className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">
                    Podium Terminal
                  </p>
                  <p className="text-[10px] text-slate-500 font-mono">
                    Master Station
                  </p>
                </div>
              </div>
            </div>

           
            <div className="flex items-stretch gap-4">
           
              <div className="hidden sm:flex flex-col justify-between items-center py-6 px-2 bg-sky-50/50 border border-sky-100 rounded-xl text-sky-600/70 select-none">
                <Wind className="w-4 h-4" />
                <span className="[writing-mode:vertical-lr] rotate-180 text-[10px] font-mono uppercase tracking-widest my-4">
                  Window Perimeter
                </span>
                <Wind className="w-4 h-4" />
              </div>

           
              <div className="flex-1 max-h-[460px] overflow-y-auto p-1 pr-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
                  {displayDesks.map((desk) => {
                    const occupant = getOccupant(desk);
                    const status = occupant?.status || 'open';
                    const isActive = status === 'active';
                    const isAlert = status === 'alert';
                    const isIdle = status === 'idle';
                    const isSelected = selectedDesk?.id === desk.id;
                    const isFocusedTarget =
                      focusedDeskId === desk.deskLabel ||
                      focusedDeskId === desk.id;

                    return (
                      <div
                        key={desk.id || desk.deskLabel}
                        ref={(el) => {
                          if (el) deskRefs.current[desk.deskLabel] = el;
                        }}
                        onClick={() => setSelectedDeskId(desk.id)}
                        className={`group relative rounded-xl p-4 border h-full flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                          isSelected || isFocusedTarget
                            ? 'border-indigo-600 ring-2 ring-indigo-500/20 bg-white shadow-sm scale-[1.01]'
                            : 'bg-slate-50/50 hover:bg-white border-slate-200/80 hover:border-indigo-500/40 hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
                            {desk.deskLabel}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium ${
                              isActive
                                ? 'bg-green-100 text-green-800'
                                : isAlert
                                ? 'bg-amber-100 text-amber-800'
                                : isIdle
                                ? 'bg-slate-100 text-slate-800'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isActive
                                  ? 'bg-emerald-500'
                                  : isAlert
                                  ? 'bg-amber-500'
                                  : isIdle
                                  ? 'bg-slate-300'
                                  : 'bg-slate-400'
                              }`}
                            />
                            {occupant ? occupant.status : 'open'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 shrink-0 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                            {occupant?.avatar || (
                              <User className="w-3.5 h-3.5" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">
                              {occupant?.name || 'Available Desk'}
                            </p>
                            <p className="text-[11px] text-slate-500 line-clamp-1">
                              {occupant?.assignment ||
                                (occupant
                                  ? 'No active assignment'
                                  : 'Assign from roster')}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            
              <div className="hidden sm:flex flex-col justify-between items-center py-4 px-2 bg-slate-50 border border-slate-100 rounded-xl text-slate-400 select-none">
                <div className="p-1.5 rounded-lg bg-white border border-slate-200/60 flex flex-col items-center gap-1 text-slate-500">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span className="[writing-mode:vertical-lr] text-[9px] font-mono uppercase tracking-wider">
                    Resources
                  </span>
                </div>
                <div className="flex flex-col items-center text-slate-600">
                  <DoorOpen className="w-4 h-4 text-slate-700 mb-1" />
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider">
                    Main Entry
                  </span>
                </div>
              </div>
            </div>
          </div>

     
          <div className="mt-8 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-6">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Legend:
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>{' '}
                Active
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>{' '}
                Alert
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-300"></span>{' '}
                Idle
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Click desk to inspect</span>
            </div>
          </div>
        </div>

        
        <div className="w-full xl:w-80 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-5">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Station Inspector
                </h2>
              </div>
              <div className="flex items-center gap-2">
               
                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-full font-medium">
                  <Sparkles className="w-3 h-3 text-indigo-500" /> LIVE
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-mono font-bold tracking-wider text-indigo-600 uppercase">
                  {`Workstation ${selectedDesk?.deskLabel || ''}`}
                </span>
                <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                  {selectedStudent?.name || 'Unassigned Workstation'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {selectedStudent?.assignment || 'No student currently seated'}
                </p>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex items-center justify-between py-2.5 border-b border-slate-100">
                  <span className="text-slate-500 flex items-center gap-2">
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${
                        isSelectedActive
                          ? 'text-emerald-500'
                          : isSelectedAlert
                          ? 'text-amber-500'
                          : isSelectedIdle
                          ? 'text-slate-300'
                          : 'text-slate-400'
                      }`}
                    />
                    Status
                  </span>
                  <span
                    className={`font-semibold ${
                      isSelectedActive
                        ? 'text-emerald-700'
                        : isSelectedAlert
                        ? 'text-amber-700'
                        : isSelectedIdle
                        ? 'text-slate-500'
                        : 'text-slate-500'
                    }`}
                  >
                    {selectedStudent?.status || 'open'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2.5 border-b border-slate-100">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> Uptime
                  </span>
                  <span className="font-mono font-medium text-slate-800">
                    {getStudentUptime(selectedStudent, now)}
                  </span>
                </div>
              </div>

              <div
                className={`p-3.5 rounded-xl border flex items-start gap-3 text-xs ${
                  selectedStudent?.flagged === true
                    ? 'bg-amber-50/70 border-amber-200/60'
                    : 'bg-slate-50 border-slate-200/60'
                }`}
              >
                <AlertCircle
                  className={`shrink-0 mt-0.5 w-4 h-4 font-bold ${
                    selectedStudent?.flagged === true
                      ? 'text-amber-600'
                      : 'text-slate-600'
                  }`}
                />
                <div>
                  {selectedStudent?.flagged === true ? (
                    <p className="font-bold text-amber-900">Flagged concerns</p>
                  ) : (
                    <p className="font-bold text-slate-900">Instructor notes</p>
                  )}
                  <p
                    className={`text-[11px] mt-0.5 ${
                      selectedStudent?.flagged === true
                        ? 'text-amber-700'
                        : 'text-slate-700'
                    }`}
                  >
                    {selectedStudent?.flagged === true
                      ? selectedStudent?.concernNote ||
                        selectedStudent?.notes ||
                        'Flagged for instructor review.'
                      : selectedStudent?.notes ||
                        'No notes recorded for this station.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

         
          <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-sm font-bold text-slate-900">
                {seatedCount}/{totalDesk}
              </p>
              <p className="text-[10px] uppercase font-mono text-slate-400 mt-0.5">
                Seated
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-100">
              <p className="text-sm font-bold text-emerald-700">
                {activeCount}
              </p>
              <p className="text-[10px] uppercase font-mono text-emerald-600 mt-0.5">
                Active
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50/50 border border-amber-100">
              <p className="text-sm font-bold text-amber-700">{alertCount}</p>
              <p className="text-[10px] uppercase font-mono text-amber-600 mt-0.5">
                Alerts
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Launch;