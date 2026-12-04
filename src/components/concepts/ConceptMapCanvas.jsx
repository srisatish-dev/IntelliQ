import { useMemo } from 'react';
import { ArrowRight, Network } from 'lucide-react';
import { Badge, Button, Card } from '../ui';

const CATEGORY_BADGE_TONE = {
  core: 'accent',
  prerequisite: 'warning',
  subtopic: 'neutral',
  related: 'accent',
};

const CATEGORY_LABELS = {
  core: 'Core Concept',
  prerequisite: 'Prerequisite',
  subtopic: 'Subtopic',
  related: 'Related Concept',
};

function computeNodePositions(nodes) {
  const prereqs = nodes.filter((n) => n.category === 'prerequisite');
  const core = nodes.filter((n) => n.category === 'core');
  const subtopics = nodes.filter((n) => n.category === 'subtopic');
  const related = nodes.filter((n) => n.category === 'related');

  const positioned = new Map();

  const prereqYs = [72, 238];
  prereqs.forEach((node, idx) => {
    positioned.set(node.id, {
      ...node,
      x: 16,
      y: prereqYs[idx] ?? 72 + idx * 140,
      w: 210,
      h: 70,
    });
  });

  core.forEach((node) => {
    positioned.set(node.id, {
      ...node,
      x: 332,
      y: 146,
      w: 256,
      h: 88,
    });
  });

  const subYs = [22, 108];
  subtopics.forEach((node, idx) => {
    positioned.set(node.id, {
      ...node,
      x: 688,
      y: subYs[idx] ?? 22 + idx * 86,
      w: 216,
      h: 64,
    });
  });

  const relYs = [208, 294];
  related.forEach((node, idx) => {
    positioned.set(node.id, {
      ...node,
      x: 688,
      y: relYs[idx] ?? 208 + idx * 86,
      w: 216,
      h: 64,
    });
  });

  return positioned;
}

function getNodeColors(node, isSelected) {
  if (node.category === 'core') {
    return {
      fill: 'var(--iq-accent-primary)',
      stroke: isSelected ? 'var(--iq-text-primary)' : 'var(--iq-accent-hover)',
      strokeWidth: isSelected ? 2.5 : 1.5,
      titleFill: '#FFFFFF',
      subFill: '#E0E7FF',
    };
  }
  if (node.category === 'prerequisite') {
    return {
      fill: isSelected ? 'var(--iq-bg-surface-hover)' : 'var(--iq-bg-surface)',
      stroke: isSelected ? 'var(--iq-status-warning)' : 'var(--iq-border-strong)',
      strokeWidth: isSelected ? 2 : 1.5,
      titleFill: 'var(--iq-text-primary)',
      subFill: 'var(--iq-status-warning-text)',
    };
  }
  if (node.category === 'related') {
    return {
      fill: isSelected ? 'var(--iq-accent-tint)' : 'var(--iq-bg-surface)',
      stroke: isSelected ? 'var(--iq-accent-text)' : 'var(--iq-accent-primary)',
      strokeWidth: isSelected ? 2.2 : 1.5,
      titleFill: 'var(--iq-text-primary)',
      subFill: 'var(--iq-accent-text)',
    };
  }
  return {
    fill: isSelected ? 'var(--iq-bg-surface-hover)' : 'var(--iq-bg-surface)',
    stroke: isSelected ? 'var(--iq-accent-text)' : 'var(--iq-border-strong)',
    strokeWidth: isSelected ? 2 : 1.5,
    titleFill: 'var(--iq-text-primary)',
    subFill: 'var(--iq-text-secondary)',
  };
}

/**
 * Interactive SVG concept map showing prerequisites, subtopics, and related topics.
 */
export function ConceptMapCanvas({
  conceptData,
  selectedNodeId,
  onSelectNode,
  onExploreConcept,
}) {
  const { nodes, edges } = conceptData.graph;

  const positionedNodes = useMemo(() => computeNodePositions(nodes), [nodes]);
  const selectedNode =
    positionedNodes.get(selectedNodeId) ||
    nodes.find((n) => n.category === 'core') ||
    nodes[0];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* Dedicated Visual Concept Map Stage (8 cols) */}
      <Card variant="tint" className="xl:col-span-8 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-accent-primary text-white flex items-center justify-center shrink-0">
              <Network className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-text-primary">
                Interactive Concept Map
              </h2>
              <p className="text-xs text-text-secondary">
                Click any node to inspect its connection to{' '}
                <span className="text-text-primary font-semibold">
                  {conceptData.title}
                </span>
              </p>
            </div>
          </div>

          <Badge tone="accent">{nodes.length} Connected Nodes</Badge>
        </div>

        {/* SVG Canvas */}
        <div className="w-full rounded-2xl bg-surface border border-border-subtle p-3 overflow-hidden flex-1 flex items-center">
          <svg
            viewBox="0 0 920 380"
            className="w-full h-auto select-none"
            role="img"
            aria-label={`Interactive concept map for ${conceptData.title}`}
          >
            <defs>
              <marker
                id="iq-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--iq-accent-primary)" />
              </marker>
              <marker
                id="iq-arrow-muted"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--iq-text-muted)" />
              </marker>
            </defs>

            {/* Column Guide Labels */}
            <text
              x="121"
              y="20"
              textAnchor="middle"
              fill="var(--iq-text-muted)"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.06em"
            >
              PREREQUISITES
            </text>
            <text
              x="460"
              y="20"
              textAnchor="middle"
              fill="var(--iq-accent-text)"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.06em"
            >
              MAIN CONCEPT
            </text>
            <text
              x="796"
              y="13"
              textAnchor="middle"
              fill="var(--iq-text-muted)"
              fontSize="10"
              fontWeight="600"
              letterSpacing="0.06em"
            >
              SUBTOPICS &amp; RELATED
            </text>

            {/* Edges */}
            {edges.map((edge) => {
              const from = positionedNodes.get(edge.from);
              const to = positionedNodes.get(edge.to);
              if (!from || !to) return null;

              const x1 = from.x + from.w;
              const y1 = from.y + from.h / 2;
              const x2 = to.x;
              const y2 = to.y + to.h / 2;
              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;

              const isHighlighted =
                selectedNode?.id === edge.from || selectedNode?.id === edge.to;

              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <path
                    d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={isHighlighted ? 'var(--iq-accent-primary)' : 'var(--iq-border-strong)'}
                    strokeWidth={isHighlighted ? 2 : 1.5}
                    markerEnd={
                      isHighlighted ? 'url(#iq-arrow)' : 'url(#iq-arrow-muted)'
                    }
                  />
                  <rect
                    x={mx - 32}
                    y={my - 9}
                    width="64"
                    height="18"
                    rx="9"
                    fill="var(--iq-bg-surface)"
                    stroke={isHighlighted ? 'var(--iq-accent-primary)' : 'var(--iq-border-subtle)'}
                    strokeWidth="1"
                  />
                  <text
                    x={mx}
                    y={my + 3.5}
                    textAnchor="middle"
                    fill={isHighlighted ? 'var(--iq-accent-text)' : 'var(--iq-text-secondary)'}
                    fontSize="10"
                    fontWeight="500"
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {Array.from(positionedNodes.values()).map((node) => {
              const isSelected = selectedNode?.id === node.id;
              const colors = getNodeColors(node, isSelected);
              const cx = node.x + node.w / 2;
              const cy = node.y + node.h / 2;
              const maxChars = node.category === 'core' ? 28 : 24;
              const labelText =
                node.label.length > maxChars
                  ? `${node.label.slice(0, maxChars - 2)}...`
                  : node.label;

              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${node.label} (${node.shortTag})`}
                  onClick={() => onSelectNode(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectNode(node.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx="12"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth={colors.strokeWidth}
                  />
                  <text
                    x={cx}
                    y={cy - 4}
                    textAnchor="middle"
                    fill={colors.titleFill}
                    fontSize={node.category === 'core' ? '13.5' : '12'}
                    fontWeight="600"
                  >
                    {labelText}
                  </text>
                  <text
                    x={cx}
                    y={cy + 14}
                    textAnchor="middle"
                    fill={colors.subFill}
                    fontSize="10.5"
                    fontWeight="500"
                  >
                    {node.shortTag}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </Card>

      {/* Docked Selected Node Inspector Panel (4 cols) */}
      {selectedNode ? (
        <Card
          aria-live="polite"
          className="xl:col-span-4 flex flex-col justify-between gap-5"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-border-subtle">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                Selected Node Inspector
              </span>
              <Badge tone={CATEGORY_BADGE_TONE[selectedNode.category] || 'neutral'}>
                {CATEGORY_LABELS[selectedNode.category] || selectedNode.shortTag}
              </Badge>
            </div>

            <h3 className="font-display text-lg font-extrabold text-text-primary">
              {selectedNode.label}
            </h3>

            <div className="p-3.5 rounded-2xl bg-accent-tint/55 border border-accent-primary/20">
              <span className="text-[11px] font-bold uppercase tracking-wider text-accent-tint-text block mb-1">
                Relationship
              </span>
              <p className="text-xs text-text-primary font-medium leading-relaxed">
                {selectedNode.relationshipNote}
              </p>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">
              {selectedNode.explanation}
            </p>
          </div>

          {selectedNode.category !== 'core' ? (
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => onExploreConcept(selectedNode.label)}
            >
              <span>Explore This Concept</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          ) : (
            <div className="p-3 rounded-xl bg-surface-subtle border border-border-subtle text-xs text-text-muted">
              Click any prerequisite, subtopic, or related node on the map to inspect or pivot into it.
            </div>
          )}
        </Card>
      ) : null}
    </div>
  );
}
