"use client";

import { ANALYTICS_CONSENT_KEY } from "@/lib/analytics";

export function ConsentResetButton() {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          window.localStorage.removeItem(ANALYTICS_CONSENT_KEY);
        } catch {
          // Storage blocked — nothing stored to clear.
        }
        try {
          const host = window.location.hostname;
          const domains = ["", `; domain=${host}`, `; domain=.${host}`];
          for (const part of document.cookie.split(";")) {
            const name = part.split("=")[0]?.trim();
            if (!name) continue;
            if (name === "_ga" || name === "_gid" || name.startsWith("_ga_")) {
              for (const domain of domains) {
                document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
              }
            }
          }
        } catch {
          // Cookie access blocked — still reload to stop loading GA.
        }
        window.location.reload();
      }}
      className="btn-secondary px-3 py-2 text-[11px]"
    >
      Reset analytics choice
    </button>
  );
}
