import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import {
  RotateCcw,
  Sparkles,
  UserPlus,
  LayoutGrid,
  MonitorCheck,
  AlertTriangle,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import Launch from './Launch';
import ConcernsFeed from '../components/ConcernFeed';
import StudentRoster from '../components/StudentRoster';
import {
  createDefaultDesks,
  sanitizeStudentAssignments,
  buildLiveDeskData,
} from '../utilities/classroomState';

const createInitialDemoStudents = () => [
  {
    id: 's-101',
    name: 'James Akin',
    avatar: 'JA',
    deskId: 'A1',
    deskLabel: 'A1',
    status: 'alert',
    assignment: 'Biology Lab 4: Cellular Respiration',
    assignedAt: Date.now() - (42 * 60 + 18) * 1000,
    flagged: true,
    concernNote:
      'Prefers front row proximity to projection wall; verify lab partner pairing.',
    notes: 'Prefers front row proximity to projection wall.',
  },
  {
    id: 's-102',
    name: 'Amara Bello',
    avatar: 'AB',
    deskId: '',
    deskLabel: '',
    status: 'idle',
    assignment: 'Biology Lab 4: Cellular Respiration',
    assignedAt: null,
    flagged: false,
    concernNote: '',
    notes: 'Newly enrolled — ready to be assigned to open desk A2 or A3.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Enroll in the Roster',
    description:
      'Add new students with or without a desk. Unassigned students stay tracked in the roster without occupying a seat.',
    targetView: 'students',
    actionLabel: 'Open Roster',
    icon: UserPlus,
  },
  {
    step: '02',
    title: 'Assign & Move Desks',
    description:
      'Click any student in the roster to assign an open workstation (A2 or A3), swap seats, or unassign a desk anytime.',
    targetView: 'students',
    actionLabel: 'Assign Desk',
    icon: LayoutGrid,
  },
  {
    step: '03',
    title: 'Monitor Floor Status',
    description:
      'Switch to Grid Layout to view active, idle, or alerted desks, check uptime, and inspect student notes live.',
    targetView: 'grid',
    actionLabel: 'View Grid',
    icon: MonitorCheck,
  },
  {
    step: '04',
    title: 'Triage Flagged Concerns',
    description:
      'Flagged students and alerts sync straight to Concerns Feed, where you can jump to their desk or resolve issues.',
    targetView: 'concerns',
    actionLabel: 'Check Concerns',
    icon: AlertTriangle,
  },
];

const Demo = () => {
  const [selectedView, setSelectedView] = useState('grid');
  const [showGuide, setShowGuide] = useState(true);
  const [studentData, setStudentData] = useState(() => createDefaultDesks(3));
  const [students, setStudents] = useState(() =>
    sanitizeStudentAssignments(
      createDefaultDesks(3),
      createInitialDemoStudents()
    )
  );
  const [focusedDeskId, setFocusedDeskId] = useState(null);
  const [resetKey, setResetKey] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const spinTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current) {
        window.clearTimeout(spinTimeoutRef.current);
      }
    };
  }, []);

  const handleSetStudentData = useCallback((updater) => {
    setStudentData((prevDesks) => {
      const nextDesks =
        typeof updater === 'function' ? updater(prevDesks) : updater;
      setStudents((prevStudents) =>
        sanitizeStudentAssignments(nextDesks, prevStudents)
      );
      return nextDesks;
    });
  }, []);

  const handleSetStudents = useCallback(
    (updater) => {
      setStudents((prevStudents) => {
        const nextStudents =
          typeof updater === 'function' ? updater(prevStudents) : updater;
        return sanitizeStudentAssignments(studentData, nextStudents);
      });
    },
    [studentData]
  );

  const handleResetDemo = () => {
    const freshDesks = createDefaultDesks(3);
    setStudentData(freshDesks);
    setStudents(
      sanitizeStudentAssignments(freshDesks, createInitialDemoStudents())
    );
    setFocusedDeskId(null);
    setSelectedView('grid');
    setResetKey((prev) => prev + 1);

    setIsSpinning(false);
    if (spinTimeoutRef.current) {
      window.clearTimeout(spinTimeoutRef.current);
    }
    requestAnimationFrame(() => {
      setIsSpinning(true);
      spinTimeoutRef.current = window.setTimeout(() => {
        setIsSpinning(false);
      }, 300);
    });
  };

  const handleResolve = (targetId) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === targetId ||
        student.deskId === targetId ||
        student.deskLabel === targetId
          ? {
              ...student,
              status: student.status === 'alert' ? 'active' : student.status,
              flagged: false,
              concernNote: '',
            }
          : student
      )
    );
  };

  const handleSaveNote = (studentId, newNotes) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === studentId ||
        student.deskId === studentId ||
        student.deskLabel === studentId
          ? {
              ...student,
              notes: newNotes,
              concernNote: student.flagged ? newNotes : student.concernNote,
            }
          : student
      )
    );
  };

  const handleJumpToDesk = (deskId) => {
    setFocusedDeskId(deskId);
    setSelectedView('grid');
  };

  const liveDeskData = useMemo(
    () => buildLiveDeskData(studentData, students),
    [studentData, students]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] text-slate-900">
      <header className="bg-white border-b border-slate-200/90 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              Interactive Sandbox
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setShowGuide((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-700 transition cursor-pointer"
            >
              <span>{showGuide ? 'Hide How It Works' : 'How It Works'}</span>
              {showGuide ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition cursor-pointer active:scale-95"
            >
              <RotateCcw
                className={`w-3.5 h-3.5 text-indigo-300 transition-transform duration-300 ease-out ${
                  isSpinning ? '-rotate-360' : 'rotate-0'
                }`}
              />
              <span>Reset Demo</span>
            </button>
          </div>
        </div>

        {showGuide && (
          <div className="border-t border-slate-100 bg-slate-50/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-1 mb-2 sm:mb-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  How It Works
                </h2>
                <p className="text-[11px] sm:text-xs text-slate-500">
                  Changes run locally in your browser, tap any step to jump straight to that view.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                {HOW_IT_WORKS_STEPS.map((item) => {
                  const Icon = item.icon;
                  const isActiveTab = selectedView === item.targetView;

                  return (
                    <div
                      key={item.step}
                      onClick={() => setSelectedView(item.targetView)}
                      className={`group rounded-xl border p-2.5 sm:p-3.5 transition cursor-pointer flex flex-col justify-between ${
                        isActiveTab
                          ? 'bg-white border-indigo-300 ring-1 ring-indigo-500/15 shadow-2xs'
                          : 'bg-white/90 border-slate-200/80 hover:border-indigo-300 hover:bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                          <span className="text-[10px] sm:text-[11px] font-mono font-bold text-indigo-600 bg-indigo-50 px-1.5 sm:px-2 py-0.5 rounded">
                            Step {item.step}
                          </span>
                          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 group-hover:text-indigo-600 transition" />
                        </div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                          {item.title}
                        </h3>
                        <p className="hidden sm:block text-xs text-slate-600 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <span className="mt-1.5 sm:mt-3 inline-flex items-center text-[11px] font-semibold text-indigo-600 group-hover:underline">
                        {item.actionLabel} →
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      <main key={resetKey} className="flex-1 w-full">
        {selectedView === 'grid' && (
          <Launch
            key={`launch-${resetKey}`}
            studentData={studentData}
            focusedDeskId={focusedDeskId}
            students={students}
            resetKey={resetKey}
          />
        )}
        {selectedView === 'concerns' && (
          <ConcernsFeed
            key={`concerns-${resetKey}`}
            studentData={liveDeskData}
            handleResolve={handleResolve}
            handleSaveNote={handleSaveNote}
            handleJumpToDesk={handleJumpToDesk}
          />
        )}
        {selectedView === 'students' && (
          <StudentRoster
            key={`students-${resetKey}`}
            studentData={studentData}
            setStudentData={handleSetStudentData}
            students={students}
            setStudents={handleSetStudents}
          />
        )}
      </main>
    </div>
  );
};

export default Demo;