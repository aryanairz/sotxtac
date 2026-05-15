"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const STORAGE_KEY = "stx_age_verified";

export default function AgeGate() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [declined, setDeclined] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const verified = window.sessionStorage.getItem(STORAGE_KEY) === "true";
      if (!verified) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!mounted || !open) return null;

  const handleYes = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* ignore — storage may be disabled */
    }
    setOpen(false);
  };

  const handleNo = () => {
    // Browsers block window.close() on tabs not opened by JS, so we attempt
    // it (works for popups / OAuth-style tabs) and otherwise show a dead-end
    // screen the visitor can't dismiss.
    window.close();
    setDeclined(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black px-5"
    >
      <div className="w-full max-w-xl border border-ink-700 bg-ink-900 p-8 sm:p-12 text-center">
        <div className="mx-auto mb-8 flex items-center justify-center">
          <Image
            src="/logo-white.png"
            alt="South Texas Tactical"
            width={1069}
            height={180}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </div>

        {declined ? (
          <>
            <h2
              id="age-gate-title"
              className="heading-xl text-2xl sm:text-3xl leading-tight"
            >
              Access Denied
            </h2>
            <p className="mt-5 text-sm sm:text-base text-muted leading-relaxed">
              You must be of legal age to purchase firearms in your state to
              view this site. You may now close this tab.
            </p>
          </>
        ) : (
          <>
            <h2
              id="age-gate-title"
              className="heading-xl text-2xl sm:text-3xl leading-tight"
            >
              Are you of legal age to purchase firearms in your state?
            </h2>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleYes}
                className="btn-primary w-full sm:w-auto"
              >
                Yes, Enter Site
              </button>
              <button
                type="button"
                onClick={handleNo}
                className="btn-outline w-full sm:w-auto"
              >
                No
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
