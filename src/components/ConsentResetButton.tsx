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
        window.location.reload();
      }}
      className="btn-secondary px-3 py-2 text-[11px]"
    >
      Reset analytics choice
    </button>
  );
}
