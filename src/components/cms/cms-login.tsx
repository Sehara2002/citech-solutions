"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/layout/wordmark";
import { loginCmsAction, type AuthState } from "@/lib/cms/actions";

export function CmsLogin({ configured }: { configured: boolean }) {
  const [showPassword, setShowPassword] = useState(false);
  const [state, action, pending] = useActionState<AuthState, FormData>(
    loginCmsAction,
    { status: "idle" },
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-paper/88 backdrop-blur-lg shadow-[0_1px_0_var(--color-line)]">
        <div className="shell flex items-center justify-between h-16 md:h-20">
          <Wordmark />
          <Link
            href="/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary !py-2.5 !px-4"
          >
            View Main Site &nearr;
          </Link>
        </div>
      </header>

      <section className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-wash/25 py-12 font-sans md:min-h-[calc(100svh-5rem)] md:py-16">
        <div className="absolute inset-0 blueprint opacity-50" aria-hidden />
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-signal/5 blur-3xl"
          aria-hidden
        />
        <div className="shell relative flex justify-center">
          <div className="w-full max-w-lg rounded-sm border border-line bg-paper p-7 shadow-[0_24px_60px_-24px_rgba(6,24,46,0.18)] md:p-10">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden />
              <p className="annotation text-signal">CITECH Studio // CMS</p>
            </div>

            <h1 className="display-md mt-5">Sign in to manage content.</h1>
            <p className="mt-3 text-sm leading-relaxed text-graphite">
              Publish, edit, and organize notes, case studies, and team profiles.
            </p>

            {!configured && (
              <div className="mt-6 rounded-sm border border-signal/30 bg-wash/70 p-4 text-sm text-ink">
                <p className="font-mono text-xs font-medium text-signal">
                  CMS_PASS not configured
                </p>
                <p className="mt-2 text-graphite">
                  Set <code className="font-mono text-ink">CMS_PASS</code> in{" "}
                  <code className="font-mono text-ink">.env.local</code> (or the
                  server environment), then restart the app.
                </p>
              </div>
            )}

            <form action={action} className="mt-7 space-y-5">
              <div>
                <label htmlFor="cms-password" className="annotation block">
                  Passphrase
                </label>
                <div className="relative mt-2">
                  <input
                    id="cms-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter CMS passphrase"
                    className="field pr-12"
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Hide passphrase" : "Show passphrase"
                    }
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-1 text-graphite hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {showPassword ? (
                        <>
                          <path d="M3 3l18 18" />
                          <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                          <path d="M9.9 5.2A10.8 10.8 0 0112 5c5.5 0 9 7 9 7a15.8 15.8 0 01-3 3.8" />
                          <path d="M6.2 6.2C3.9 7.7 3 12 3 12s3.5 7 9 7a10.7 10.7 0 004.1-.8" />
                        </>
                      ) : (
                        <>
                          <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                          <circle cx="12" cy="12" r="2.5" />
                        </>
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              {state.status === "error" && state.message && (
                <p className="border-l-2 border-signal pl-3 text-sm text-signal">
                  {state.message}
                </p>
              )}

              <button
                type="submit"
                disabled={pending || !configured}
                className="btn btn-primary w-full justify-center"
              >
                {pending ? "Verifying..." : "Enter CMS"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
