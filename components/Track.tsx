"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type AnchorHTMLAttributes } from "react";

/** The same page opened again in this tab within 30 minutes (reload, back button) is not counted twice. */
function seenRecently(path: string): boolean {
  try {
    const key = `pv:${path}`;
    const last = Number(sessionStorage.getItem(key) ?? 0);
    if (Date.now() - last < 30 * 60 * 1000) return true;
    sessionStorage.setItem(key, String(Date.now()));
  } catch {
    // storage blocked: count it
  }
  return false;
}

function send(kind: "view" | "whatsapp", ref = "") {
  try {
    if (navigator.doNotTrack === "1") return; // respect the browser's Do Not Track setting
    // Crawlers that run scripts (Googlebot, headless browsers) are never counted, so skip the server call altogether.
    if (navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|pingdom|monitor|preview/i.test(navigator.userAgent)) return;
    if (kind === "view" && seenRecently(location.pathname)) return; // fewer server calls
    const body = JSON.stringify({ kind, path: location.pathname, lang: document.documentElement.lang, ref });
    // text/plain keeps this a "simple" request, so the browser sends it without a preflight
    if (!navigator.sendBeacon?.("/api/collect", new Blob([body], { type: "text/plain" }))) {
      void fetch("/api/collect", { method: "POST", body, keepalive: true });
    }
  } catch {
    // analytics must never break the page
  }
}

/** Counts a page view on every navigation. No cookies, no personal data. */
export function Track() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    send("view", first.current ? document.referrer : "");
    first.current = false;
  }, [path]);
  return null;
}

/** A link that counts a click (for example, on WhatsApp). */
export function TrackedLink({ event = "whatsapp", onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { event?: "whatsapp" }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        send(event);
        onClick?.(e);
      }}
    />
  );
}
