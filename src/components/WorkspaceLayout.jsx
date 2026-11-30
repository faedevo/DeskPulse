import { useState, useEffect, useRef } from 'react';
import { Link, Outlet } from 'react-router-dom';
import {
  LayoutGrid,
  AlertTriangle,
  Users,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Check,
} from 'lucide-react';

const options = [
  { id: 'grid', label: 'Grid Layout', icon: LayoutGrid },
  { id: 'concerns', label: 'Concerns Feed', icon: AlertTriangle },
  { id: 'students', label: 'Student Roster', icon: Users },
];

const WorkspaceLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedView, setSelectedView] = useState('grid');
  const [resetSignal, setResetSignal] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const dropdownRef = useRef(null);
  const spinTimeoutRef = useRef(null);

  const currentSelection =
    options.find((opt) => opt.id === selectedView) || options[0];
  const CurrentIcon = currentSelection.icon;

  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current) {
        window.clearTimeout(spinTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsidePress = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsidePress);
    document.addEventListener('touchstart', handleOutsidePress);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsidePress);
      document.removeEventListener('touchstart', handleOutsidePress);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleHeaderReset = () => {
    setSelectedView('grid');
    setIsOpen(false);
    setResetSignal((prev) => prev + 1);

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

  return (
    <div className="flex flex-col min-h-screen md:h-screen antialiased bg-slate-50 text-slate-900 selection:bg-indigo-500/30">
      <header className="bg-[#C6C5B5] sticky top-0 left-0 right-0 z-50 border-b border-black/5 shadow-[0_2px_8px_-3px_rgba(0,0,0,0.08)]">
        <nav className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2.5 px-4 sm:px-6 py-3 sm:py-0 sm:h-16 max-w-7xl mx-auto w-full">
          <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto sm:gap-5">
            <Link
              to="/"
              className="group transition-transform duration-200 active:scale-95"
            >
              <div className="flex items-center gap-2.5">
                <div className="grid grid-cols-2 gap-0.5 w-6 h-6 p-1 bg-slate-900 rounded-md shadow-sm group-hover:bg-slate-800 transition-colors shrink-0">
                  <div className="bg-indigo-400 rounded-xs"></div>
                  <div className="bg-slate-700 rounded-xs"></div>
                  <div className="bg-slate-700 rounded-xs"></div>
                  <div className="bg-indigo-400 rounded-xs"></div>
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900">
                  Desk
                  <span className="text-indigo-600">
                    Pulse
                  </span>
                </span>
              </div>
            </Link>

            <div
              className="hidden sm:block h-5 w-px bg-slate-900/15"
              aria-hidden="true"
            />

            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-xs font-semibold text-slate-800 bg-white/40 border border-white/60 shadow-xs backdrop-blur-xs whitespace-nowrap">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
              </div>
              <span className="tracking-wide">Period 2</span>
            </div>
          </div>

          <div className="self-center sm:self-auto flex items-center justify-center gap-2 sm:gap-3 bg-white/40 p-1 rounded-xl border border-white/60 shadow-xs backdrop-blur-md">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                onClick={() => setIsOpen((prev) => !prev)}
                className={`flex items-center gap-2 pl-3 sm:pl-3.5 pr-2.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer select-none border ${
                  isOpen
                    ? 'bg-white text-slate-900 shadow-sm border-slate-200'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-white/50 border-transparent'
                }`}
              >
                <CurrentIcon className="w-3.5 h-3.5 text-indigo-600 sm:hidden shrink-0" />
                <span className="whitespace-nowrap">
                  <span className="hidden md:inline">Grid Configuration: </span>
                  <span className="text-indigo-600 normal-case font-semibold sm:font-medium">
                    {currentSelection.label}
                  </span>
                </span>
                {isOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 text-slate-500 transition-transform duration-200 shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 transition-transform duration-200 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div
                  role="listbox"
                  className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 mt-2 w-56 origin-top sm:origin-top-right rounded-xl bg-white p-1.5 shadow-lg border border-slate-200/80 z-50"
                >
                  <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Select Layout view
                  </div>
                  <div className="my-1 h-px bg-slate-100" />
                  {options.map((option) => {
                    const IconComponent = option.icon;
                    const isSelected = selectedView === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setSelectedView(option.id);
                          setIsOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-2 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-50 text-indigo-700 font-semibold'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`opacity-80 ${
                              isSelected ? 'text-indigo-600' : 'text-slate-400'
                            }`}
                          >
                            <IconComponent className="w-4 h-4" />
                          </span>
                          <span>{option.label}</span>
                        </div>
                        {isSelected && (
                          <Check className="w-4 h-4 text-indigo-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="h-4 w-px bg-slate-900/15" aria-hidden="true" />

            <button
              type="button"
              onClick={handleHeaderReset}
              aria-label="Reset View"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-slate-900 bg-transparent hover:bg-white/50 rounded-lg transition-all duration-150 cursor-pointer active:scale-95 shrink-0"
            >
              <RotateCcw
                className={`w-3.5 h-3.5 opacity-80 shrink-0 transition-transform duration-300 ease-out ${
                  isSpinning ? '-rotate-360' : 'rotate-0'
                }`}
              />
              <span>Reset View</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1 overflow-y-auto md:overflow-hidden bg-slate-50">
        <Outlet context={{ selectedView, setSelectedView, resetSignal }} />
      </main>
    </div>
  );
};

export default WorkspaceLayout;