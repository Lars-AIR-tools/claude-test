"use client";

export default function ThreatMapMockup() {
  const threats = [
    { time: "14:32:07", source: "185.234.xx.xx", target: "US-EAST", type: "SSH Brute Force", severity: "high" },
    { time: "14:32:05", source: "91.121.xx.xx", target: "EU-WEST", type: "SQL Injection", severity: "critical" },
    { time: "14:32:03", source: "45.33.xx.xx", target: "AP-SOUTH", type: "Port Scan", severity: "medium" },
    { time: "14:32:01", source: "103.25.xx.xx", target: "US-WEST", type: "DNS Exfil", severity: "high" },
    { time: "14:31:58", source: "62.210.xx.xx", target: "EU-NORTH", type: "XSS Attempt", severity: "medium" },
  ];

  const metrics = [
    { label: "Events/sec", value: "2,847", trend: "up" },
    { label: "Active Threats", value: "34", trend: "up" },
    { label: "Blocked", value: "12.8K", trend: "down" },
    { label: "Feeds Online", value: "7/7", trend: "stable" },
  ];

  const severityColor = {
    critical: "text-red-400",
    high: "text-orange-400",
    medium: "text-yellow-400",
    low: "text-gray-400",
  };

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black/80">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <div className="h-3 w-3 rounded-full bg-green-500/80" />
        </div>
        <span className="ml-2 font-mono text-xs text-gray-400">
          ThreatMap — Global Threat Visualization
        </span>
        <div className="ml-auto flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" />
          <span className="font-mono text-[10px] text-red-400">THREAT LEVEL: ELEVATED</span>
        </div>
      </div>

      <div className="p-4">
        {/* Metrics */}
        <div className="mb-4 grid grid-cols-4 gap-3">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-white/5 bg-white/5 p-3 text-center"
            >
              <div className="font-mono text-lg font-bold text-cyan-400">
                {m.value}
              </div>
              <div className="flex items-center justify-center gap-1 font-mono text-[10px] text-gray-500">
                {m.label}
                <span className={m.trend === "up" ? "text-red-400" : m.trend === "down" ? "text-green-400" : "text-gray-500"}>
                  {m.trend === "up" ? "↑" : m.trend === "down" ? "↓" : "→"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Globe placeholder */}
        <div className="relative mb-4 flex h-40 items-center justify-center overflow-hidden rounded-lg border border-white/5 bg-gradient-to-b from-cyan-400/5 to-transparent">
          {/* Fake globe wireframe */}
          <div className="relative h-28 w-28">
            <div className="absolute inset-0 rounded-full border border-cyan-400/20" />
            <div className="absolute inset-2 rounded-full border border-cyan-400/15" />
            <div className="absolute inset-4 rounded-full border border-cyan-400/10" />
            {/* Horizontal lines */}
            <div className="absolute top-1/4 left-0 right-0 h-px bg-cyan-400/10" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-cyan-400/15" />
            <div className="absolute top-3/4 left-0 right-0 h-px bg-cyan-400/10" />
            {/* Vertical line */}
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-cyan-400/10" />
            {/* Attack dots */}
            <div className="absolute top-[30%] left-[25%] h-2 w-2 animate-pulse rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.6)]" />
            <div className="absolute top-[45%] left-[60%] h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400 shadow-[0_0_6px_rgba(251,146,60,0.6)]" />
            <div className="absolute top-[55%] left-[40%] h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-400 shadow-[0_0_6px_rgba(250,204,21,0.6)]" />
            <div className="absolute top-[35%] left-[70%] h-2 w-2 animate-pulse rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.6)]" />
          </div>
          {/* Arc lines */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 160">
            <path d="M 80,60 Q 150,20 220,50" fill="none" stroke="rgba(248,113,113,0.3)" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M 100,90 Q 160,130 230,80" fill="none" stroke="rgba(251,146,60,0.3)" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>

        {/* Real-time feed */}
        <div className="rounded-lg border border-white/5">
          <div className="border-b border-white/10 px-3 py-2 font-mono text-[10px] text-gray-500">
            REAL-TIME THREAT FEED
          </div>
          {threats.map((t, i) => (
            <div
              key={i}
              className="flex items-center gap-3 border-b border-white/5 px-3 py-1.5 font-mono text-[11px] last:border-0"
            >
              <span className="text-gray-600">{t.time}</span>
              <span className="text-gray-400">{t.source}</span>
              <span className="text-gray-600">→</span>
              <span className="text-gray-300">{t.target}</span>
              <span className={severityColor[t.severity as keyof typeof severityColor]}>{t.type}</span>
              <span className={`ml-auto rounded px-1.5 py-0.5 text-[9px] ${
                t.severity === "critical" ? "bg-red-400/20 text-red-400" :
                t.severity === "high" ? "bg-orange-400/20 text-orange-400" :
                "bg-yellow-400/20 text-yellow-400"
              }`}>
                {t.severity.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
