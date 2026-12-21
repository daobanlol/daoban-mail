"use client";

import { useState } from "react";
import { useBranding } from "@/components/branding-provider";
import { LanguageSelector } from "@/components/language-selector";
import type { AuthShellProps } from "./types";

export function AuthShell({
  icon: Icon,
  title,
  description,
  children,
  footer,
  steps,
}: AuthShellProps) {
  const branding = useBranding();
  const [iconUrl, setIconUrl] = useState(branding.iconUrl);
  const [iconFailed, setIconFailed] = useState(false);
  const [brandingIconUrl, setBrandingIconUrl] = useState(branding.iconUrl);

  // Start over with the new icon whenever the branding icon changes.
  if (brandingIconUrl !== branding.iconUrl) {
    setBrandingIconUrl(branding.iconUrl);
    setIconUrl(branding.iconUrl);
    setIconFailed(false);
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-canvas px-4 pt-[max(2.5rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] text-fg">
      <main className="w-full max-w-[420px]">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center">
            {iconFailed ? (
              <Icon className="h-10 w-10 text-brand" />
            ) : (
              <img
                src={iconUrl}
                onError={() => {
                  if (iconUrl !== "/icon-96.png") setIconUrl("/icon-96.png");
                  else setIconFailed(true);
                }}
                alt=""
                className="h-12 w-12 object-contain"
              />
            )}
          </span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-brand">{branding.appName}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg">{title}</h1>
          {description && <p className="mt-2 max-w-sm text-base leading-6 text-fg-muted">{description}</p>}
        </div>

        <section className="mt-8 rounded-3xl bg-surface p-6 ring-1 ring-line sm:p-7">
          {steps && (
            <div className="mb-6 flex flex-wrap justify-center gap-2 text-xs font-semibold">
              {steps.map((step, index) => (
                <span key={step.label} className="flex items-center gap-2">
                  <span className={step.active ? "text-fg" : "text-fg-subtle"}>
                    {index + 1} {step.label}
                  </span>
                  {index < steps.length - 1 && <span className="text-fg-subtle">/</span>}
                </span>
              ))}
            </div>
          )}
          <div className="w-full">{children}</div>
        </section>
        {footer && <div className="mt-6 text-center text-sm font-medium text-fg-secondary">{footer}</div>}
        <div className="mt-8 flex justify-center">
          <LanguageSelector variant="text" />
        </div>
      </main>
    </div>
  );
}
