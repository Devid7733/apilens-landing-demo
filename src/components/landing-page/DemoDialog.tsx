"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Sparkles, X } from "lucide-react";

export type DemoActionKind = "sign-in" | "get-started" | "create-project";

type DemoContextValue = {
  openDemo: (kind: DemoActionKind) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

const copyByKind: Record<DemoActionKind, { badge: string; title: string; body: string }> = {
  "sign-in": {
    badge: "Landing Page Demo",
    title: "Sign in is disabled in this demo",
    body: "This deployment showcases the APILens landing page only. In the full platform, signing in takes you to your API workspaces, schema diff history, and review approvals.",
  },
  "get-started": {
    badge: "Landing Page Demo",
    title: "Account sign-up is disabled in this demo",
    body: "This deployment showcases the APILens landing page only. Explore the interactive diff preview, features, dashboard showcase, and FAQ right on this page.",
  },
  "create-project": {
    badge: "Landing Page Demo",
    title: "Project creation is disabled in this demo",
    body: "This deployment showcases the APILens landing page only. In the full platform, this launches a new project where you can upload OpenAPI specs and compare versions with AI.",
  },
};

export function DemoDialogProvider({ children }: { children: ReactNode }) {
  const [kind, setKind] = useState<DemoActionKind | null>(null);
  const openDemo = useCallback((next: DemoActionKind) => setKind(next), []);
  const close = useCallback(() => setKind(null), []);

  useEffect(() => {
    if (!kind) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [kind, close]);

  const copy = kind ? copyByKind[kind] : null;

  function jumpTo(hash: string) {
    close();
    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    });
  }

  return (
    <DemoContext value={{ openDemo }}>
      {children}
      {copy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apilens-demo-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-xs"
          onClick={close}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-emerald-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={close}
              className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-emerald-50 hover:text-slate-900"
            >
              <X className="size-4" />
            </button>

            <div className="flex items-start gap-3.5 pr-8">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <Sparkles className="size-5" />
              </span>
              <div className="flex flex-col gap-1">
                <span className="inline-flex w-fit rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-700 uppercase">
                  {copy.badge}
                </span>
                <h2 id="apilens-demo-title" className="text-lg font-bold text-text-color">
                  {copy.title}
                </h2>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-description-color">{copy.body}</p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => jumpTo("#dashboard")}
                className="rounded-xl border border-emerald-200 px-4 py-2 text-sm font-semibold text-text-color transition hover:border-primary-color hover:text-primary-color"
              >
                View Dashboard
              </button>
              <button
                type="button"
                onClick={close}
                className="rounded-xl bg-primary-color px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </DemoContext>
  );
}

export function useDemoDialog(): DemoContextValue {
  const ctx = use(DemoContext);
  if (!ctx) throw new Error("useDemoDialog must be used inside DemoDialogProvider");
  return ctx;
}

type DemoTriggerProps = Omit<ComponentPropsWithoutRef<"button">, "type"> & {
  demo: DemoActionKind;
};

export function DemoTrigger({ demo, onClick, ...props }: DemoTriggerProps) {
  const { openDemo } = useDemoDialog();

  return (
    <button
      type="button"
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) openDemo(demo);
      }}
    />
  );
}
