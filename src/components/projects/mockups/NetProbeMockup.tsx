"use client";

export default function NetProbeMockup() {
  const hosts = [
    { ip: "192.168.1.1", hostname: "gateway.local", ports: 4, os: "Linux 5.x", vulns: 0 },
    { ip: "192.168.1.10", hostname: "web-server", ports: 7, os: "Ubuntu 22.04", vulns: 2 },
    { ip: "192.168.1.20", hostname: "db-primary", ports: 3, os: "CentOS 8", vulns: 1 },
    { ip: "192.168.1.30", hostname: "mail-server", ports: 5, os: "Debian 12", vulns: 3 },
    { ip: "192.168.1.50", hostname: "dev-box", ports: 12, os: "macOS 14.x", vulns: 0 },
  ];

  const ports = [
    { port: 22, service: "SSH", version: "OpenSSH 9.6", state: "open", vuln: null },
    { port: 80, service: "HTTP", version: "nginx 1.25.3", state: "open", vuln: null },
    { port: 443, service: "HTTPS", version: "nginx 1.25.3", state: "open", vuln: "CVE-2024-21762" },
    { port: 3306, service: "MySQL", version: "8.0.35", state: "open", vuln: null },
    { port: 6379, service: "Redis", version: "7.2.3", state: "open", vuln: "CVE-2023-44487" },
    { port: 8080, service: "HTTP Alt", version: "Tomcat 10.1", state: "filtered", vuln: null },
  ];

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
          NetProbe — Scan Results: 192.168.1.0/24
        </span>
        <div className="ml-auto font-mono text-[10px] text-gray-500">
          23 hosts | 147 ports | 6 vulns
        </div>
      </div>

      <div className="p-4">
        {/* Scan progress */}
        <div className="mb-4 rounded-lg border border-green-400/20 bg-green-400/5 p-3">
          <div className="mb-1 flex items-center justify-between font-mono text-xs">
            <span className="text-green-400">Scan Complete</span>
            <span className="text-gray-400">Duration: 8m 42s</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-cyan-400 to-green-400" />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[9px] text-gray-500">
            <span>Phase 3/3 — Service Enumeration</span>
            <span>100%</span>
          </div>
        </div>

        {/* Host discovery */}
        <div className="mb-4 rounded-lg border border-white/5">
          <div className="border-b border-white/10 px-3 py-2 font-mono text-[10px] text-gray-500">
            DISCOVERED HOSTS
          </div>
          <div className="overflow-x-auto">
            <div className="grid min-w-[480px] grid-cols-[120px_1fr_50px_80px_50px] gap-2 border-b border-white/10 px-3 py-1.5 font-mono text-[9px] text-gray-600">
              <span>IP</span>
              <span>HOSTNAME</span>
              <span>PORTS</span>
              <span>OS</span>
              <span>VULNS</span>
            </div>
            {hosts.map((h) => (
              <div
                key={h.ip}
                className="grid min-w-[480px] grid-cols-[120px_1fr_50px_80px_50px] gap-2 border-b border-white/5 px-3 py-1.5 font-mono text-[11px] last:border-0"
              >
                <span className="text-cyan-400">{h.ip}</span>
                <span className="text-gray-300">{h.hostname}</span>
                <span className="text-gray-400">{h.ports}</span>
                <span className="text-gray-500">{h.os}</span>
                <span className={h.vulns > 0 ? "text-red-400" : "text-green-400"}>
                  {h.vulns}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Port table */}
        <div className="rounded-lg border border-white/5">
          <div className="border-b border-white/10 px-3 py-2 font-mono text-[10px] text-gray-500">
            PORT DETAILS — 192.168.1.10 (web-server)
          </div>
          <div className="overflow-x-auto">
            <div className="grid min-w-[480px] grid-cols-[50px_70px_1fr_60px_120px] gap-2 border-b border-white/10 px-3 py-1.5 font-mono text-[9px] text-gray-600">
              <span>PORT</span>
              <span>SERVICE</span>
              <span>VERSION</span>
              <span>STATE</span>
              <span>VULNERABILITY</span>
            </div>
            {ports.map((p) => (
              <div
                key={p.port}
                className="grid min-w-[480px] grid-cols-[50px_70px_1fr_60px_120px] gap-2 border-b border-white/5 px-3 py-1.5 font-mono text-[11px] last:border-0"
              >
                <span className="text-cyan-400">{p.port}</span>
                <span className="text-gray-300">{p.service}</span>
                <span className="text-gray-400">{p.version}</span>
                <span className={p.state === "open" ? "text-green-400" : "text-yellow-400"}>
                  {p.state}
                </span>
                <span className={p.vuln ? "text-red-400" : "text-gray-600"}>
                  {p.vuln || "—"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
