"use client";

export default function ShellGuardMockup() {
  const logLines = [
    { time: "14:32:07.234", level: "BLOCK", msg: "SQLi detected: UNION SELECT in param 'id'", ip: "185.234.xx.xx" },
    { time: "14:32:07.102", level: "ALLOW", msg: "GET /api/users — anomaly score: 0.12", ip: "10.0.1.45" },
    { time: "14:32:06.891", level: "BLOCK", msg: "Path traversal: ../../etc/passwd in URL", ip: "91.121.xx.xx" },
    { time: "14:32:06.743", level: "FLAG", msg: "Unusual header combination — score: 0.67", ip: "45.33.xx.xx" },
    { time: "14:32:06.512", level: "ALLOW", msg: "POST /api/login — anomaly score: 0.08", ip: "10.0.2.18" },
    { time: "14:32:06.201", level: "BLOCK", msg: "Command injection: ;cat /etc/shadow", ip: "103.25.xx.xx" },
    { time: "14:32:05.987", level: "ALLOW", msg: "GET /static/app.js — anomaly score: 0.02", ip: "10.0.1.92" },
    { time: "14:32:05.801", level: "BLOCK", msg: "XSS payload in body: <script>alert(", ip: "62.210.xx.xx" },
  ];

  const levelColor = {
    BLOCK: "text-red-400",
    ALLOW: "text-green-400",
    FLAG: "text-yellow-400",
  };

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black/90">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <div className="h-3 w-3 rounded-full bg-green-500/80" />
        </div>
        <span className="ml-2 font-mono text-xs text-gray-400">
          shellguard — threat detection
        </span>
        <div className="ml-auto flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          <span className="font-mono text-[10px] text-green-400">PROTECTING</span>
        </div>
      </div>

      <div className="p-3">
        {/* Status bar */}
        <div className="mb-3 flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-3 py-2">
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="text-green-400">
              Model: v47 <span className="text-gray-600">|</span> Threshold: 0.65
            </span>
          </div>
          <div className="flex gap-4 font-mono text-[11px]">
            <span className="text-red-400">847 blocked</span>
            <span className="text-yellow-400">1,203 flagged</span>
            <span className="text-green-400">1.2M passed</span>
          </div>
        </div>

        {/* Audit log */}
        <div className="rounded-lg border border-white/5 bg-black font-mono text-[11px]">
          <div className="border-b border-white/10 px-3 py-1.5 text-[10px] text-gray-500">
            LIVE AUDIT LOG
          </div>
          <div className="max-h-64 space-y-px p-1">
            {logLines.map((line, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded px-2 py-1 hover:bg-white/5"
              >
                <span className="text-gray-600">{line.time}</span>
                <span
                  className={`w-12 text-center font-bold ${levelColor[line.level as keyof typeof levelColor]}`}
                >
                  {line.level}
                </span>
                <span className="text-gray-500">{line.ip}</span>
                <span className="flex-1 truncate text-gray-300">{line.msg}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom stats */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-red-400/20 bg-red-400/5 p-2 text-center">
            <div className="font-mono text-sm font-bold text-red-400">48.6%</div>
            <div className="font-mono text-[9px] text-gray-500">SQLi</div>
          </div>
          <div className="rounded-lg border border-orange-400/20 bg-orange-400/5 p-2 text-center">
            <div className="font-mono text-sm font-bold text-orange-400">23.4%</div>
            <div className="font-mono text-[9px] text-gray-500">Path Traversal</div>
          </div>
          <div className="rounded-lg border border-yellow-400/20 bg-yellow-400/5 p-2 text-center">
            <div className="font-mono text-sm font-bold text-yellow-400">15.0%</div>
            <div className="font-mono text-[9px] text-gray-500">Cmd Injection</div>
          </div>
        </div>
      </div>
    </div>
  );
}
