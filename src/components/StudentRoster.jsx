import { useState } from 'react';
import { UserPlus, Search, ArrowUpDown } from 'lucide-react';
import StudentForm from './StudentForm';

const EMPTY_FORM_STATE = {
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

const StudentRoster = ({ studentData, students, setStudents }) => {
  const [searchStudent, setSearchStudent] = useState('');
  const [studentFilter, setStudentFilter] = useState('all');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM_STATE);

  const rowClickHandler = (student) => {
    setSelectedStudentId(student.id);
    setFormData({
      studentName: student.name || '',
      avatar: student.avatar || '',
      deskLabel: student.deskLabel || '',
      assignment: student.assignment || '',
      status: student.status || 'idle',
      assignedAt: typeof student.assignedAt === 'number' ? student.assignedAt : null,
      flagged: Boolean(student.flagged),
      concernNote: student.concernNote || '',
      notes: student.notes || '',
    });
  };

  const addStudentHandler = () => {
    setSelectedStudentId(null);
    setFormData(EMPTY_FORM_STATE);
  };

  const updateChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const totalStudent = students.length;
  const assignedStudent = students.filter((s) => Boolean(s.deskLabel)).length;
  const unassignedStudent = students.filter((s) => !s.deskLabel).length;

  const getFilteredAndSortedStudents = () => {
    const query = searchStudent.trim().toLowerCase();

    const filteredStudents = students.filter((student) => {
      if (studentFilter === 'assigned' && !student.deskLabel) return false;
      if (studentFilter === 'unassigned' && student.deskLabel) return false;

      if (!query) return true;

      const name = (student.name || '').toLowerCase();
      const deskLabel = (student.deskLabel || '').toLowerCase();

      return name.includes(query) || deskLabel.includes(query);
    });

    return [...filteredStudents].sort((a, b) =>
      (a.name || '').localeCompare(b.name || '', undefined, { numeric: true })
    );
  };

  const visibleStudents = getFilteredAndSortedStudents();

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200/80">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Student Roster
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage class enrollment and live desk assignments
            </p>
          </div>

          <div className="relative inline-flex items-center self-start sm:self-auto group">
            <button
              type="button"
              onClick={addStudentHandler}
              aria-label="Add Student"
              className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-sm font-medium text-white border border-slate-950 border-b-[3px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_4px_rgba(15,23,42,0.25)] hover:bg-slate-800 active:translate-y-[2px] active:border-b transition-all duration-100 cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-indigo-300" />
              <span>Add Student</span>
            </button>
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs font-medium text-slate-100 bg-slate-800 rounded-md opacity-0 pointer-events-none transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap shadow-sm">
              Enroll a new student
            </span>
          </div>
        </div>

     
        <div className="flex flex-wrap items-center gap-3 mt-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200/90 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-slate-500" />
            <span>Total Students</span>
            <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-slate-900 font-bold">
              {totalStudent}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200/90 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-cyan-500" />
            <span>Assigned</span>
            <span className="ml-1 rounded-full bg-cyan-50 px-2 py-0.5 text-cyan-700 font-bold">
              {assignedStudent}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200/90 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            <span>Unassigned</span>
            <span className="ml-1 rounded-full bg-rose-50 px-2 py-0.5 text-rose-700 font-bold">
              {unassignedStudent}
            </span>
          </div>
        </div>

       
        <section className="mt-6">
          <div className="grid md:grid-cols-2 gap-6 items-start">
           
            <div className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
            
              <div className="flex flex-col sm:flex-row gap-3 pb-4 border-b border-slate-100">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={searchStudent}
                    onChange={(e) => setSearchStudent(e.target.value)}
                    type="text"
                    placeholder="Search by student name or desk label"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2 pl-10 pr-4 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div className="relative shrink-0">
                  <select
                    value={studentFilter}
                    onChange={(e) => setStudentFilter(e.target.value)}
                    aria-label="Filter students"
                    className="w-full sm:w-auto appearance-none rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 pr-9 text-xs font-medium text-slate-700 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
                  >
                    <option value="all">Filter: All</option>
                    <option value="assigned">Filter: Assigned</option>
                    <option value="unassigned">Filter: Unassigned</option>
                  </select>
                  <ArrowUpDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

             
              <ul className="mt-4 space-y-2.5 max-h-[628px] overflow-y-auto pr-1">
                {visibleStudents.map((student) => {
                  const isAssigned = Boolean(student.deskLabel);
                  const isSelected = selectedStudentId === student.id;

                  return (
                    <li
                      key={student.id}
                      onClick={() => rowClickHandler(student)}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition-all cursor-pointer  ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-500/20'
                          : 'border-slate-200/80 bg-slate-50/40 hover:border-indigo-300 hover:bg-indigo-50/30'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                          {student.avatar || '—'}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900">
                            {student.name}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {isAssigned
                              ? `Desk ${student.deskLabel}`
                              : 'No Desk Assigned'}{' '}
                               - {student.assignment || 'No active assignment'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 border border-slate-200/80">
                          {student.deskLabel || 'Unassigned'}
                        </span>

                        <span
                          title={isAssigned ? 'Assigned' : 'Unassigned'}
                          className={`h-2.5 w-2.5 rounded-full ${
                            isAssigned
                              ? 'bg-cyan-500 ring-4 ring-cyan-500/15'
                              : 'bg-rose-500 ring-4 ring-rose-500/15'
                          }`}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="w-full rounded-2xl bg-white border border-slate-200/80 shadow-2xs overflow-hidden">
              <StudentForm
                studentData={studentData}
                students={students}
                setStudents={setStudents}
                formData={formData}
                setFormData={setFormData}
                updateChange={updateChange}
                selectedStudentId={selectedStudentId}
                setSelectedStudentId={setSelectedStudentId}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StudentRoster;