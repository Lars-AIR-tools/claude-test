"use client";

export default function SecureVaultMockup() {
  const files = [
    { name: "credentials.db", size: "2.4 MB", status: "encrypted", date: "2024-12-14" },
    { name: "ssh_keys.vault", size: "847 KB", status: "encrypted", date: "2024-12-13" },
    { name: "api_tokens.enc", size: "124 KB", status: "encrypted", date: "2024-12-12" },
    { name: "recovery.key", size: "4 KB", status: "locked", date: "2024-12-10" },
    { name: "team_shared.vault", size: "1.1 MB", status: "syncing", date: "2024-12-15" },
  ];

  const stats = [
    { label: "Total Entries", value: "247" },
    { label: "Vault Health", value: "97.6%" },
    { label: "Last Audit", value: "2h ago" },
    { label: "Breach Alerts", value: "0" },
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
          SecureVault — Encryption Dashboard
        </span>
        <div className="ml-auto flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          <span className="font-mono text-[10px] text-green-400">VAULT UNLOCKED</span>
        </div>
      </div>

      <div className="p-4">
        {/* Stats row */}
        <div className="mb-4 grid grid-cols-4 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-white/5 bg-white/5 p-3 text-center"
            >
              <div className="font-mono text-lg font-bold text-cyan-400">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] text-gray-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Encryption status bar */}
        <div className="mb-4 rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs text-cyan-400">
              AES-256-GCM + Argon2id
            </span>
            <span className="font-mono text-[10px] text-gray-400">
              Key derived: 743ms
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-cyan-400 to-green-400" />
          </div>
        </div>

        {/* File list */}
        <div className="rounded-lg border border-white/5">
          <div className="grid grid-cols-[1fr_80px_80px_90px] gap-2 border-b border-white/10 px-3 py-2 font-mono text-[10px] text-gray-500">
            <span>FILE</span>
            <span>SIZE</span>
            <span>STATUS</span>
            <span>MODIFIED</span>
          </div>
          {files.map((file) => (
            <div
              key={file.name}
              className="grid grid-cols-[1fr_80px_80px_90px] gap-2 border-b border-white/5 px-3 py-2 font-mono text-xs last:border-0"
            >
              <span className="text-gray-300">{file.name}</span>
              <span className="text-gray-500">{file.size}</span>
              <span
                className={
                  file.status === "encrypted"
                    ? "text-green-400"
                    : file.status === "syncing"
                      ? "text-yellow-400"
                      : "text-cyan-400"
                }
              >
                {file.status}
              </span>
              <span className="text-gray-500">{file.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
