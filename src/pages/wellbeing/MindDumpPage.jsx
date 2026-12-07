import { useMemo, useState } from 'react';
import {
  Inbox,
  Clock3,
  CheckCircle2,
  Flame,
  Plus,
  Layers,
  Trash2,
  Wind,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  FieldLabel,
  MetricCard,
  Modal,
  PageHeader,
  SelectField,
  Tabs,
  TextArea,
  TextInput,
} from '../../components/ui';
import { MindDumpCard } from '../../components/wellbeing/MindDumpCard';
import { useWellbeing } from '../../context/WellbeingContext';
import { findRouteMeta } from '../../data/navigation';
import {
  MIND_DUMP_CATEGORIES,
  MIND_DUMP_GROUPS,
  MIND_DUMP_LANES,
  MIND_DUMP_PRIORITIES,
} from '../../data/wellbeingData';

const NEXT_PRIORITY = {
  High: 'Medium',
  Medium: 'Low',
  Low: 'High',
};

export function MindDumpPage() {
  const routeMeta = findRouteMeta('/mind-dump');
  const {
    mindDumpItems,
    mindDumpSummary,
    addMindDumpItem,
    updateMindDumpItem,
    deleteMindDumpItem,
    moveMindDumpItem,
    clearCompletedMindDump,
  } = useWellbeing();

  // Quick-capture form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showNotesField, setShowNotesField] = useState(false);
  const [category, setCategory] = useState('Thought');
  const [priority, setPriority] = useState('Medium');
  const [group, setGroup] = useState('Exam Prep');
  const [captureLane, setCaptureLane] = useState('pending');

  // Filtering & View Mode
  const [viewMode, setViewMode] = useState('board');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Drag-and-drop state
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverLane, setDragOverLane] = useState(null);

  // Edit modal state
  const [editingItem, setEditingItem] = useState(null);
  const [editDraft, setEditDraft] = useState({
    title: '',
    description: '',
    category: 'Thought',
    priority: 'Medium',
    group: 'Exam Prep',
    lane: 'pending',
  });

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mindDumpItems.filter((item) => {
      if (filterCategory !== 'All' && item.category !== filterCategory) return false;
      if (filterPriority !== 'All' && item.priority !== filterPriority) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
      );
    });
  }, [mindDumpItems, filterCategory, filterPriority, searchQuery]);

  const handleCaptureSubmit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    addMindDumpItem({
      title,
      description,
      category,
      priority,
      lane: captureLane,
      group,
    });
    setTitle('');
    setDescription('');
    setShowNotesField(false);
  };

  const handleToggleComplete = (item) => {
    if (item.lane === 'completed') {
      moveMindDumpItem(item.id, 'pending');
    } else {
      moveMindDumpItem(item.id, 'completed');
    }
  };

  const handleCyclePriority = (item) => {
    updateMindDumpItem(item.id, {
      priority: NEXT_PRIORITY[item.priority] || 'Medium',
    });
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setEditDraft({
      title: item.title,
      description: item.description || '',
      category: item.category,
      priority: item.priority,
      group: item.group || 'Exam Prep',
      lane: item.lane,
    });
  };

  const handleSaveEdit = (event) => {
    event.preventDefault();
    if (!editingItem || !editDraft.title.trim()) return;
    updateMindDumpItem(editingItem.id, {
      title: editDraft.title.trim(),
      description: editDraft.description.trim(),
      category: editDraft.category,
      priority: editDraft.priority,
      group: editDraft.group,
      lane: editDraft.lane,
    });
    setEditingItem(null);
  };

  // Drag & Drop handlers
  const handleDragStart = (event, itemId) => {
    setDraggedId(itemId);
    event.dataTransfer.setData('text/plain', itemId);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverLane(null);
  };

  const handleDropOnLane = (event, targetLane, targetCardId = null) => {
    event.preventDefault();
    const transferredId = event.dataTransfer.getData('text/plain') || draggedId;
    if (transferredId) {
      moveMindDumpItem(transferredId, targetLane, targetCardId);
    }
    setDraggedId(null);
    setDragOverLane(null);
  };

  const groupedFilteredClusters = useMemo(() => {
    const map = new Map();
    for (const g of MIND_DUMP_GROUPS) map.set(g, []);
    for (const item of filteredItems) {
      const key = item.group || 'Exam Prep';
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(item);
    }
    return Array.from(map.entries())
      .filter(([, list]) => list.length > 0)
      .map(([groupName, list]) => ({ groupName, items: list }));
  }, [filteredItems]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          <Button to="/stress-relief" variant="secondary" size="sm">
            <Wind className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Take Calm Break</span>
          </Button>
        }
      />

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          label="Captured Open"
          value={`${mindDumpSummary.pendingCount}`}
          badge="Pending"
          badgeTone="accent"
          icon={Inbox}
          caption="Items unloaded from your head right now"
        />
        <MetricCard
          label="Planned for Later"
          value={`${mindDumpSummary.laterCount}`}
          badge="Organized"
          badgeTone="warning"
          icon={Clock3}
          caption="Actionable tasks parked cleanly for later"
        />
        <MetricCard
          label="High Priority Open"
          value={`${mindDumpSummary.highPriorityOpenCount}`}
          badge={mindDumpSummary.highPriorityOpenCount > 0 ? 'Focus First' : 'Clear'}
          badgeTone={mindDumpSummary.highPriorityOpenCount > 0 ? 'danger' : 'success'}
          icon={Flame}
          caption="Urgent items flagged across Pending & Later"
        />
        <MetricCard
          label="Cleared & Done"
          value={`${mindDumpSummary.completedCount}`}
          badge="Resolved"
          badgeTone="success"
          icon={CheckCircle2}
          caption="Thoughts resolved without breaking flow"
        />
      </div>

      {/* Quick Thought Capture Bar */}
      <Card variant="tint" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-text-primary">
              Quick Brain Dump
            </h2>
          </div>
          <span className="text-xs text-text-secondary">
            Unload a stray thought or task cleanly so you can return to studying.
          </span>
        </div>

        <form onSubmit={handleCaptureSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-end">
            <div className="flex-[2] min-w-0">
              <FieldLabel label="What's on your mind?">
                <TextInput
                  id="mind-dump-title-input"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Revise Bayes theorem formula, finish lab report, remember TA email..."
                />
              </FieldLabel>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex gap-2.5">
              <FieldLabel label="Type" className="lg:w-32">
                <SelectField
                  id="mind-dump-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {MIND_DUMP_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </SelectField>
              </FieldLabel>

              <FieldLabel label="Priority" className="lg:w-28">
                <SelectField
                  id="mind-dump-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  {MIND_DUMP_PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </SelectField>
              </FieldLabel>

              <FieldLabel label="Group" className="lg:w-40">
                <SelectField
                  id="mind-dump-group"
                  value={group}
                  onChange={(e) => setGroup(e.target.value)}
                >
                  {MIND_DUMP_GROUPS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </SelectField>
              </FieldLabel>

              <FieldLabel label="Destination" className="lg:w-32">
                <SelectField
                  id="mind-dump-lane"
                  value={captureLane}
                  onChange={(e) => setCaptureLane(e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="later">Plan for Later</option>
                </SelectField>
              </FieldLabel>
            </div>

            <Button
              id="add-mind-dump-btn"
              type="submit"
              variant="primary"
              disabled={!title.trim()}
              className="shrink-0"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Capture</span>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setShowNotesField((prev) => !prev)}
              className="text-xs font-semibold text-accent-text hover:underline cursor-pointer"
            >
              {showNotesField ? 'Hide optional notes' : '+ Add optional details / context'}
            </button>
            <span className="text-[11px] text-text-muted">
              Tip: Drag and drop any card between columns or use quick action pills on each card.
            </span>
          </div>

          {showNotesField ? (
            <FieldLabel label="Optional Details">
              <TextArea
                id="mind-dump-desc-input"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Any extra reminder, page number, or next tiny step..."
              />
            </FieldLabel>
          ) : null}
        </form>
      </Card>

      {/* Organization Toolbar: View Switch + Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Tabs
            items={[
              { id: 'board', label: 'Board View' },
              { id: 'clusters', label: 'Group Clusters' },
            ]}
            activeId={viewMode}
            onChange={setViewMode}
          />
          {mindDumpSummary.completedCount > 0 ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearCompletedMindDump}
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Completed ({mindDumpSummary.completedCount})</span>
            </Button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <TextInput
            id="mind-dump-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter thoughts..."
            aria-label="Filter captured thoughts"
            className="!w-36"
          />
          <SelectField
            aria-label="Filter by category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="!w-28 whitespace-nowrap"
          >
            <option value="All">All Types</option>
            {MIND_DUMP_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </SelectField>
          <SelectField
            aria-label="Filter by priority"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="!w-32 whitespace-nowrap"
          >
            <option value="All">All Priority</option>
            {MIND_DUMP_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </SelectField>
        </div>
      </div>

      {/* Main Organization View */}
      {viewMode === 'board' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {MIND_DUMP_LANES.map((lane) => {
            const laneItems = filteredItems.filter((item) => item.lane === lane.id);
            const isActiveDrop = dragOverLane === lane.id;

            return (
              <section
                key={lane.id}
                aria-label={`${lane.label} column`}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (dragOverLane !== lane.id) setDragOverLane(lane.id);
                }}
                onDragLeave={() => {
                  if (dragOverLane === lane.id) setDragOverLane(null);
                }}
                onDrop={(e) => handleDropOnLane(e, lane.id)}
                className={`rounded-3xl border p-4 flex flex-col gap-3.5 min-h-[340px] transition-all ${
                  isActiveDrop
                    ? 'bg-accent-tint/40 border-accent-primary shadow-card'
                    : lane.id === 'later'
                      ? 'iq-pastel-surface border-accent-primary/20'
                      : 'bg-surface-subtle/60 border-border-subtle'
                }`}
              >
                <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-border-subtle">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-display text-sm font-bold text-text-primary">
                        {lane.label}
                      </h2>
                      <Badge
                        tone={
                          lane.id === 'completed'
                            ? 'success'
                            : lane.id === 'later'
                              ? 'accent'
                              : 'neutral'
                        }
                      >
                        {laneItems.length}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-text-muted mt-0.5">
                      {lane.subtitle}
                    </p>
                  </div>

                  {lane.id === 'later' ? (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-accent-text">
                      Action Backlog
                    </span>
                  ) : null}
                </div>

                {laneItems.length === 0 ? (
                  <div className="flex-1 rounded-2xl border border-dashed border-border-strong/70 flex flex-col items-center justify-center p-6 text-center gap-1.5">
                    <p className="text-xs font-semibold text-text-secondary">
                      No items in {lane.label}
                    </p>
                    <p className="text-[11px] text-text-muted">
                      Drag cards here or capture a new note above.
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {laneItems.map((item) => (
                      <MindDumpCard
                        key={item.id}
                        item={item}
                        isDragging={draggedId === item.id}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        onDropOnCard={handleDropOnLane}
                        onToggleComplete={handleToggleComplete}
                        onMoveToLater={(id) => moveMindDumpItem(id, 'later')}
                        onMoveToPending={(id) => moveMindDumpItem(id, 'pending')}
                        onCyclePriority={handleCyclePriority}
                        onEdit={openEditModal}
                        onDelete={deleteMindDumpItem}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : groupedFilteredClusters.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No matching thoughts found"
          description="Try clearing your search filter or capture a new thought above."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {groupedFilteredClusters.map((cluster) => (
            <Card key={cluster.groupName} className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-accent-text" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-text-primary">
                    {cluster.groupName}
                  </h2>
                </div>
                <Badge tone="accent">{cluster.items.length} items</Badge>
              </div>
              <div className="flex flex-col gap-3">
                {cluster.items.map((item) => (
                  <MindDumpCard
                    key={item.id}
                    item={item}
                    isDragging={draggedId === item.id}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    onToggleComplete={handleToggleComplete}
                    onMoveToLater={(id) => moveMindDumpItem(id, 'later')}
                    onMoveToPending={(id) => moveMindDumpItem(id, 'pending')}
                    onCyclePriority={handleCyclePriority}
                    onEdit={openEditModal}
                    onDelete={deleteMindDumpItem}
                  />
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Return to Study Banner */}
      <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-text">
            Clear Mind • Ready to Focus
          </span>
          <p className="text-sm text-text-secondary">
            Parked items in <strong className="text-text-primary">Later</strong> are safely stored for your next review block. Jump straight back into focused study whenever you&apos;re ready.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <Button to="/tutor" variant="outline" size="sm">
            <span>Open AI Tutor</span>
          </Button>
          <Button to="/study-companion" variant="primary" size="sm">
            <span>Co-Study Room</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Button>
        </div>
      </Card>

      {/* Edit Modal */}
      <Modal
        open={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        title="Edit Captured Item"
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setEditingItem(null)}>
              Cancel
            </Button>
            <Button type="submit" form="edit-mind-dump-form" variant="primary" size="sm">
              Save Changes
            </Button>
          </>
        }
      >
        <form
          id="edit-mind-dump-form"
          onSubmit={handleSaveEdit}
          className="flex flex-col gap-3.5"
        >
          <FieldLabel label="Title">
            <TextInput
              value={editDraft.title}
              onChange={(e) =>
                setEditDraft((prev) => ({ ...prev, title: e.target.value }))
              }
              required
            />
          </FieldLabel>

          <FieldLabel label="Description">
            <TextArea
              rows={3}
              value={editDraft.description}
              onChange={(e) =>
                setEditDraft((prev) => ({ ...prev, description: e.target.value }))
              }
            />
          </FieldLabel>

          <div className="grid grid-cols-2 gap-3">
            <FieldLabel label="Category">
              <SelectField
                value={editDraft.category}
                onChange={(e) =>
                  setEditDraft((prev) => ({ ...prev, category: e.target.value }))
                }
              >
                {MIND_DUMP_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </SelectField>
            </FieldLabel>

            <FieldLabel label="Priority">
              <SelectField
                value={editDraft.priority}
                onChange={(e) =>
                  setEditDraft((prev) => ({ ...prev, priority: e.target.value }))
                }
              >
                {MIND_DUMP_PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </SelectField>
            </FieldLabel>

            <FieldLabel label="Group">
              <SelectField
                value={editDraft.group}
                onChange={(e) =>
                  setEditDraft((prev) => ({ ...prev, group: e.target.value }))
                }
              >
                {MIND_DUMP_GROUPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </SelectField>
            </FieldLabel>

            <FieldLabel label="Category Lane">
              <SelectField
                value={editDraft.lane}
                onChange={(e) =>
                  setEditDraft((prev) => ({ ...prev, lane: e.target.value }))
                }
              >
                <option value="pending">Pending</option>
                <option value="later">Later</option>
                <option value="completed">Completed</option>
              </SelectField>
            </FieldLabel>
          </div>
        </form>
      </Modal>
    </div>
  );
}
