import { useMemo, useState } from 'react';
import { Send, RotateCcw } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  PageHeader,
  SelectField,
  TextInput,
} from '../../components/ui';
import { TutorSessionSidebar } from '../../components/tutor/TutorSessionSidebar';
import { TutorMessageList } from '../../components/tutor/TutorMessageList';
import { findRouteMeta } from '../../data/navigation';
import {
  INITIAL_TUTOR_SESSIONS,
  SUGGESTED_QUESTIONS,
  TUTOR_SUBJECTS,
} from '../../data/tutorData';
import { generateTutorReply } from '../../services/tutorService';

function deriveSessionTitle(questionText, topic) {
  if (topic && topic.trim()) return topic.trim();
  const cleaned = questionText.trim().replace(/\?+$/, '');
  return cleaned.length > 38 ? `${cleaned.slice(0, 38)}...` : cleaned;
}

export function PersonalTutorPage() {
  const routeMeta = findRouteMeta('/tutor');

  const [sessions, setSessions] = useState(INITIAL_TUTOR_SESSIONS);
  const [activeSessionId, setActiveSessionId] = useState(INITIAL_TUTOR_SESSIONS[0].id);
  const [inputValue, setInputValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) || sessions[0],
    [sessions, activeSessionId]
  );

  const subjectEntry = useMemo(
    () =>
      TUTOR_SUBJECTS.find((s) => s.label === activeSession.subject) ||
      TUTOR_SUBJECTS[0],
    [activeSession.subject]
  );

  const starterQuestions = useMemo(() => {
    return SUGGESTED_QUESTIONS[activeSession.subject] || SUGGESTED_QUESTIONS.general;
  }, [activeSession.subject]);

  const updateActiveSessionMeta = (patch) => {
    setSessions((prev) =>
      prev.map((session) =>
        session.id === activeSession.id ? { ...session, ...patch } : session
      )
    );
  };

  const handleNewConversation = () => {
    if (isGenerating) return;
    const existingEmpty = sessions.find((s) => s.messages.length === 0);
    if (existingEmpty) {
      setActiveSessionId(existingEmpty.id);
      setInputValue('');
      return;
    }

    const newSession = {
      id: `session-${Date.now()}`,
      title: 'New Conversation',
      subject: 'Any Subject',
      topic: '',
      updatedAt: 'Active',
      messages: [],
    };

    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setInputValue('');
  };

  const handleSelectSession = (sessionId) => {
    if (isGenerating) return;
    setActiveSessionId(sessionId);
  };

  const submitQuestion = async ({
    questionText,
    subjectOverride,
    topicOverride,
    mode = 'standard',
  }) => {
    const trimmed = questionText.trim();
    if (!trimmed || isGenerating) return;

    const targetSessionId = activeSession.id;
    const effectiveSubject = subjectOverride ?? activeSession.subject;
    const effectiveTopic = topicOverride ?? activeSession.topic;
    const priorHistory = activeSession.messages;

    const studentMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'student',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    setInputValue('');
    setIsGenerating(true);

    setSessions((prev) =>
      prev.map((session) => {
        if (session.id !== targetSessionId) return session;
        const isFirstMessage = session.messages.length === 0;
        return {
          ...session,
          subject: effectiveSubject,
          topic: effectiveTopic,
          title: isFirstMessage
            ? deriveSessionTitle(trimmed, effectiveTopic)
            : session.title,
          updatedAt: 'Just now',
          messages: [...session.messages, studentMessage],
        };
      })
    );

    try {
      const reply = await generateTutorReply({
        question: trimmed,
        subject: effectiveSubject,
        topic: effectiveTopic,
        history: [...priorHistory, studentMessage],
        mode,
      });

      setSessions((prev) =>
        prev.map((session) =>
          session.id === targetSessionId
            ? {
                ...session,
                updatedAt: 'Just now',
                messages: [...session.messages, reply],
              }
            : session
        )
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    submitQuestion({ questionText: inputValue });
  };

  const handleSelectStarter = (starter) => {
    submitQuestion({
      questionText: starter.question,
      subjectOverride: starter.subject,
      topicOverride: starter.topic,
    });
  };

  const handleRequestSimpler = (tutorMessage) => {
    const label = tutorMessage.topic || tutorMessage.explanation?.heading || 'the last explanation';
    submitQuestion({
      questionText: `Could you explain ${label} more simply with an intuitive example?`,
      mode: 'simpler',
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={handleNewConversation}
            disabled={isGenerating}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>New Conversation</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Session History */}
        <TutorSessionSidebar
          sessions={sessions}
          activeSessionId={activeSession.id}
          onSelectSession={handleSelectSession}
          onNewConversation={handleNewConversation}
          disabled={isGenerating}
        />

        {/* Chat Workspace */}
        <Card
          padding="p-0"
          className="lg:col-span-9 flex flex-col justify-between min-h-[540px] lg:h-[calc(100vh-14.5rem)] overflow-hidden"
        >
          {/* Context Bar (Subject + Optional Topic) */}
          <div className="px-4 py-3 bg-surface-subtle border-b border-border-subtle flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
              <div className="flex items-center gap-2 min-w-[210px] flex-1 sm:flex-initial">
                <label
                  htmlFor="tutor-subject"
                  className="text-xs font-semibold text-text-secondary shrink-0"
                >
                  Subject
                </label>
                <SelectField
                  id="tutor-subject"
                  value={activeSession.subject}
                  disabled={isGenerating}
                  onChange={(e) =>
                    updateActiveSessionMeta({ subject: e.target.value })
                  }
                  className="py-1.5 text-xs"
                >
                  {TUTOR_SUBJECTS.map((subj) => (
                    <option key={subj.id} value={subj.label}>
                      {subj.label}
                    </option>
                  ))}
                </SelectField>
              </div>

              <div className="flex items-center gap-2 min-w-[200px] flex-1 sm:max-w-xs">
                <label
                  htmlFor="tutor-topic"
                  className="text-xs font-semibold text-text-secondary shrink-0"
                >
                  Topic
                </label>
                <TextInput
                  id="tutor-topic"
                  list="tutor-topic-options"
                  value={activeSession.topic}
                  disabled={isGenerating}
                  placeholder="Optional topic (e.g. Eigenvalues)"
                  onChange={(e) =>
                    updateActiveSessionMeta({ topic: e.target.value })
                  }
                  className="py-1.5 text-xs"
                />
                <datalist id="tutor-topic-options">
                  {subjectEntry.topics.map((topicName) => (
                    <option key={topicName} value={topicName} />
                  ))}
                </datalist>
              </div>
            </div>

            <Badge tone="accent" className="shrink-0">
              {activeSession.messages.length > 0
                ? `${Math.ceil(activeSession.messages.length / 2)} turn${
                    Math.ceil(activeSession.messages.length / 2) === 1 ? '' : 's'
                  }`
                : 'Ready'}
            </Badge>
          </div>

          {/* Messages / Starter Prompts */}
          <TutorMessageList
            messages={activeSession.messages}
            suggestedQuestions={starterQuestions}
            selectedSubject={activeSession.subject}
            isGenerating={isGenerating}
            onSelectStarter={handleSelectStarter}
            onRequestSimpler={handleRequestSimpler}
            onSelectFollowUp={(prompt) => submitQuestion({ questionText: prompt })}
          />

          {/* Message Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3.5 sm:p-4 bg-surface border-t border-border-subtle flex items-center gap-2.5"
          >
            <TextInput
              id="tutor-question-input"
              type="text"
              value={inputValue}
              disabled={isGenerating}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                activeSession.topic
                  ? `Ask a question or follow-up about ${activeSession.topic}...`
                  : 'Ask an academic question or request a simpler explanation...'
              }
              aria-label="Ask AI Personal Tutor"
              className="flex-1"
            />
            <Button
              type="submit"
              variant="primary"
              disabled={isGenerating || !inputValue.trim()}
            >
              <span>Ask Tutor</span>
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
