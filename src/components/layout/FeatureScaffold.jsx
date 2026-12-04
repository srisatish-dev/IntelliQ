import {
  PageHeader,
  FeaturePlaceholderNotice,
  Card,
  EmptyState,
} from '../ui';

/**
 * Consistent placeholder layout wrapper for scaffolded feature routes prior to feature implementation.
 */
export function FeatureScaffold({
  routeMeta,
  plannedScope,
  layoutSections = [],
}) {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        statusBadge={`Module ${routeMeta.featureNumber} of 10`}
      />

      <FeaturePlaceholderNotice
        featureNumber={routeMeta.featureNumber}
        moduleName={routeMeta.label}
        plannedScope={plannedScope}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {layoutSections.map((section) => (
          <Card
            key={section.title}
            className={`${section.colSpan || 'lg:col-span-12'} flex flex-col gap-4`}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-border-subtle">
              <div>
                <h2 className="font-display text-base font-semibold text-text-primary">
                  {section.title}
                </h2>
                {section.subtitle ? (
                  <p className="text-xs text-text-secondary mt-0.5">
                    {section.subtitle}
                  </p>
                ) : null}
              </div>
              {section.badge ? (
                <span className="text-xs font-mono text-text-muted">
                  {section.badge}
                </span>
              ) : null}
            </div>

            <EmptyState
              icon={routeMeta.icon}
              title={section.placeholderTitle}
              description={section.placeholderDescription}
            />
          </Card>
        ))}
      </div>
    </div>
  );
}
