 import { useState, useEffect } from "react";

const REFRESH_OPTIONS = [
  { label: "5 seconds", value: 5 },
  { label: "10 seconds", value: 10 },
  { label: "30 seconds", value: 30 },
  { label: "1 minute", value: 60 },
];

const DEFAULT_SETTINGS = {
  refreshInterval: 10,
  unit: "celsius",
  alertThreshold: 28,
  emailAlerts: true,
  pushAlerts: false,
};

export default function SettingsPanel({ close, onSave }) {
  const [settings, setSettings] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_SETTINGS;
    try {
      const saved = localStorage.getItem("officeMonitorSettings");
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Close on Escape
  useEffect(() => {
    const onKeyDown = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close]);

  const update = (key, value) => setSettings((s) => ({ ...s, [key]: value }));

  const handleSave = () => {
    try {
      localStorage.setItem("officeMonitorSettings", JSON.stringify(settings));
    } catch {}
    onSave?.(settings);
    close();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4"
      onClick={close}
    >
      <div
        className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">Settings</h2>
          <button
            onClick={close}
            aria-label="Close settings"
            className="text-slate-400 hover:text-slate-700 transition-colors text-xl leading-none"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">

          {/* Refresh interval */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Refresh interval
            </label>
            <select
              value={settings.refreshInterval}
              onChange={(e) => update("refreshInterval", Number(e.target.value))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {REFRESH_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Temperature unit */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Temperature unit
            </label>
            <div className="flex rounded-lg border border-slate-300 overflow-hidden text-sm">
              {["celsius", "fahrenheit"].map((u) => (
                <button
                  key={u}
                  onClick={() => update("unit", u)}
                  className={`flex-1 py-2 transition-colors ${
                    settings.unit === u
                      ? "bg-emerald-600 text-white"
                      : "bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {u === "celsius" ? "°C" : "°F"}
                </button>
              ))}
            </div>
          </div>

          {/* Alert threshold */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Alert threshold
              </label>
              <span className="text-sm font-mono text-slate-500">
                {settings.alertThreshold}°{settings.unit === "celsius" ? "C" : "F"}
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={40}
              step={1}
              value={settings.alertThreshold}
              onChange={(e) => update("alertThreshold", Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>

          {/* Notifications */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">
              Notifications
            </label>
            <div className="space-y-3">
              <ToggleRow
                label="Email alerts"
                checked={settings.emailAlerts}
                onChange={(v) => update("emailAlerts", v)}
              />
              <ToggleRow
                label="Push alerts"
                checked={settings.pushAlerts}
                onChange={(v) => update("pushAlerts", v)}
              />
            </div>
          </div>

        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={close}
            className="flex-1 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-600">{label}</span>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-6 rounded-full transition-colors ${
          checked ? "bg-emerald-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}