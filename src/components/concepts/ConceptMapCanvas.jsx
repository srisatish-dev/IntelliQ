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
      x: 20,
      y: prereqYs[idx] ?? 72 + idx * 140,
      w: 210,
      h: 70,
    });
  });

  core.forEach((node) => {
    positioned.set(node.id, {
      ...node,
      x: 345,
      y: 148,
      w: 230,
      h: 84,
    });
  });

  const subYs = [22, 108];
  subtopics.forEach((node, idx) => {
    positioned.set(node.id, {
      ...node,
      x: 685,
      y: subYs[idx] ?? 22 + idx * 86,
      w: 215,
      h: 64,
    });
  });

  const relYs = [208, 294];
  related.forEach((node, idx) => {
    positioned.set(node.id, {
      ...node,
      x: 685,
      y: relYs[idx] ?? 208 + idx * 86,
      w: 215,
      h: 64,
    });
  });

  return positioned;
}

function getNodeColors(node, isSelected) {
  if (node.category === 'core') {
    return {
      fill: '#4F46E5',
      stroke: isSelected ? '#C7D2FE' : '#6366F1',
      strokeWidth: isSelected ? 2.5 : 1.5,
      titleFill: '#FFFFFF',
      subFill: '#E0E7FF',
    };
  }
  if (node.category === 'prerequisite') {
    return {
      fill: isSelected ? '#1C2230' : '#11151E',
      stroke: isSelected ? '#F59E0B' : '#323C52',
      strokeWidth: isSelected ? 2 : 1.5,
      titleFill: '#F1F5F9',
      subFill: '#FCD34D',
    };
  }
  if (node.category === 'related') {
    return {
      fill: isSelected ? '#1E223D' : '#151923',
      stroke: isSelected ? '#818CF8' : '#4F46E5',
      strokeWidth: isSelected ? 2.2 : 1.5,
      titleFill: '#F1F5F9',
      subFill: '#818CF8',
    };
  }
  return {
    fill: isSelected ? '#1C2230' : '#151923',
    stroke: isSelected ? '#818CF8' : '#2A3347',
    strokeWidth: isSelected ? 2 : 1.5,
    titleFill: '#F1F5F9',
    subFill: '#94A3B8',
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
    <Card className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Network className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
          <div>
            <h2 className="font-display text-base font-semibold text-text-primary">
              Interactive Concept Map
            </h2>
            <p className="text-xs text-text-secondary">
              Select any node to inspect its explanation and relationship to{' '}
              <span className="text-text-primary font-medium">
                {conceptData.title}
              </span>
              .
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge tone="warning">Prerequisites</Badge>
          <Badge tone="neutral">Subtopics</Badge>
          <Badge tone="accent">{nodes.length} Connected Nodes</Badge>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="w-full rounded-lg bg-surface-subtle border border-border-subtle p-3 overflow-x-auto">
        <svg
          viewBox="0 0 920 380"
          className="w-full min-w-[680px] h-auto select-none"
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
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#6366F1" />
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
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          {/* Column Guide Labels */}
          <text
            x="125"
            y="20"
            textAnchor="middle"
            fill="#64748B"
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
            fill="#818CF8"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            MAIN CONCEPT
          </text>
          <text
            x="792"
            y="13"
            textAnchor="middle"
            fill="#64748B"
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
                  stroke={isHighlighted ? '#818CF8' : '#323C52'}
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
                  fill="#0F1219"
                  stroke={isHighlighted ? '#4F46E5' : '#232A3B'}
                  strokeWidth="1"
                />
                <text
                  x={mx}
                  y={my + 3.5}
                  textAnchor="middle"
                  fill={isHighlighted ? '#C7D2FE' : '#94A3B8'}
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
            const labelText =
              node.label.length > 24
                ? `${node.label.slice(0, 22)}...`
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
                  rx="10"
                  fill={colors.fill}
                  stroke={colors.stroke}
                  strokeWidth={colors.strokeWidth}
                />
                <text
                  x={cx}
                  y={cy - 4}
                  textAnchor="middle"
                  fill={colors.titleFill}
                  fontSize={node.category === 'core' ? '13.5' : '12.5'}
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

      {/* Selected Node Inspector */}
      {selectedNode ? (
        <div
          aria-live="polite"
          className="rounded-lg bg-surface-subtle border border-border-subtle p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex flex-col gap-1.5 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge tone={CATEGORY_BADGE_TONE[selectedNode.category] || 'neutral'}>
                {CATEGORY_LABELS[selectedNode.category] || selectedNode.shortTag}
              </Badge>
              <h3 className="font-display text-sm font-semibold text-text-primary">
                {selectedNode.label}
              </h3>
            </div>
            <p className="text-xs text-accent-text font-medium">
              {selectedNode.relationshipNote}
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              {selectedNode.explanation}
            </p>
          </div>

          {selectedNode.category !== 'core' ? (
            <Button
              variant="secondary"
              size="sm"
              className="shrink-0 self-start sm:self-center"
              onClick={() => onExploreConcept(selectedNode.label)}
            >
              <span>Explore This Concept</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
