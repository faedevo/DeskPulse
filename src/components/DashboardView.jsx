import { useState, useEffect, useCallback, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import Launch from '../pages/Launch';
import ConcernsFeed from './ConcernFeed';
import StudentRoster from './StudentRoster';
import { createDefaultDesks, sanitizeStudentAssignments, buildLiveDeskData,} from '../utilities/classroomState';

const LIVE_STORAGE_KEYS = {
  DESKS: 'deskpulse:live:v1:desks',
  STUDENTS: 'deskpulse:live:v1:students',
};

const readLiveStorage = (key, fallbackFn) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallbackFn();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallbackFn();
  } catch {
    return fallbackFn();
  }
};

const DashboardView = () => {
  const { selectedView, setSelectedView, resetSignal = 0 } = useOutletContext();

  const [studentData, setStudentData] = useState(() =>
    readLiveStorage(LIVE_STORAGE_KEYS.DESKS, () => createDefaultDesks(12))
  );

  const [students, setStudents] = useState(() => {
    const initialDesks = readLiveStorage(LIVE_STORAGE_KEYS.DESKS, () =>
      createDefaultDesks(12)
    );
    
    const storedStudents = readLiveStorage(
      LIVE_STORAGE_KEYS.STUDENTS,
      () => []
    );
    return sanitizeStudentAssignments(initialDesks, storedStudents);
  });

  const [focusedDeskId, setFocusedDeskId] = useState(null);
  const [resetKey, setResetKey] = useState(0);

 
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

  useEffect(() => {
    try {
      window.localStorage.setItem(
        LIVE_STORAGE_KEYS.DESKS,
        JSON.stringify(studentData)
      );
    } catch {
     
    }
  }, [studentData]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        LIVE_STORAGE_KEYS.STUDENTS,
        JSON.stringify(students)
      );
    } catch {
      
    }
  }, [students]);

  const handleReset = useCallback(() => {
    const freshDesks = createDefaultDesks(12);
    setStudentData(freshDesks);
    setStudents([]);
    setFocusedDeskId(null);
    setResetKey((prev) => prev + 1);

    try {
      window.localStorage.removeItem(LIVE_STORAGE_KEYS.DESKS);
      window.localStorage.removeItem(LIVE_STORAGE_KEYS.STUDENTS);
    } catch {
      
    }
  }, []);

  useEffect(() => {
    if (resetSignal > 0) {
      handleReset();
    }
  }, [resetSignal, handleReset]);

  const handleResolve = useCallback((targetId) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === targetId || s.deskId === targetId || s.deskLabel === targetId
          ? {
              ...s,
              status: s.status === 'alert' ? 'active' : s.status,
              flagged: false,
              concernNote: '',
            }
          : s
      )
    );
  }, []);

  const handleSaveNote = useCallback((studentId, newNotes) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId ||
        s.deskId === studentId ||
        s.deskLabel === studentId
          ? {
              ...s,
              notes: newNotes,
              concernNote: s.flagged ? newNotes : s.concernNote,
            }
          : s
      )
    );
  }, []);

  const handleJumpToDesk = useCallback(
    (deskId) => {
      setFocusedDeskId(deskId);
      setSelectedView('grid');
    },
    [setSelectedView]
  );

  const liveDeskData = useMemo(
    () => buildLiveDeskData(studentData, students),
    [studentData, students]
  );

  return (
    <div className="h-full w-full">
      {selectedView === 'grid' && (
        <Launch
          key={resetKey}
          studentData={studentData}
          students={students}
          focusedDeskId={focusedDeskId}
          resetKey={resetKey}
          onReset={handleReset}
        />
      )}
      {selectedView === 'concerns' && (
        <ConcernsFeed
          studentData={liveDeskData}
          handleResolve={handleResolve}
          handleSaveNote={handleSaveNote}
          handleJumpToDesk={handleJumpToDesk}
        />
      )}
      {selectedView === 'students' && (
        <StudentRoster
          studentData={studentData}
          setStudentData={handleSetStudentData}
          students={students}
          setStudents={handleSetStudents}
        />
      )}
    </div>
  );
};

export default DashboardView;