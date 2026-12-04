"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/layout/wordmark";
import { loginCmsAction, type AuthState } from "@/lib/cms/actions";

export function CmsLogin({ configured }: { configured: boolean }) {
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

      <section className="relative min-h-[75vh] flex items-center justify-center py-16">
      <div className="absolute inset-0 blueprint opacity-60" aria-hidden />
      <div className="shell relative flex justify-center">
        <div className="w-full max-w-md rounded-sm border border-line bg-paper/95 backdrop-blur-md p-8 md:p-10 shadow-[0_24px_60px_-24px_rgba(6,24,46,0.14)]">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-signal" aria-hidden />
            <p className="annotation text-signal">CITECH Studio // CMS</p>
          </div>

          <h1 className="display-md mt-4">Sign in to manage content.</h1>
          <p className="mt-2 text-sm text-graphite">
            Publish, edit, and organize Notes and Case Studies.
          </p>

          {!configured && (
            <div className="mt-5 rounded-sm border border-signal/30 bg-wash/70 p-3.5 text-xs text-ink">
              <p className="font-mono font-medium text-signal">
                CMS_PASS not configured
              </p>
              <p className="mt-1 text-graphite">
                Set <code className="font-mono text-ink">CMS_PASS</code> in{" "}
                <code className="font-mono text-ink">.env.local</code> (or server
                environment) and restart the app.
              </p>
            </div>
          )}

          <form action={action} className="mt-6 space-y-4">
            <div>
              <label htmlFor="cms-password" className="annotation block">
                Passphrase
              </label>
              <input
                id="cms-password"
                name="password"
                type="password"
                required
                autoFocus
                placeholder="Enter CMS passphrase"
                className="field mt-2"
              />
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
