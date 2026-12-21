"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";

type Choice = "granted" | "denied";

const COOKIE_NAME = "cookie_consent";
const SIX_MONTHS_IN_SECONDS = 60 * 60 * 24 * 182;
const ROOT_DOMAIN = new URL(DATA.url).hostname;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The saved choice, or null if the visitor hasn't made one. */
function readChoice(): Choice | null {
  const value = document.cookie.match(/(?:^|; )cookie_consent=([^;]*)/)?.[1];
  return value === "granted" || value === "denied" ? value : null;
}

/** On the live site, cookies cover subdomains too, so pay.* doesn't ask again. */
function domainAttribute() {
  const { hostname } = window.location;
  return hostname === ROOT_DOMAIN || hostname.endsWith(`.${ROOT_DOMAIN}`)
    ? `; domain=${ROOT_DOMAIN}`
    : "";
}

function saveChoice(choice: Choice) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${COOKIE_NAME}=${choice}; path=/; max-age=${SIX_MONTHS_IN_SECONDS}; samesite=lax${secure}${domainAttribute()}`;
  listeners.forEach((listener) => listener());
}

/** Stops Google Analytics on this page and deletes the cookies it set. */
function stopGoogleAnalytics() {
  Object.assign(window, { [`ga-disable-${DATA.gaMeasurementId}`]: true });
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; path=/; max-age=0${domainAttribute()}`;
    }
  }
}

/**
 * Asks before loading Google Analytics: nothing is requested from Google until
 * the visitor accepts. The "Cookie settings" button lets them change their mind.
 */
export function CookieConsent() {
  // undefined while rendering on the server, so the banner isn't in the static HTML.
  const choice = useSyncExternalStore<Choice | null | undefined>(
    subscribe,
    readChoice,
    () => undefined,
  );
  const [reopened, setReopened] = useState(false);
  const settingsButton = useRef<HTMLButtonElement>(null);

  const choose = (next: Choice) => {
    const withdrawn = choice === "granted" && next === "denied";
    saveChoice(next);
    if (withdrawn) {
      stopGoogleAnalytics();
      // The script can't be unloaded, so start again without it.
      window.location.reload();
      return;
    }
    if (reopened) settingsButton.current?.focus();
    setReopened(false);
  };

  return (
    <>
      <button
        ref={settingsButton}
        type="button"
        onClick={() => setReopened(true)}
        className="cursor-pointer rounded-sm text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Cookie settings
      </button>

      {(choice === null || reopened) && (
        <section
          aria-label="Cookie consent"
          tabIndex={-1}
          ref={(element) => {
            // Only take focus when the visitor asked for the banner.
            if (reopened) element?.focus();
          }}
          className="fixed inset-x-4 bottom-22 mx-auto flex max-w-xl flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground shadow-lg outline-none sm:flex-row sm:items-center sm:gap-5"
        >
          <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
            May I use Google Analytics cookies to see how people find and use
            this site? They stay off unless you accept.{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Privacy policy
            </Link>
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 cursor-pointer"
              onClick={() => choose("denied")}
            >
              Decline
            </Button>
            <Button
              variant="outline"
              className="flex-1 cursor-pointer"
              onClick={() => choose("granted")}
            >
              Accept
            </Button>
          </div>
        </section>
      )}

      {choice === "granted" && (
        <GoogleAnalytics gaId={DATA.gaMeasurementId} />
      )}
    </>
  );
}
