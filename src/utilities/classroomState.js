export const createDefaultDesks = (count = 12) => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const colsPerRow = 3;
  const desks = [];

  for (let i = 0; i < count; i += 1) {
    const rowIndex = Math.floor(i / colsPerRow);
    const colNumber = (i % colsPerRow) + 1;
    const label = `${rows[rowIndex] || 'R'}${colNumber}`;
    desks.push({
      id: label,
      deskLabel: label,
      row: rowIndex + 1,
      col: colNumber,
    });
  }

  return desks;
};


export const formatSessionUptime = (assignedAt, now = Date.now()) => {
  if (!assignedAt || typeof assignedAt !== 'number') {
    return '0m 00s';
  }

  const totalSeconds = Math.max(0, Math.floor((now - assignedAt) / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${String(minutes).padStart(2, '0')}m`;
  }

  return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
};


export const sanitizeStudentAssignments = (desks, students) => {
  const validDeskById = new Map(desks.map((d) => [d.id, d]));
  const validDeskByLabel = new Map(desks.map((d) => [d.deskLabel, d]));
  const claimedDeskIds = new Set();

  return students.map((student) => {
    const matchedDesk =
      (student.deskId && validDeskById.get(student.deskId)) ||
      (student.deskLabel && validDeskByLabel.get(student.deskLabel)) ||
      null;

    if (!matchedDesk || claimedDeskIds.has(matchedDesk.id)) {
      return {
        ...student,
        deskId: '',
        deskLabel: '',
        assignedAt: null,
      };
    }

    claimedDeskIds.add(matchedDesk.id);

    return {
      ...student,
      deskId: matchedDesk.id,
      deskLabel: matchedDesk.deskLabel,
      assignedAt:
        typeof student.assignedAt === 'number'
          ? student.assignedAt
          : Date.now(),
    };
  });
};


export const buildLiveDeskData = (desks, students, now = Date.now()) => {
  const normalizedStudents = sanitizeStudentAssignments(desks, students);
  const occupantByDeskId = new Map(
    normalizedStudents
      .filter((s) => s.deskId)
      .map((s) => [s.deskId, s])
  );

  return desks.map((desk) => {
    const occupant = occupantByDeskId.get(desk.id) || null;

    if (!occupant) {
      return {
        ...desk,
        deskId: desk.id,
        status: 'open',
        flagged: false,
        concernNote: '',
        notes: '',
        uptime: '0m 00s',
        student: null,
      };
    }

    const computedUptime = formatSessionUptime(occupant.assignedAt, now);

    return {
      ...desk,
      ...occupant,
      id: occupant.id,
      deskId: desk.id,
      deskLabel: desk.deskLabel,
      uptime: computedUptime,
      student: {
        ...occupant,
        uptime: computedUptime,
      },
    };
  });
};