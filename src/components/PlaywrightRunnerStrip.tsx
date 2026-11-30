"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Play, RotateCcw, Terminal } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import MotionReveal from "./MotionReveal";

interface SpecStep {
  id: string;
  file: string;
  title: string;
  duration: string;
}

interface SpecSuite {
  id: string;
  label: string;
  command: string;
  totalTime: string;
  steps: SpecStep[];
}

const SUITES: SpecSuite[] = [
  {
    id: "hikode",
    label: "hikode.spec.ts",
    command: "npx playwright test tests/hikode.spec.ts --project=chromium",
    totalTime: "3.9s",
    steps: [
      {
        id: "hk-1",
        file: "auth.spec.ts:12",
        title: "User login with valid credentials & session check",
        duration: "0.8s",
      },
      {
        id: "hk-2",
        file: "jobs.spec.ts:29",
        title: "Search QA roles & filter by location",
        duration: "1.1s",
      },
      {
        id: "hk-3",
        file: "apply.spec.ts:44",
        title: "Submit job application & verify confirmation toast",
        duration: "1.2s",
      },
      {
        id: "hk-4",
        file: "api.spec.ts:18",
        title: "POST /api/apply returns 201 Created payload",
        duration: "0.8s",
      },
    ],
  },
  {
    id: "nso",
    label: "nso-waffle.spec.ts",
    command: "npx playwright test tests/nso-waffle.spec.ts --project=chromium",
    totalTime: "4.2s",
    steps: [
      {
        id: "nso-1",
        file: "store.spec.ts:15",
        title: "Store creation onboarding & location mapping",
        duration: "1.0s",
      },
      {
        id: "nso-2",
        file: "middleware.spec.ts:31",
        title: "POS terminal to central inventory sync check",
        duration: "1.1s",
      },
      {
        id: "nso-3",
        file: "invoice.spec.ts:52",
        title: "Invoice GST breakdown & discount calculation",
        duration: "1.2s",
      },
      {
        id: "nso-4",
        file: "indent.spec.ts:68",
        title: "Purchase entry & return updates stock accurately",
        duration: "0.9s",
      },
    ],
  },
  {
    id: "burger",
    label: "burger-storm.spec.ts",
    command: "npx playwright test tests/burger-storm.spec.ts --project=chromium",
    totalTime: "3.7s",
    steps: [
      {
        id: "bk-1",
        file: "order-flow.spec.ts:10",
        title: "Order placement redirects user to Burger Storm game",
        duration: "0.9s",
      },
      {
        id: "bk-2",
        file: "BK-REG-002",
        title: "Username rejects special chars (@#$%^&*) on signup",
        duration: "0.8s",
      },
      {
        id: "bk-3",
        file: "BK-WDR-003",
        title: "Leaderboard retains entry during 30-day period",
        duration: "1.0s",
      },
      {
        id: "bk-4",
        file: "gameplay.spec.ts:37",
        title: "14 worlds, power-ups & daily challenge scoring rules",
        duration: "1.0s",
      },
    ],
  },
];

export default function PlaywrightRunnerStrip() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const hasAutoPlayedRef = useRef(false);

  const [activeSuiteId, setActiveSuiteId] = useState<string>("hikode");
  const [visibleCount, setVisibleCount] = useState<number>(4);
  const [running, setRunning] = useState<boolean>(false);

  const activeSuite = SUITES.find((s) => s.id === activeSuiteId) ?? SUITES[0];

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const runSuite = useCallback(
    (suite: SpecSuite) => {
      clearTimers();

      if (reduceMotion) {
        setVisibleCount(suite.steps.length);
        setRunning(false);
        return;
      }

      setRunning(true);
      setVisibleCount(0);

      suite.steps.forEach((_, index) => {
        const timerId = window.setTimeout(() => {
          setVisibleCount(index + 1);
          if (index === suite.steps.length - 1) {
            setRunning(false);
          }
        }, (index + 1) * 420);
        timersRef.current.push(timerId);
      });
    },
    [clearTimers, reduceMotion]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAutoPlayedRef.current) {
          hasAutoPlayedRef.current = true;
          runSuite(SUITES[0]);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, [clearTimers, runSuite]);

  const handleSelectSuite = (suite: SpecSuite) => {
    setActiveSuiteId(suite.id);
    runSuite(suite);
  };

  const progressPercent = Math.round(
    (visibleCount / activeSuite.steps.length) * 100
  );

  return (
    <MotionReveal variant="fadeUp" delay={0.08} className="mt-8 sm:mt-10">
      <div
        ref={containerRef}
        className="overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm"
      >
        {/* Terminal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-card-border/70 bg-background/50 px-4 py-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary-light">
              <Terminal size={13} aria-hidden />
              Playwright Runner
            </span>
            <div className="flex flex-wrap items-center gap-1.5" role="tablist">
              {SUITES.map((suite) => {
                const active = suite.id === activeSuite.id;
                return (
                  <button
                    key={suite.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectSuite(suite)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                      active
                        ? "bg-primary text-white shadow-xs"
                        : "border border-card-border bg-card text-muted hover:text-foreground"
                    }`}
                  >
                    {suite.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => runSuite(activeSuite)}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-light transition hover:bg-primary hover:text-white"
          >
            {running ? (
              <RotateCcw size={12} className="animate-spin" aria-hidden />
            ) : (
              <Play size={12} aria-hidden />
            )}
            {running ? "Running..." : "Re-run Suite"}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-0.5 w-full bg-card-border/40">
          <div
            className="h-full bg-emerald-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Command & Output Lines */}
        <div className="space-y-2.5 px-4 py-4 font-mono text-xs sm:px-5">
          <div className="flex items-center gap-2 text-muted">
            <span className="text-primary-light">$</span>
            <span className="truncate">{activeSuite.command}</span>
          </div>

          <p className="text-[11px] text-muted">
            Running {activeSuite.steps.length} tests using 2 workers
          </p>

          <ul className="space-y-1.5 pt-1" aria-live="polite">
            {activeSuite.steps.slice(0, visibleCount).map((step) => (
              <li
                key={step.id}
                className="flex items-start justify-between gap-3 text-emerald-400"
              >
                <span className="flex items-start gap-2 min-w-0">
                  <CheckCircle2
                    size={14}
                    className="mt-0.5 shrink-0 text-emerald-400"
                    aria-hidden
                  />
                  <span className="break-words text-foreground/90">
                    <span className="text-muted">[chromium] › {step.file} — </span>
                    {step.title}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums text-[11px] text-muted">
                  ({step.duration})
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-card-border/60 bg-background/40 px-4 py-2.5 text-xs text-muted sm:px-5">
          <span>Page Object Model (POM) · TypeScript · Allure Reports</span>
          <span
            className={`font-semibold ${
              running ? "text-amber-400" : "text-emerald-400"
            }`}
          >
            {running
              ? `Running (${visibleCount}/${activeSuite.steps.length})...`
              : `${activeSuite.steps.length} passed (${activeSuite.totalTime})`}
          </span>
        </div>
      </div>
    </MotionReveal>
  );
}
