import { useState } from "react";
import { Settings as SettingsIcon, CheckCircle2 } from "lucide-react";

const Settings = () => {
  const [compactMode, setCompactMode] = useState(
    localStorage.getItem("compactMode") === "true"
  );
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem("compactMode", String(compactMode));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <SettingsIcon className="h-6 w-6 text-indigo-600" />
          Settings
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage your application preferences.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Compact Table Density
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Save preference for denser table rows in student lists.
            </p>
          </div>
          <input
            type="checkbox"
            checked={compactMode}
            onChange={(e) => setCompactMode(e.target.checked)}
            aria-label="Compact Table Density"
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
          />
        </div>

        <div className="pt-4 border-t border-slate-200 flex items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            Save Preferences
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-sm text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              Saved!
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
