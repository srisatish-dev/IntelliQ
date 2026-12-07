import {
  MEDITATION_SESSIONS,
  STUDY_PARTNER_PROFILES,
} from '../data/wellbeingData';

/**
 * Formats seconds as MM:SS for timers and wellness players.
 */
export function formatSecondsClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Computes Mind Dump Box summary counts and group clusters.
 */
export function summarizeMindDump(items) {
  const pendingCount = items.filter((i) => i.lane === 'pending').length;
  const laterCount = items.filter((i) => i.lane === 'later').length;
  const completedCount = items.filter((i) => i.lane === 'completed').length;
  const highPriorityOpenCount = items.filter(
    (i) => i.lane !== 'completed' && i.priority === 'High'
  ).length;

  const groupedMap = items.reduce((acc, item) => {
    const key = item.group || 'General';
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  return {
    total: items.length,
    pendingCount,
    laterCount,
    completedCount,
    highPriorityOpenCount,
    groupedClusters: Object.entries(groupedMap).map(([groupName, groupItems]) => ({
      groupName,
      items: groupItems,
      openCount: groupItems.filter((i) => i.lane !== 'completed').length,
    })),
  };
}

/**
 * Filters study partner candidates by subject/search query and returns sorted matches.
 */
export function filterStudyPartners({ query = '', subject = 'All' } = {}) {
  const normalized = query.trim().toLowerCase();

  return STUDY_PARTNER_PROFILES.filter((partner) => {
    const matchesSubject =
      subject === 'All' ||
      partner.subjects.some((s) => s.toLowerCase().includes(subject.toLowerCase()));
    if (!matchesSubject) return false;

    if (!normalized) return true;
    const haystack = [
      partner.name,
      partner.program,
      partner.currentGoal,
      ...partner.subjects,
      ...partner.interests,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  }).sort((a, b) => b.matchScore - a.matchScore);
}

/**
 * Generates a supportive simulated response from a matched Digital Twin partner.
 */
export function buildCompanionReply({ partnerName, studentMessage }) {
  const firstName = partnerName?.split(' ')[0] || 'Your partner';
  const lower = (studentMessage || '').toLowerCase();

  if (lower.includes('done') || lower.includes('finish') || lower.includes('complete')) {
    return `Awesome milestone! ${firstName} just cheered your progress — keep that steady momentum going.`;
  }
  if (lower.includes('break') || lower.includes('tired') || lower.includes('stuck')) {
    return `Totally okay to pause briefly. ${firstName} says take a deep breath, tackle one tiny piece next, and we've got this.`;
  }
  if (lower.includes('halfway') || lower.includes('focus')) {
    return `Nice focus! ${firstName} is wrapping up their current problem set step right alongside you.`;
  }
  return `Thanks for checking in! ${firstName} is staying locked in on their goals with you for the rest of this block.`;
}

/**
 * Filters meditation sessions by purpose category.
 */
export function filterMeditationSessions(purpose = 'All') {
  if (!purpose || purpose === 'All') return MEDITATION_SESSIONS;
  return MEDITATION_SESSIONS.filter((session) => session.purpose === purpose);
}
