import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_MIND_DUMP_ITEMS,
  INITIAL_MY_STUDY_GOALS,
  INITIAL_STUDY_INVITATIONS,
  STUDY_PARTNER_PROFILES,
} from '../data/wellbeingData';
import { summarizeMindDump } from '../services/wellbeingService';

const STORAGE_KEY = 'intelliq-wellbeing-v1';

const WellbeingContext = createContext(null);

function loadPersistedState() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function WellbeingProvider({ children }) {
  const persisted = useMemo(() => loadPersistedState(), []);

  // Feature 11: Mind Dump Box
  const [mindDumpItems, setMindDumpItems] = useState(
    () => persisted?.mindDumpItems || INITIAL_MIND_DUMP_ITEMS
  );

  // Feature 12: Digital Twin Study Companion
  const [studyFocusTitle, setStudyFocusTitle] = useState(
    () => persisted?.studyFocusTitle || 'Eigenvalues Quiz & ML Chain Rule Notes'
  );
  const [invitations, setInvitations] = useState(
    () => persisted?.invitations || INITIAL_STUDY_INVITATIONS
  );
  const [matchedPartnerId, setMatchedPartnerId] = useState(
    () => persisted?.matchedPartnerId || null
  );
  const [myStudyGoals, setMyStudyGoals] = useState(
    () => persisted?.myStudyGoals || INITIAL_MY_STUDY_GOALS
  );
  const [partnerGoalStatus, setPartnerGoalStatus] = useState(
    () => persisted?.partnerGoalStatus || {}
  );
  const [companionSessionsCompleted, setCompanionSessionsCompleted] = useState(
    () => persisted?.companionSessionsCompleted ?? 1
  );

  // Feature 13: Stress Relief & Relaxation
  const [wellnessStats, setWellnessStats] = useState(
    () =>
      persisted?.wellnessStats || {
        breathingSessions: 1,
        meditationsCompleted: 1,
        completedRelaxationIds: [],
        totalMindfulMinutes: 5,
      }
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mindDumpItems,
          studyFocusTitle,
          invitations,
          matchedPartnerId,
          myStudyGoals,
          partnerGoalStatus,
          companionSessionsCompleted,
          wellnessStats,
        })
      );
    } catch {
      // Ignore storage quota errors in restricted contexts
    }
  }, [
    mindDumpItems,
    studyFocusTitle,
    invitations,
    matchedPartnerId,
    myStudyGoals,
    partnerGoalStatus,
    companionSessionsCompleted,
    wellnessStats,
  ]);

  const mindDumpSummary = useMemo(
    () => summarizeMindDump(mindDumpItems),
    [mindDumpItems]
  );

  const matchedPartner = useMemo(
    () =>
      STUDY_PARTNER_PROFILES.find((p) => p.id === matchedPartnerId) || null,
    [matchedPartnerId]
  );

  // Mind Dump Actions
  const addMindDumpItem = ({
    title,
    description = '',
    category = 'Thought',
    priority = 'Medium',
    lane = 'pending',
    group = 'Exam Prep',
  }) => {
    const trimmed = title.trim();
    if (!trimmed) return null;

    const newItem = {
      id: `md-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: trimmed,
      description: description.trim(),
      category,
      priority,
      lane,
      group: group || 'General',
      createdAt: 'Just now',
    };

    setMindDumpItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateMindDumpItem = (id, patch) => {
    setMindDumpItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const deleteMindDumpItem = (id) => {
    setMindDumpItems((prev) => prev.filter((item) => item.id !== id));
  };

  const moveMindDumpItem = (id, targetLane, targetItemId = null) => {
    setMindDumpItems((prev) => {
      const moving = prev.find((i) => i.id === id);
      if (!moving) return prev;

      const updatedMoving = { ...moving, lane: targetLane };
      const without = prev.filter((i) => i.id !== id);

      if (!targetItemId || targetItemId === id) {
        return [updatedMoving, ...without];
      }

      const targetIndex = without.findIndex((i) => i.id === targetItemId);
      if (targetIndex === -1) return [updatedMoving, ...without];

      const copy = [...without];
      copy.splice(targetIndex, 0, updatedMoving);
      return copy;
    });
  };

  const clearCompletedMindDump = () => {
    setMindDumpItems((prev) => prev.filter((item) => item.lane !== 'completed'));
  };

  // Study Companion Actions
  const pairWithPartner = (partnerId) => {
    setMatchedPartnerId(partnerId);
    setInvitations((prev) => prev.filter((inv) => inv.partnerId !== partnerId));
  };

  const acceptInvitation = (invitation) => {
    pairWithPartner(invitation.partnerId);
  };

  const declineInvitation = (invitationId) => {
    setInvitations((prev) => prev.filter((inv) => inv.id !== invitationId));
  };

  const leaveStudyRoom = () => {
    setMatchedPartnerId(null);
  };

  const addMyStudyGoal = (title) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setMyStudyGoals((prev) => [
      ...prev,
      { id: `mg-${Date.now()}`, title: trimmed, completed: false },
    ]);
  };

  const toggleMyStudyGoal = (goalId) => {
    setMyStudyGoals((prev) =>
      prev.map((g) => (g.id === goalId ? { ...g, completed: !g.completed } : g))
    );
  };

  const togglePartnerGoalSimulated = (goalId, fallbackDone) => {
    setPartnerGoalStatus((prev) => ({
      ...prev,
      [goalId]: prev[goalId] !== undefined ? !prev[goalId] : !fallbackDone,
    }));
  };

  const recordCompanionSessionComplete = () => {
    setCompanionSessionsCompleted((prev) => prev + 1);
  };

  // Stress Relief Actions
  const recordBreathingCompletion = (minutes = 2) => {
    setWellnessStats((prev) => ({
      ...prev,
      breathingSessions: prev.breathingSessions + 1,
      totalMindfulMinutes: prev.totalMindfulMinutes + Math.max(1, minutes),
    }));
  };

  const recordMeditationCompletion = (minutes = 3) => {
    setWellnessStats((prev) => ({
      ...prev,
      meditationsCompleted: prev.meditationsCompleted + 1,
      totalMindfulMinutes: prev.totalMindfulMinutes + Math.max(1, minutes),
    }));
  };

  const toggleRelaxationActivityComplete = (activityId, estimatedMinutes = 2) => {
    setWellnessStats((prev) => {
      const exists = prev.completedRelaxationIds.includes(activityId);
      return {
        ...prev,
        completedRelaxationIds: exists
          ? prev.completedRelaxationIds.filter((id) => id !== activityId)
          : [...prev.completedRelaxationIds, activityId],
        totalMindfulMinutes: exists
          ? prev.totalMindfulMinutes
          : prev.totalMindfulMinutes + estimatedMinutes,
      };
    });
  };

  const value = {
    // Mind Dump
    mindDumpItems,
    mindDumpSummary,
    addMindDumpItem,
    updateMindDumpItem,
    deleteMindDumpItem,
    moveMindDumpItem,
    clearCompletedMindDump,

    // Study Companion
    studyFocusTitle,
    setStudyFocusTitle,
    invitations,
    matchedPartner,
    myStudyGoals,
    partnerGoalStatus,
    companionSessionsCompleted,
    pairWithPartner,
    acceptInvitation,
    declineInvitation,
    leaveStudyRoom,
    addMyStudyGoal,
    toggleMyStudyGoal,
    togglePartnerGoalSimulated,
    recordCompanionSessionComplete,

    // Stress Relief
    wellnessStats,
    recordBreathingCompletion,
    recordMeditationCompletion,
    toggleRelaxationActivityComplete,
  };

  return (
    <WellbeingContext.Provider value={value}>
      {children}
    </WellbeingContext.Provider>
  );
}

export function useWellbeing() {
  const ctx = useContext(WellbeingContext);
  if (!ctx) {
    throw new Error('useWellbeing must be used within a WellbeingProvider');
  }
  return ctx;
}
