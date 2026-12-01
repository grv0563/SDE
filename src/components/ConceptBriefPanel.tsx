import { ArrowRight, ArrowUpRight, Compass, X } from 'lucide-react';
import {
  CLUSTER_LABELS,
  KEYWORDS,
  LAYER_METADATA,
  STARTER_KEYWORD_IDS,
  getGoogleResearchUrl,
} from '../data/keywords';
import { LEGACY_PAGE_TO_LABEL } from '../routes/manifest';
import type { KeywordNode, PageId, RadialLayer } from '../types/discourse';

interface ConceptBriefPanelProps {
  selectedKeyword: KeywordNode | null;
  onSelectKeyword: (id: string) => void;
  onClearSelection: () => void;
  onNavigate: (page: PageId) => void;
}

export function ConceptBriefPanel({
  selectedKeyword,
  onSelectKeyword,
  onClearSelection,
  onNavigate,
}: ConceptBriefPanelProps) {
  if (!selectedKeyword) {
    const starterKeywords = STARTER_KEYWORD_IDS.map((id) =>
      KEYWORDS.find((k) => k.id === id),
    ).filter((k): k is KeywordNode => Boolean(k));

    return (
      <aside
        aria-label="Conceptual atlas guide"
        className="flex h-full flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-7"
      >
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs text-ink-muted">
            <Compass className="h-3.5 w-3.5 text-lapis" aria-hidden="true" />
            <span>3-Tier Concentric Atlas</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{KEYWORDS.length} Entries</span>
          </div>

          <h2 className="font-serif text-2xl font-medium leading-snug text-ink">
            Select a node to inspect the discourse
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            One hundred concepts arranged across three concentric orbital shells—from physical
            compute primitives at the core to enterprise scaffolding and macro-societal shifts at
            the horizon.
          </p>

          {/* Compact Concentric Shell Key */}
          <dl className="mt-5 divide-y divide-hairline border-y border-hairline text-xs">
            {([1, 2, 3] as RadialLayer[]).map((layer) => {
              const meta = LAYER_METADATA[layer];
              const count = KEYWORDS.filter((k) => k.layer === layer).length;
              return (
                <div key={layer} className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="font-medium text-ink whitespace-nowrap">
                    <span className="mr-1.5 font-mono text-ink-muted tabular-nums">
                      L{layer}
                    </span>
                    {meta.shortName}
                  </dt>
                  <dd className="text-right font-mono text-ink-muted tabular-nums">
                    {count} <span aria-hidden="true">·</span> r={meta.radius.toFixed(2)}
                  </dd>
                </div>
              );
            })}
          </dl>

          <div className="mt-5">
            <p className="mb-2.5 text-xs font-medium text-ink-muted">Suggested starting points</p>
            <ul className="divide-y divide-hairline">
              {starterKeywords.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectKeyword(item.id)}
                    className="group flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-medium text-ink group-hover:text-lapis">
                        {item.label}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        <span className="font-mono tabular-nums">L{item.layer}</span>{' '}
                        <span aria-hidden="true">·</span> {item.shift}
                      </span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-lapis" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
          Tip: Hold Ctrl or Cmd while clicking any node on the sphere to open its Google research
          query directly in a new tab.
        </div>
      </aside>
    );
  }

  const indexPosition = KEYWORDS.findIndex((k) => k.id === selectedKeyword.id) + 1;
  const layerMeta = LAYER_METADATA[selectedKeyword.layer];
  const relatedNodes = selectedKeyword.relatedIds
    .map((id) => KEYWORDS.find((k) => k.id === id))
    .filter((k): k is KeywordNode => Boolean(k));

  return (
    <aside
      aria-label={`Concept brief for ${selectedKeyword.label}`}
      className="flex h-full flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-7"
    >
      <div>
        {/* Category & Entry Number */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-muted">
            <span className="font-medium text-lapis">
              {CLUSTER_LABELS[selectedKeyword.cluster]}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {String(indexPosition).padStart(2, '0')} / {KEYWORDS.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClearSelection}
            aria-label="Close concept brief"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2 className="font-serif text-2xl font-medium leading-snug text-ink sm:text-[26px]">
          {selectedKeyword.label}
        </h2>

        {/* Radial Layer & Shift Tier Accession Strip */}
        <dl className="mt-4 grid grid-cols-2 gap-4 border-y border-hairline py-3 text-xs">
          <div>
            <dt className="text-ink-muted">Radial Layer</dt>
            <dd className="mt-0.5 font-medium text-ink">
              Layer {selectedKeyword.layer} <span aria-hidden="true">·</span> {layerMeta.shortName}{' '}
              <span className="font-mono text-ink-muted tabular-nums">
                ({layerMeta.radius.toFixed(2)})
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">Shift Tier</dt>
            <dd className="mt-0.5 font-medium text-ink">{selectedKeyword.shift} Shift</dd>
          </div>
        </dl>

        <p className="mt-4 text-[15px] leading-relaxed text-ink">
          {selectedKeyword.summary}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          {selectedKeyword.discourseContext}
        </p>

        {/* Sub-items (e.g., 5-Tier Agent Taxonomy) */}
        {selectedKeyword.subItems && selectedKeyword.subItems.length > 0 && (
          <div className="mt-5 border-t border-hairline pt-4">
            <p className="mb-2.5 text-xs font-medium text-ink-muted">Taxonomy Tiers</p>
            <ul className="space-y-2">
              {selectedKeyword.subItems.map((sub, i) => (
                <li
                  key={sub}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary"
                >
                  <span className="font-mono text-ink-muted tabular-nums">0{i + 1}.</span>
                  <span>{sub}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Related Sphere Neighbors */}
        {relatedNodes.length > 0 && (
          <div className="mt-5 border-t border-hairline pt-4">
            <p className="mb-2.5 text-xs font-medium text-ink-muted">Connected on the sphere</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {relatedNodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectKeyword(node.id)}
                  className="text-left text-xs font-medium text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-lapis hover:decoration-lapis"
                >
                  {node.sphereLabel}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-col gap-2.5 border-t border-hairline pt-5">
        <a
          href={getGoogleResearchUrl(selectedKeyword.searchQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-lapis px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-lapis-hover whitespace-nowrap"
        >
          <span>Search Google Discourse</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => onNavigate(selectedKeyword.relatedPage)}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-hairline-strong hover:bg-surface-subtle whitespace-nowrap"
        >
          <span>Read in {LEGACY_PAGE_TO_LABEL[selectedKeyword.relatedPage]}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
