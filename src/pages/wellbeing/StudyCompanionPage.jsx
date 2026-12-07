import { useMemo, useState } from 'react';
import {
  Users,
  UserPlus,
  Check,
  X,
  Clock,
  Sparkles,
  Inbox,
  Search,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  FieldLabel,
  MetricCard,
  PageHeader,
  ProgressRing,
  SelectField,
  TextInput,
} from '../../components/ui';
import { VirtualStudyRoom } from '../../components/wellbeing/VirtualStudyRoom';
import { useWellbeing } from '../../context/WellbeingContext';
import { findRouteMeta } from '../../data/navigation';
import { STUDY_PARTNER_PROFILES } from '../../data/wellbeingData';
import { filterStudyPartners } from '../../services/wellbeingService';

const PARTNER_SUBJECT_FILTERS = [
  'All',
  'Linear Algebra',
  'Machine Learning',
  'Algorithms',
  'Operating Systems',
  'Databases',
];

export function StudyCompanionPage() {
  const routeMeta = findRouteMeta('/study-companion');
  const {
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
  } = useWellbeing();

  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');

  const filteredPartners = useMemo(
    () => filterStudyPartners({ query: searchQuery, subject: subjectFilter }),
    [searchQuery, subjectFilter]
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          <Button to="/mind-dump" variant="secondary" size="sm">
            <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open Mind Dump</span>
          </Button>
        }
      />

      {/* Top Status KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          label="Companion Status"
          value={matchedPartner ? 'Matched' : 'Available'}
          badge={matchedPartner ? matchedPartner.name : `${STUDY_PARTNER_PROFILES.length} online peers`}
          badgeTone={matchedPartner ? 'success' : 'accent'}
          icon={Users}
          caption="Virtual co-study partner for quiet accountability"
        />
        <MetricCard
          label="Pending Invites"
          value={`${invitations.length}`}
          badge={invitations.length > 0 ? 'Respond' : 'Up to date'}
          badgeTone={invitations.length > 0 ? 'warning' : 'neutral'}
          icon={UserPlus}
          caption="Incoming study buddy invitations"
        />
        <MetricCard
          label="Co-Study Sprints"
          value={`${companionSessionsCompleted}`}
          badge="Completed"
          badgeTone="accent"
          icon={Clock}
          caption="Accountability blocks finished cleanly"
        />
      </div>

      {/* Your Study Focus Setter */}
      <Card variant="tint" className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex-1 min-w-0">
          <FieldLabel
            label="Your Current Study Goal / Focus for Co-Studying"
            hint="Shared with your study companion"
          >
            <TextInput
              id="my-study-focus-input"
              value={studyFocusTitle}
              onChange={(e) => setStudyFocusTitle(e.target.value)}
              placeholder="e.g. Complete Linear Algebra problem set 3..."
            />
          </FieldLabel>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Badge tone="accent">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            Shared Co-Working Mode
          </Badge>
        </div>
      </Card>

      {/* Either Virtual Co-Study Room (when paired) OR Matching & Invitations Lobby */}
      {matchedPartner ? (
        <VirtualStudyRoom
          partner={matchedPartner}
          studyFocusTitle={studyFocusTitle}
          myGoals={myStudyGoals}
          partnerGoalStatus={partnerGoalStatus}
          sessionsCompleted={companionSessionsCompleted}
          onAddGoal={addMyStudyGoal}
          onToggleMyGoal={toggleMyStudyGoal}
          onTogglePartnerGoal={togglePartnerGoalSimulated}
          onFinishSessionRecord={recordCompanionSessionComplete}
          onLeaveRoom={leaveStudyRoom}
        />
      ) : (
        <div className="flex flex-col gap-6">
          {/* Incoming Invitations */}
          {invitations.length > 0 ? (
            <section aria-label="Study partner invitations" className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-text-primary">
                  Incoming Study Invitations
                </h2>
                <Badge tone="warning">{invitations.length} pending</Badge>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {invitations.map((invite) => {
                  const sender = STUDY_PARTNER_PROFILES.find(
                    (p) => p.id === invite.partnerId
                  );
                  if (!sender) return null;

                  return (
                    <Card key={invite.id} variant="accent" className="flex flex-col justify-between gap-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full iq-card-gradient text-white text-xs font-bold flex items-center justify-center shrink-0">
                            {sender.initials}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-display text-sm font-bold text-text-primary">
                                {sender.name}
                              </h3>
                              <Badge tone="accent">{sender.matchScore}% match</Badge>
                            </div>
                            <p className="text-[11px] text-text-muted">
                              {sender.program} • Sent {invite.sentAt}
                            </p>
                          </div>
                        </div>

                        <Badge tone="neutral">{invite.proposedDuration}m sprint</Badge>
                      </div>

                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        &ldquo;{invite.message}&rdquo;
                      </p>

                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-border-subtle">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => declineInvitation(invite.id)}
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Decline</span>
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => acceptInvitation(invite)}
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Accept &amp; Enter Room</span>
                        </Button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>
          ) : null}

          {/* Available Study Partner Directory */}
          <section aria-label="Find a study companion" className="flex flex-col gap-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold text-text-primary">
                  Match with a Study Companion
                </h2>
                <p className="text-xs text-text-secondary mt-0.5">
                  Pair with a student studying related subjects to enter a shared co-study room.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search
                    className="w-3.5 h-3.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <TextInput
                    id="partner-search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search peer or topic..."
                    aria-label="Search study partners"
                    className="!pl-8 !w-48"
                  />
                </div>
                <SelectField
                  aria-label="Filter partners by subject"
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="!w-44"
                >
                  {PARTNER_SUBJECT_FILTERS.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj === 'All' ? 'All Subjects' : subj}
                    </option>
                  ))}
                </SelectField>
              </div>
            </div>

            {filteredPartners.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No matching study partners right now"
                description="Try clearing the subject filter or search query to see all online peers."
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredPartners.map((partner) => (
                  <Card
                    key={partner.id}
                    variant="interactive"
                    className="flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-2xl bg-accent-tint border border-accent-primary/30 text-accent-tint-text text-sm font-bold flex items-center justify-center shrink-0">
                          {partner.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-display text-base font-bold text-text-primary truncate">
                              {partner.name}
                            </h3>
                            <Badge tone="success">{partner.availability}</Badge>
                          </div>
                          <p className="text-xs text-text-muted mt-0.5 truncate">
                            {partner.program}
                          </p>
                        </div>
                      </div>

                      <ProgressRing
                        value={partner.matchScore}
                        size={48}
                        strokeWidth={4.5}
                        tone="accent"
                      />
                    </div>

                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {partner.bio}
                    </p>

                    <div className="p-3 rounded-2xl bg-surface-subtle border border-border-subtle flex flex-col gap-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                        Current Session Goal
                      </span>
                      <span className="text-xs font-semibold text-text-primary">
                        {partner.currentGoal}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {partner.subjects.map((subj) => (
                          <Badge key={subj} tone="accent">
                            {subj}
                          </Badge>
                        ))}
                        {partner.interests.slice(0, 2).map((interest) => (
                          <Badge key={interest} tone="neutral">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-border-subtle">
                      <span className="text-xs text-text-muted">
                        Style: <strong className="text-text-secondary">{partner.sessionStyle}</strong>
                      </span>

                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => pairWithPartner(partner.id)}
                      >
                        <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pair &amp; Study</span>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
