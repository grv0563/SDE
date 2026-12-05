import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Cpu,
  Fingerprint,
  Globe,
  Layers,
  Moon,
  Scale,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import {
  FIVE_CHALLENGES,
  MANIFESTO_FRAMING,
  MANIFESTO_SYNTHESIS,
  STACK_NAV_ORDER,
  buildManifestoMarkdown,
  type ChallengeIconKey,
  type ChallengeSection,
} from '../../data/fiveChallenges';

type ManifestoTheme = 'slate' | 'parchment';

interface FiveChallengesManifestoProps {
  headingLevel?: 'h1' | 'h2';
}

function ChallengeIcon({
  icon,
  className = 'h-4 w-4',
}: {
  icon: ChallengeIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'fingerprint':
      return <Fingerprint className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
  }
}

export function FiveChallengesManifesto({
  headingLevel = 'h2',
}: FiveChallengesManifestoProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [theme, setTheme] = useState<ManifestoTheme>('parchment');
  const [showCitations, setShowCitations] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeLayerId, setActiveLayerId] = useState<ChallengeSection['id']>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace(/^#/, '');
      const matched = FIVE_CHALLENGES.find((c) => c.id === hash);
      if (matched) return matched.id;
    }
    return FIVE_CHALLENGES[0].id;
  });
  const [readProgress, setReadProgress] = useState<number>(0);

  const isDark = theme === 'slate';

  // Deep-link hash scroll on initial page load
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    const isChallengeHash = FIVE_CHALLENGES.some((c) => c.id === hash);
    if (!isChallengeHash) return;

    const rafId = window.requestAnimationFrame(() => {
      const target = document.getElementById(hash);
      if (!target) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // IntersectionObserver scroll-spy across the five challenge articles
  useEffect(() => {
    const elements = FIVE_CHALLENGES.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size > 0) {
          let bestId = '';
          let bestRatio = -1;
          for (const [id, ratio] of visibleRatios.entries()) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          const matched = FIVE_CHALLENGES.find((c) => c.id === bestId);
          if (matched) {
            setActiveLayerId(matched.id);
          }
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Scoped 2px reading progress hairline tracker
  useEffect(() => {
    let ticking = false;

    const measureProgress = () => {
      ticking = false;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.65);
      const passed = Math.max(0, -rect.top + 96);
      const pct = Math.max(0, Math.min(100, (passed / scrollable) * 100));
      setReadProgress(pct);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(measureProgress);
      }
    };

    const initialRaf = window.requestAnimationFrame(measureProgress);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(initialRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleJumpToLayer = useCallback((id: ChallengeSection['id']) => {
    setActiveLayerId(id);
    const target = document.getElementById(id);
    if (target) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
  }, []);

  const handleCopyMarkdown = useCallback(async () => {
    const markdown = buildManifestoMarkdown();
    let success = false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(markdown);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = markdown;
        textarea.setAttribute('readonly', 'true');
        textarea.className = 'fixed -left-[9999px] top-0 opacity-0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }, []);

  const ManifestoTitleTag = headingLevel;
  const SectionTitleTag = headingLevel === 'h1' ? 'h2' : 'h3';
  const SynthesisTitleTag = headingLevel === 'h1' ? 'h2' : 'h3';

  return (
    <section
      ref={containerRef}
      aria-labelledby="five-challenges-manifesto-title"
      className={`relative my-12 overflow-x-clip rounded-2xl border transition-colors duration-200 ${
        isDark
          ? 'border-slate-800/80 bg-[#0B0F17] text-slate-100'
          : 'border-stone-300/80 bg-[#F7F3EB] text-stone-900'
      }`}
    >
      {/* Sticky Scoped Editorial Toolbar + 2px Reading Progress Hairline */}
      <div
        className={`sticky top-14 z-30 border-b backdrop-blur-md transition-colors duration-200 lg:top-16 ${
          isDark
            ? 'border-slate-800/80 bg-[#0B0F17]/92'
            : 'border-stone-300/80 bg-[#F7F3EB]/92'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2.5">
            <Layers
              className={`h-3.5 w-3.5 shrink-0 ${isDark ? 'text-[#E2C792]' : 'text-stone-700'}`}
              aria-hidden="true"
            />
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
                isDark ? 'text-[#E2C792]' : 'text-stone-700'
              }`}
            >
              Five-Layer Manifesto
            </span>
            <span aria-hidden="true" className={isDark ? 'text-slate-700' : 'text-stone-400'}>
              /
            </span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                isDark ? 'text-slate-400' : 'text-stone-600'
              }`}
            >
              {Math.round(readProgress)}%
            </span>
          </div>

          {/* Toolbar Controls: Citations Toggle, Copy MD, Theme Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCitations((prev) => !prev)}
              aria-pressed={showCitations}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap ${
                isDark
                  ? showCitations
                    ? 'border-[#E2C792]/50 bg-[#E2C792]/12 text-[#E2C792] focus-visible:outline-[#E2C792]'
                    : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-slate-100 focus-visible:outline-[#E2C792]'
                  : showCitations
                    ? 'border-stone-900 bg-stone-900 text-[#F7F3EB] focus-visible:outline-stone-900'
                    : 'border-stone-300 bg-white/75 text-stone-700 hover:border-stone-400 hover:text-stone-900 focus-visible:outline-stone-900'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Citations {showCitations ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap ${
                isDark
                  ? copied
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300 focus-visible:outline-[#E2C792]'
                    : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-slate-100 focus-visible:outline-[#E2C792]'
                  : copied
                    ? 'border-emerald-700/40 bg-emerald-900/10 text-emerald-900 focus-visible:outline-stone-900'
                    : 'border-stone-300 bg-white/75 text-stone-700 hover:border-stone-400 hover:text-stone-900 focus-visible:outline-stone-900'
              }`}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied' : 'Copy MD'}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'slate' ? 'parchment' : 'slate'))}
              aria-label={
                isDark
                  ? 'Switch manifesto to Warm Parchment mode'
                  : 'Switch manifesto to Dark Slate mode'
              }
              className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap ${
                isDark
                  ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-[#E2C792] focus-visible:outline-[#E2C792]'
                  : 'border-stone-300 bg-white/75 text-stone-700 hover:border-stone-400 hover:text-stone-900 focus-visible:outline-stone-900'
              }`}
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Parchment</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dark Slate</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 2px Scoped Reading Progress Hairline */}
        <div
          aria-hidden="true"
          className={`h-[2px] w-full ${isDark ? 'bg-slate-800/70' : 'bg-stone-300/70'}`}
        >
          <div
            className={`h-full transition-[width] duration-150 ${
              isDark ? 'bg-[#E2C792]' : 'bg-stone-900'
            }`}
            style={{ width: `${readProgress.toFixed(1)}%` }}
          />
        </div>
      </div>

      {/* Main Content Wrapper */}
      <div className="px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        {/* Opening Framing Header */}
        <header
          className={`max-w-3xl border-b pb-10 ${
            isDark ? 'border-slate-800/80' : 'border-stone-300/80'
          }`}
        >
          <p
            className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
              isDark ? 'text-[#E2C792]' : 'text-stone-600'
            }`}
          >
            {MANIFESTO_FRAMING.kicker}
          </p>
          <ManifestoTitleTag
            id="five-challenges-manifesto-title"
            className={`mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.12] ${
              isDark ? 'text-slate-50' : 'text-stone-900'
            }`}
          >
            {MANIFESTO_FRAMING.title}
          </ManifestoTitleTag>
          <p
            className={`mt-5 text-base leading-[1.82] sm:text-[17px] ${
              isDark ? 'text-slate-300' : 'text-stone-700'
            }`}
          >
            {MANIFESTO_FRAMING.leadThesis}
          </p>
        </header>

        {/* Two-Column Editorial Grid: Sticky 5-Layer Dependency Stack + Sequential Manifesto Essays */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Interactive 5-Layer Bottom-Up Dependency Stack Navigator (V -> IV -> III -> II -> I) */}
          <aside className="lg:col-span-4">
            <nav
              aria-label="Five-layer bottom-up dependency stack"
              className="lg:sticky lg:top-32"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
                    isDark ? 'text-slate-400' : 'text-stone-600'
                  }`}
                >
                  Dependency Stack
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                    isDark ? 'text-[#E2C792]' : 'text-stone-700'
                  }`}
                >
                  Bottom-Up Enables ↑
                </span>
              </div>

              <ol className="space-y-2">
                {STACK_NAV_ORDER.map((layer) => {
                  const isActive = activeLayerId === layer.id;
                  return (
                    <li key={layer.id}>
                      <button
                        type="button"
                        onClick={() => handleJumpToLayer(layer.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`group w-full rounded-xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                          isDark
                            ? isActive
                              ? 'border-[#E2C792]/80 bg-[#E2C792]/10 focus-visible:outline-[#E2C792]'
                              : layer.isLegalBridge
                                ? 'border-[#E2C792]/35 bg-slate-900/75 hover:border-[#E2C792]/60 focus-visible:outline-[#E2C792]'
                                : 'border-slate-800/80 bg-slate-900/45 hover:border-slate-700 hover:bg-slate-900/80 focus-visible:outline-[#E2C792]'
                            : isActive
                              ? 'border-stone-900 bg-white shadow-xs focus-visible:outline-stone-900'
                              : layer.isLegalBridge
                                ? 'border-amber-900/35 bg-amber-50/55 hover:border-amber-900/60 focus-visible:outline-stone-900'
                                : 'border-stone-300/80 bg-white/65 hover:border-stone-400 hover:bg-white focus-visible:outline-stone-900'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-[11px] font-semibold ${
                                isDark
                                  ? isActive
                                    ? 'bg-[#E2C792] text-[#0B0F17]'
                                    : 'bg-slate-800 text-slate-300'
                                  : isActive
                                    ? 'bg-stone-900 text-[#F7F3EB]'
                                    : 'bg-stone-200/80 text-stone-700'
                              }`}
                            >
                              {layer.romanNumeral}
                            </span>
                            <span
                              className={`font-serif text-sm font-medium leading-snug ${
                                isDark
                                  ? isActive
                                    ? 'text-[#E2C792]'
                                    : 'text-slate-100'
                                  : 'text-stone-900'
                              }`}
                            >
                              {layer.shortTitle}
                            </span>
                          </div>

                          <ChallengeIcon
                            icon={layer.icon}
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isDark
                                ? isActive
                                  ? 'text-[#E2C792]'
                                  : 'text-slate-500'
                                : isActive
                                  ? 'text-stone-900'
                                  : 'text-stone-500'
                            }`}
                          />
                        </div>

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pl-8">
                          <span
                            className={`text-[11px] leading-snug ${
                              isDark ? 'text-slate-400' : 'text-stone-600'
                            }`}
                          >
                            {layer.economicPrimitive}
                          </span>
                          {layer.isLegalBridge && (
                            <span
                              className={`rounded border px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                                isDark
                                  ? 'border-[#E2C792]/50 bg-[#E2C792]/15 text-[#E2C792]'
                                  : 'border-amber-900/35 bg-amber-100/80 text-amber-950'
                              }`}
                            >
                              Legal Bridge
                            </span>
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <p
                className={`mt-3 text-xs leading-relaxed ${
                  isDark ? 'text-slate-400' : 'text-stone-600'
                }`}
              >
                Read sequentially from Layer I (Agent Builders Platform) upward to Layer V
                (Agentic Commerce), or jump directly to any stratum above.
              </p>
            </nav>
          </aside>

          {/* Primary Manifesto Essays (Strict Bottom-Up Order: Layer I -> Layer V) */}
          <div className="max-w-3xl space-y-16 lg:col-span-8">
            {FIVE_CHALLENGES.map((challenge) => (
              <article
                key={challenge.id}
                id={challenge.id}
                aria-labelledby={`${challenge.id}-heading`}
                className={`scroll-mt-36 sm:scroll-mt-32 border-b pb-14 last:border-b-0 last:pb-0 ${
                  isDark ? 'border-slate-800/80' : 'border-stone-300/80'
                }`}
              >
                {/* Layer Metadata Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-md border ${
                        isDark
                          ? 'border-[#E2C792]/40 bg-[#E2C792]/10 text-[#E2C792]'
                          : 'border-stone-300 bg-white text-stone-800'
                      }`}
                    >
                      <ChallengeIcon icon={challenge.icon} className="h-4 w-4" />
                    </span>
                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
                        isDark ? 'text-[#E2C792]' : 'text-stone-600'
                      }`}
                    >
                      {challenge.tag}
                    </p>
                  </div>

                  {challenge.isLegalBridge && (
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] ${
                        isDark
                          ? 'border-[#E2C792]/60 bg-[#E2C792]/15 text-[#E2C792]'
                          : 'border-amber-900/40 bg-amber-100/90 text-amber-950'
                      }`}
                    >
                      Legal Bridge
                    </span>
                  )}
                </div>

                {/* Section Title & Subtitle */}
                <SectionTitleTag
                  id={`${challenge.id}-heading`}
                  className={`mt-4 font-serif text-2xl font-medium tracking-tight sm:text-3xl ${
                    isDark ? 'text-slate-50' : 'text-stone-900'
                  }`}
                >
                  Layer {challenge.romanNumeral} — {challenge.title}
                </SectionTitleTag>
                <p
                  className={`mt-2 font-serif text-base italic sm:text-lg ${
                    isDark ? 'text-slate-400' : 'text-stone-600'
                  }`}
                >
                  {challenge.subtitle}
                </p>

                {/* Core Question Blockquote */}
                <blockquote
                  className={`mt-6 rounded-xl border px-5 py-4 font-serif text-base italic leading-relaxed sm:text-lg ${
                    isDark
                      ? 'border-slate-800/90 bg-slate-900/60 text-[#E2C792]'
                      : 'border-stone-300/80 bg-white/85 text-stone-900'
                  }`}
                >
                  &ldquo;{challenge.coreQuestion}&rdquo;
                </blockquote>

                {/* Economic Primitive & Binding Bottleneck Strip */}
                <dl
                  className={`mt-6 grid grid-cols-1 gap-4 rounded-xl border p-4 sm:grid-cols-12 ${
                    isDark
                      ? 'border-slate-800/80 bg-slate-900/35'
                      : 'border-stone-300/80 bg-white/60'
                  }`}
                >
                  <div className="sm:col-span-4">
                    <dt
                      className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                        isDark ? 'text-slate-400' : 'text-stone-500'
                      }`}
                    >
                      Economic Primitive
                    </dt>
                    <dd
                      className={`mt-1.5 text-sm font-semibold ${
                        isDark ? 'text-[#E2C792]' : 'text-stone-900'
                      }`}
                    >
                      {challenge.economicPrimitive}
                    </dd>
                  </div>
                  <div
                    className={`border-t pt-3 sm:col-span-8 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0 ${
                      isDark ? 'border-slate-800/80' : 'border-stone-300/80'
                    }`}
                  >
                    <dt
                      className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                        isDark ? 'text-slate-400' : 'text-stone-500'
                      }`}
                    >
                      Binding Bottleneck
                    </dt>
                    <dd
                      className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                        isDark ? 'text-slate-300' : 'text-stone-700'
                      }`}
                    >
                      {challenge.bindingBottleneck}
                    </dd>
                  </div>
                </dl>

                {/* Editorial Core Thesis Prose */}
                <div
                  className={`mt-6 space-y-4 text-base leading-[1.82] ${
                    isDark ? 'text-slate-300' : 'text-stone-800'
                  }`}
                >
                  {challenge.editorialProse.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                {/* Layer III Legal Delegation Chain Callout */}
                {challenge.delegationChain && (
                  <div
                    aria-label="Delegated legal agency cryptographic chain"
                    className={`mt-7 rounded-xl border p-5 ${
                      isDark
                        ? 'border-[#E2C792]/45 bg-[#E2C792]/[0.07]'
                        : 'border-amber-900/35 bg-amber-50/75'
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                        isDark ? 'text-[#E2C792]' : 'text-amber-950'
                      }`}
                    >
                      Unbroken Cryptographic Delegation Chain
                    </p>
                    <ol className="mt-3.5 flex flex-wrap items-center gap-2">
                      {challenge.delegationChain.map((step, idx) => (
                        <li key={step} className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium ${
                              isDark
                                ? 'border-slate-700/90 bg-[#0B0F17] text-slate-100'
                                : 'border-stone-300 bg-white text-stone-900'
                            }`}
                          >
                            <span
                              className={`font-mono text-[10px] tabular-nums ${
                                isDark ? 'text-[#E2C792]' : 'text-stone-500'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <span>{step}</span>
                          </span>
                          {idx < challenge.delegationChain!.length - 1 && (
                            <span
                              aria-hidden="true"
                              className={`font-mono text-xs ${
                                isDark ? 'text-[#E2C792]' : 'text-amber-900'
                              }`}
                            >
                              →
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Granular Architectural Primitives */}
                <div className="mt-7">
                  <div className="mb-3 flex items-center gap-2">
                    <Layers
                      className={`h-3.5 w-3.5 ${isDark ? 'text-[#E2C792]' : 'text-stone-600'}`}
                      aria-hidden="true"
                    />
                    <p
                      className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                        isDark ? 'text-slate-400' : 'text-stone-600'
                      }`}
                    >
                      Architectural Primitives ({challenge.primitives.length})
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {challenge.primitives.map((primitive, idx) => {
                      const hasTiers = Boolean(primitive.tiers && primitive.tiers.length > 0);
                      const spanFull =
                        hasTiers ||
                        (challenge.primitives.length === 3 && idx === 2) ||
                        (challenge.primitives.some((p) => Boolean(p.tiers)) &&
                          idx === 0 &&
                          challenge.primitives.length % 2 === 0);

                      return (
                        <div
                          key={primitive.id}
                          className={`rounded-xl border p-4 sm:p-5 ${
                            spanFull ? 'sm:col-span-2' : ''
                          } ${
                            hasTiers
                              ? isDark
                                ? 'border-[#E2C792]/35 bg-slate-900/65'
                                : 'border-stone-400/70 bg-white/90'
                              : isDark
                                ? 'border-slate-800/80 bg-slate-900/40'
                                : 'border-stone-300/80 bg-white/80'
                          }`}
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span
                              className={`font-mono text-[11px] font-semibold tabular-nums ${
                                isDark ? 'text-[#E2C792]' : 'text-stone-500'
                              }`}
                            >
                              {primitive.index}
                            </span>
                            <p
                              className={`font-serif text-sm font-semibold leading-snug sm:text-[15px] ${
                                isDark ? 'text-slate-100' : 'text-stone-900'
                              }`}
                            >
                              {primitive.title}
                            </p>
                          </div>

                          <p
                            className={`mt-2 text-xs leading-relaxed sm:text-[13px] ${
                              isDark ? 'text-slate-300' : 'text-stone-700'
                            }`}
                          >
                            {primitive.description}
                          </p>

                          {/* 4-Tier Zero-Token Compilation Hierarchy (Layer I) */}
                          {primitive.tiers && primitive.tiers.length > 0 && (
                            <ol
                              aria-label="Four-tier Zero-Token compilation hierarchy"
                              className="mt-4 space-y-2"
                            >
                              {primitive.tiers.map((tier) => (
                                <li
                                  key={tier.tier}
                                  className={`flex flex-col gap-1 rounded-lg border px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${
                                    isDark
                                      ? 'border-slate-800 bg-[#0B0F17]/80'
                                      : 'border-stone-200 bg-[#F7F3EB]/75'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span
                                      className={`inline-flex shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                                        isDark
                                          ? 'bg-[#E2C792]/15 text-[#E2C792]'
                                          : 'bg-stone-900 text-[#F7F3EB]'
                                      }`}
                                    >
                                      {tier.tier}
                                    </span>
                                    <span
                                      className={`text-xs font-semibold sm:text-[13px] ${
                                        isDark ? 'text-slate-100' : 'text-stone-900'
                                      }`}
                                    >
                                      {tier.label}
                                    </span>
                                  </div>
                                  <span
                                    className={`font-mono text-[11px] sm:text-right ${
                                      isDark ? 'text-slate-400' : 'text-stone-600'
                                    }`}
                                  >
                                    {tier.detail}
                                  </span>
                                </li>
                              ))}
                            </ol>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Toggleable Primary-Source Citations */}
                {showCitations && challenge.citations.length > 0 && (
                  <div className="mt-7">
                    <p
                      className={`mb-3 font-mono text-[10px] uppercase tracking-[0.2em] ${
                        isDark ? 'text-slate-400' : 'text-stone-500'
                      }`}
                    >
                      Verified Evidence &amp; Citations ({challenge.citations.length})
                    </p>
                    <div
                      className={`grid grid-cols-1 gap-3 ${
                        challenge.citations.length === 1
                          ? 'sm:grid-cols-1'
                          : 'sm:grid-cols-2'
                      }`}
                    >
                      {challenge.citations.map((cite, citeIdx) => {
                        const isThirdOdd =
                          challenge.citations.length === 3 && citeIdx === 2;
                        const displaySource = cite.source.includes(cite.date)
                          ? cite.source
                          : `${cite.source} (${cite.date})`;

                        return (
                          <a
                            key={`${cite.source}-${cite.metric}`}
                            href={cite.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group flex flex-col justify-between rounded-xl border p-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                              isThirdOdd ? 'sm:col-span-2' : ''
                            } ${
                              isDark
                                ? 'border-slate-800/90 bg-slate-900/55 hover:border-[#E2C792]/50 hover:bg-slate-900 focus-visible:outline-[#E2C792]'
                                : 'border-stone-300/90 bg-white/85 hover:border-stone-900/60 hover:bg-white focus-visible:outline-stone-900'
                            }`}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <span
                                  className={`font-mono text-[11px] font-medium ${
                                    isDark ? 'text-slate-300' : 'text-stone-700'
                                  }`}
                                >
                                  {displaySource}
                                </span>
                                <ArrowUpRight
                                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                                    isDark ? 'text-[#E2C792]' : 'text-stone-700'
                                  }`}
                                  aria-hidden="true"
                                />
                              </div>
                              <p
                                className={`mt-2 font-mono text-sm font-semibold tabular-nums ${
                                  isDark ? 'text-[#E2C792]' : 'text-stone-900'
                                }`}
                              >
                                {cite.metric}
                              </p>
                              <p
                                className={`mt-1.5 text-xs leading-relaxed ${
                                  isDark ? 'text-slate-400' : 'text-stone-600'
                                }`}
                              >
                                {cite.detail}
                              </p>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            ))}

            {/* Concluding Synthesis Block */}
            <section
              aria-labelledby="five-layer-synthesis-heading"
              className={`rounded-2xl border p-6 sm:p-8 ${
                isDark
                  ? 'border-[#E2C792]/40 bg-slate-900/70'
                  : 'border-stone-400/70 bg-white/90'
              }`}
            >
              <p
                className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
                  isDark ? 'text-[#E2C792]' : 'text-stone-600'
                }`}
              >
                Concluding Synthesis
              </p>
              <SynthesisTitleTag
                id="five-layer-synthesis-heading"
                className={`mt-2.5 font-serif text-2xl font-medium tracking-tight sm:text-3xl ${
                  isDark ? 'text-slate-50' : 'text-stone-900'
                }`}
              >
                {MANIFESTO_SYNTHESIS.title}
              </SynthesisTitleTag>
              <p
                className={`mt-4 text-base leading-[1.82] ${
                  isDark ? 'text-slate-300' : 'text-stone-800'
                }`}
              >
                {MANIFESTO_SYNTHESIS.leadSentence} {MANIFESTO_SYNTHESIS.closingPrefix}
                <em className="font-serif italic">{MANIFESTO_SYNTHESIS.closingItalicOne}</em>
                {MANIFESTO_SYNTHESIS.closingMiddle}
                <em className="font-serif italic">{MANIFESTO_SYNTHESIS.closingItalicTwo}</em>
                {MANIFESTO_SYNTHESIS.closingSuffix}
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
