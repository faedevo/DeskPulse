import ConcernsHeader from './ConcernFeedsHeader';
import ConcernsCard from './ConcernFeedCard';
import { useState, useEffect } from 'react';

const ConcernsFeed = ({
  studentData = [],
  handleResolve,
  handleSaveNote,
  handleJumpToDesk,
}) => {
  const [sortedBy, setSortedBy] = useState('status');
  const [searchQuery, setSearchQuery] = useState('');
  const [now, setNow] = useState(() => Date.now());
  

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);


  const statusPriority = {
    alert: 1,
    idle: 2,
    active: 3,
  };

  const parseUptimeToSeconds = (student, currentTime) => {
    if (typeof student?.assignedAt === 'number') {
      return Math.max(0, Math.floor((currentTime - student.assignedAt) / 1000));
    }

    const uptime = student?.uptime;
    if (typeof uptime === 'number') return uptime;
    if (!uptime || typeof uptime !== 'string') return 0;

    const hoursMatch = uptime.match(/(\d+)\s*h/i);
    const minutesMatch = uptime.match(/(\d+)\s*m/i);
    const secondsMatch = uptime.match(/(\d+)\s*s/i);

    const hours = hoursMatch ? Number(hoursMatch[1]) : 0;
    const minutes = minutesMatch ? Number(minutesMatch[1]) : 0;
    const seconds = secondsMatch ? Number(secondsMatch[1]) : 0;

    return hours * 3600 + minutes * 60 + seconds;
  };

  const activateSorting = (list) => {
    return [...list].sort((a, b) => {
      if (sortedBy === 'status') {
        return (
          (statusPriority[a.student?.status] ?? 99) -
          (statusPriority[b.student?.status] ?? 99)
        );
      }

      if (sortedBy === 'uptime') {
        const aSeconds = parseUptimeToSeconds(a.student, now);
        const bSeconds = parseUptimeToSeconds(b.student, now);
        return bSeconds - aSeconds;
      }

      if (sortedBy === 'desk') {
        return (
          (a.deskLabel || '').localeCompare(b.deskLabel || '', undefined, {
            numeric: true,
          }) || 0
        );
      }

      return 0;
    });
  };

  const activeConcerns = studentData.filter((item) => {
    if (!item.student) return false;
    const isNotActive = item.student.status !== 'active';
    const isFlagged = item.student.flagged === true;
    return isNotActive || isFlagged;
  });

  const cleanedQuery = searchQuery.trim().toLowerCase();

  const filteredConcerns = activeConcerns.filter((opt) => {
    if (!cleanedQuery) return true;

    const name = (opt.student?.name || '').toLowerCase();
    const desk = (opt.deskLabel || '').toLowerCase();
    const assignment = (opt.student?.assignment || '').toLowerCase();
    const notes = (opt.student?.notes || '').toLowerCase();
    const concernNote = (opt.student?.concernNote || '').toLowerCase();

    return (
      name.includes(cleanedQuery) ||
      desk.includes(cleanedQuery) ||
      assignment.includes(cleanedQuery) ||
      notes.includes(cleanedQuery) ||
      concernNote.includes(cleanedQuery)
    );
  });

  const sortedConcerns = activateSorting(filteredConcerns);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
      <ConcernsHeader
        studentData={studentData}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {activeConcerns.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <h2 className="text-slate-400 italic">No Alert or Idle State</h2>
        </div>
      ) : sortedConcerns.length === 0 ? (
        <p className="text-slate-400 flex justify-center italic mt-20">
          No matching concerns found.
        </p>
      ) : (
        sortedConcerns.map((item) => (
          <ConcernsCard
            key={item.id || item.deskLabel}
            deskLabel={item.deskLabel}
            student={item.student}
            now={now}
            handleResolve={handleResolve}
            handleSaveNote={handleSaveNote}
            handleJumpToDesk={handleJumpToDesk}
            sortedBy={sortedBy}
            setSortedBy={setSortedBy}
          />
        ))
      )}
    </div>
  );
};

export default ConcernsFeed;