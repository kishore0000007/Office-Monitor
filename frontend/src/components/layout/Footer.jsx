 export default function Footer({
  backendOnline = true,
  socketConnected = true,
  version = "2.0",
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white mt-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto py-10 px-6 grid md:grid-cols-3 gap-8">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-emerald-500/20 to-slate-800 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <span className="text-emerald-400 text-sm" aria-hidden="true">◉</span>
            </div>
            <h2 className="text-lg font-semibold">Office Monitor</h2>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Smart office energy monitoring dashboard
          </p>
        </div>

        {/* Dashboard links */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Dashboard
          </h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li className="hover:text-slate-200 transition-colors cursor-default">Real-time monitoring</li>
            <li className="hover:text-slate-200 transition-colors cursor-default">Power analytics</li>
            <li className="hover:text-slate-200 transition-colors cursor-default">Socket.IO updates</li>
            <li className="hover:text-slate-200 transition-colors cursor-default">Device statistics</li>
          </ul>
        </div>

        {/* System status — reflects real connection state via props */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            System status
          </h3>
          <div className="space-y-2.5">
            <StatusRow label="Backend" online={backendOnline} />
            <StatusRow label="Socket connection" online={socketConnected} />
          </div>
          <p className="text-xs font-mono text-slate-600 mt-4">
            v{version}
          </p>
        </div>

      </div>

      <div className="border-t border-slate-800 text-center py-4 text-sm text-slate-500">
        © {year} Office Monitor. All rights reserved.
      </div>
    </footer>
  );
}

function StatusRow({ label, online }) {
  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-2 w-2 shrink-0">
        {online && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex rounded-full h-2 w-2 ${
            online ? "bg-emerald-400" : "bg-red-500"
          }`}
        />
      </span>
      <span className={`text-sm ${online ? "text-slate-300" : "text-red-400"}`}>
        {label} {online ? "online" : "offline"}
      </span>
    </div>
  );
}