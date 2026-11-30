import { ChevronDown, AlertCircle, UserMinus, Check, Flag,} from 'lucide-react';

const getNextStudentId = (existingStudents = []) => {
  const maxNum = existingStudents.reduce((max, student) => {
    const match = /^s-(\d+)$/i.exec(student.id || '');
    if (!match) return max;
    const num = Number(match[1]);
    return Number.isFinite(num) && num > max ? num : max;
  }, 100);

  return `s-${maxNum + 1}`;
};

const EMPTY_STUDENT_FORM = {
  studentName: '',
  avatar: '',
  deskLabel: '',
  assignment: '',
  status: 'idle',
  assignedAt: null,
  flagged: false,
  concernNote: '',
  notes: '',
};

const StudentForm = ({
  studentData,
  students,
  setStudents,
  formData,
  setFormData,
  updateChange,
  selectedStudentId,
  setSelectedStudentId,
}) => {
  const unassignDeskHandle = () => {
    if (selectedStudentId === null) return;

    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === selectedStudentId
          ? { ...student, deskId: '', deskLabel: '', assignedAt: null }
          : student
      )
    );

    setFormData((prevForm) => ({
      ...prevForm,
      deskLabel: '',
      assignedAt: null,
    }));
  };

  const submissionHandle = (e) => {
    e.preventDefault();

    const trimmedName = formData.studentName?.trim();
    if (!trimmedName) return;

    const trimmedAvatar = formData.avatar?.trim().toUpperCase();
    const fallbackInitials = trimmedName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');

    const targetDesk = formData.deskLabel || '';
    const studentId = selectedStudentId ?? getNextStudentId(students);
    const existingStudent = students.find((s) => s.id === studentId);
    const isAlertStatus = (formData.status || 'idle') === 'alert';
    const isFlagged = Boolean(formData.flagged) || isAlertStatus;
    const trimmedConcernNote = formData.concernNote?.trim() || '';
    const trimmedNotes = formData.notes?.trim() || '';

    const nextAssignedAt = targetDesk
      ? typeof existingStudent?.assignedAt === 'number'
        ? existingStudent.assignedAt
        : typeof formData.assignedAt === 'number'
        ? formData.assignedAt
        : Date.now()
      : null;

    const updatedStudent = {
      id: studentId,
      name: trimmedName,
      avatar: trimmedAvatar || fallbackInitials,
      deskId: targetDesk,
      deskLabel: targetDesk,
      assignment: formData.assignment?.trim() || '',
      status: formData.status || 'idle',
      assignedAt: nextAssignedAt,
      flagged: isFlagged,
      concernNote: isFlagged ? trimmedConcernNote : '',
      notes: trimmedNotes,
    };

    setStudents((prevStudents) => {
    
      const clearedStudents = prevStudents.map((student) => {
        if (
          targetDesk &&
          student.deskLabel === targetDesk &&
          student.id !== studentId
        ) {
          return { ...student, deskId: '', deskLabel: '', assignedAt: null };
        }
        return student;
      });

      const exists = clearedStudents.some((s) => s.id === studentId);

      if (exists) {
        return clearedStudents.map((student) =>
          student.id === studentId ? updatedStudent : student
        );
      }

      return [...clearedStudents, updatedStudent];
    });

  
    setSelectedStudentId(null);
    setFormData(EMPTY_STUDENT_FORM);
  };

  const showConcernBox =
    Boolean(formData.flagged) || formData.status === 'alert';

  return (
    <div>
   
      <div className="px-5 py-4 bg-slate-50/70 border-b border-slate-100 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold tracking-tight text-slate-900">
            Student & Desk Assignment
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Assign a student to a workstation or update their live status.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
          {selectedStudentId === null ? 'New Student' : 'Editing'}
        </span>
      </div>

   
      <form onSubmit={submissionHandle} className="p-5 space-y-5">
        
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          <div className="sm:col-span-9">
            <label
              htmlFor="studentName"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              Student Name <span className="text-rose-500">*</span>
            </label>
            <input
              value={formData.studentName}
              onChange={updateChange}
              type="text"
              id="studentName"
              name="studentName"
              placeholder="e.g., Jordan Alvarez"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="avatar"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              Initials
            </label>
            <input
              value={formData.avatar}
              onChange={updateChange}
              type="text"
              id="avatar"
              name="avatar"
              maxLength={4}
              placeholder="Auto"
              title="Enter initials (auto-generates from name if left blank)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm text-center font-bold uppercase tracking-wider text-indigo-700 placeholder:font-medium placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="deskLabel"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Desk Assignment
            </label>
            <span className="text-[11px] font-medium text-slate-400">
              {studentData.length} workstations
            </span>
          </div>

          <div className="relative">
            <select
              value={formData.deskLabel}
              onChange={updateChange}
              id="deskLabel"
              name="deskLabel"
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 pr-10 text-sm font-medium text-slate-800 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
            >
              <option value="">No Desk Assigned</option>
              {studentData.map((desk) => {
                const occupant = students.find(
                  (s) => s.deskLabel === desk.deskLabel
                );
                const isCurrentStudentDesk =
                  selectedStudentId !== null &&
                  occupant?.id === selectedStudentId;
                const isTakenByOther = Boolean(occupant) && !isCurrentStudentDesk;

                let label = `${desk.deskLabel} — Available`;
                if (isCurrentStudentDesk) {
                  label = `${desk.deskLabel} — Current`;
                } else if (isTakenByOther) {
                  label = `${desk.deskLabel} — Occupied by ${occupant.name}`;
                }

                return (
                  <option key={desk.id || desk.deskLabel} value={desk.deskLabel}>
                    {label}
                  </option>
                );
              })}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          </div>

          <div className="mt-2 flex items-start gap-2 rounded-lg bg-amber-50/80 border border-amber-200/70 px-3 py-2 text-xs text-amber-800">
            <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Selecting an occupied desk unassigns the student currently seated there.
            </span>
          </div>
        </div>

       
        <div>
          <label
            htmlFor="assignment"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Current Assignment
          </label>
          <input
            value={formData.assignment}
            onChange={updateChange}
            type="text"
            id="assignment"
            name="assignment"
            placeholder="e.g., Biology Lab 4: Cellular Respiration"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

     
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
            Workstation Status
          </span>
          <div className="grid grid-cols-3 gap-2.5">
            <label className="cursor-pointer">
              <input
                type="radio"
                name="status"
                value="active"
                onChange={updateChange}
                className="peer sr-only"
                checked={formData.status === 'active'}
              />
              <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-600 text-xs font-semibold transition peer-checked:bg-emerald-50 peer-checked:border-emerald-500 peer-checked:text-emerald-800 peer-checked:shadow-2xs hover:bg-slate-100/70">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Active
              </div>
            </label>

            <label className="cursor-pointer">
              <input
                type="radio"
                name="status"
                value="idle"
                onChange={updateChange}
                className="peer sr-only"
                checked={formData.status === 'idle'}
              />
              <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-600 text-xs font-semibold transition peer-checked:bg-slate-50 peer-checked:border-slate-500 peer-checked:text-slate-800 peer-checked:shadow-2xs hover:bg-slate-100/70">
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                Idle
              </div>
            </label>

            <label className="cursor-pointer">
              <input
                type="radio"
                name="status"
                value="alert"
                onChange={updateChange}
                className="peer sr-only"
                checked={formData.status === 'alert'}
              />
              <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-amber-200 bg-slate-50/50 text-slate-600 text-xs font-semibold transition peer-checked:bg-rose-50 peer-checked:border-amber-500 peer-checked:text-amber-800 peer-checked:shadow-2xs hover:bg-amber-100/70">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Alert
              </div>
            </label>
          </div>
        </div>

    
        <div className="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3.5 space-y-3">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-900">
              <Flag className="h-3.5 w-3.5 text-amber-600" />
              Flagged Concern
            </span>
            <input
              type="checkbox"
              name="flagged"
              checked={showConcernBox}
              disabled={formData.status === 'alert'}
              onChange={updateChange}
              className="h-4 w-4 rounded border-amber-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
            />
          </label>

          {showConcernBox && (
            <div>
              <label
                htmlFor="concernNote"
                className="block text-[11px] font-semibold uppercase tracking-wider text-amber-800 mb-1"
              >
                Concern Details (Optional if writing Instructor Notes)
              </label>
              <textarea
                value={formData.concernNote}
                onChange={updateChange}
                id="concernNote"
                name="concernNote"
                rows={2}
                placeholder="Write a specific flagged concern without needing instructor notes..."
                className="w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 resize-y"
              />
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="notes"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Instructor Notes (Optional)
          </label>
          <textarea
            value={formData.notes}
            onChange={updateChange}
            id="notes"
            name="notes"
            rows={3}
            placeholder="Add seating preferences, accommodations, or check-in reminders..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-y"
          />
        </div>

    
        <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
          {selectedStudentId !== null && formData.deskLabel ? (
            <button
              type="button"
              onClick={unassignDeskHandle}
              className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto px-3.5 py-2.5 text-xs font-semibold text-rose-600 bg-rose-50/70 hover:bg-rose-100/80 border border-rose-200/80 rounded-xl transition cursor-pointer"
            >
              <UserMinus className="w-3.5 h-3.5" />
              <span>Unassign Desk</span>
            </button>
          ) : null}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 border border-indigo-700 border-b-[3px] rounded-xl shadow-xs active:translate-y-[1px] active:border-b transition-all cursor-pointer sm:ml-auto"
          >
            <Check className="w-3.5 h-3.5" />
            {selectedStudentId === null ? 'Enroll' : 'Save & Assign'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;