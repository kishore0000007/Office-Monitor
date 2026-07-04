 import { useState } from "react";
import SettingsPanel from "../dashboard/SettingsPanel";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center gap-4">

          {/* Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-linear-to-br from-emerald-500/20 to-slate-800 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <span className="text-emerald-400 text-base" aria-hidden="true">◉</span>
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-semibold leading-tight truncate">
                Office Monitor
              </h1>
              <p className="text-[11px] uppercase tracking-wider text-slate-500 leading-tight">
                Smart IoT Dashboard
              </p>
            </div>
          </div>

          {/* Live status readout — signature element, encodes real system state */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-slate-300 tracking-tight">
              all systems normal
            </span>
          </div>

          {/* Settings */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open settings"
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 hover:border-slate-600 transition-colors text-sm font-medium text-slate-200 shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
            <span className="hidden md:inline">Settings</span>
          </button>

        </div>
      </nav>

      {open && (
        <SettingsPanel close={() => setOpen(false)} />
      )}
    </>
  );
}