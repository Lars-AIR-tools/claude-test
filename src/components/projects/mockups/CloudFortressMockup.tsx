"use client";

export default function CloudFortressMockup() {
  const findings = [
    { rule: "S3-001", resource: "legacy-exports", severity: "critical", desc: "Bucket is publicly readable" },
    { rule: "RDS-003", resource: "prod-db", severity: "critical", desc: "Public endpoint enabled" },
    { rule: "IAM-001", resource: "deploy-role", severity: "high", desc: "AdministratorAccess attached" },
    { rule: "EC2-007", resource: "bastion-sg", severity: "high", desc: "SSH open to 0.0.0.0/0" },
    { rule: "KMS-002", resource: "default-key", severity: "medium", desc: "Key rotation disabled" },
  ];

  const providers = [
    { name: "AWS", score: 87, resources: 1247, color: "text-orange-400" },
    { name: "GCP", score: 92, resources: 483, color: "text-blue-400" },
    { name: "Azure", score: 79, resources: 312, color: "text-cyan-400" },
  ];

  const sevColor = {
    critical: "bg-red-400/20 text-red-400",
    high: "bg-orange-400/20 text-orange-400",
    medium: "bg-yellow-400/20 text-yellow-400",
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
          CloudFortress — Security Posture Management
        </span>
      </div>

      <div className="p-4">
        {/* Provider scores */}
        <div className="mb-4 grid grid-cols-3 gap-3">
          {providers.map((p) => (
            <div
              key={p.name}
              className="rounded-lg border border-white/5 bg-white/5 p-3"
            >
              <div className="mb-1 flex items-center justify-between">
                <span className={`font-mono text-sm font-bold ${p.color}`}>
                  {p.name}
                </span>
                <span className="font-mono text-lg font-bold text-white">
                  {p.score}
                  <span className="text-xs text-gray-500">/100</span>
                </span>
              </div>
              <div className="mb-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-green-400"
                  style={{ width: `${p.score}%` }}
                />
              </div>
              <div className="font-mono text-[10px] text-gray-500">
                {p.resources} resources scanned
              </div>
            </div>
          ))}
        </div>

        {/* Node graph placeholder */}
        <div className="relative mb-4 flex h-28 items-center justify-center overflow-hidden rounded-lg border border-white/5 bg-gradient-to-b from-white/5 to-transparent">
          {/* Fake infrastructure nodes */}
          <svg className="h-full w-full" viewBox="0 0 400 112">
            {/* Connections */}
            <line x1="200" y1="30" x2="100" y2="56" stroke="rgba(0,255,170,0.2)" strokeWidth="1" />
            <line x1="200" y1="30" x2="300" y2="56" stroke="rgba(0,255,170,0.2)" strokeWidth="1" />
            <line x1="100" y1="56" x2="60" y2="86" stroke="rgba(0,255,170,0.15)" strokeWidth="1" />
            <line x1="100" y1="56" x2="140" y2="86" stroke="rgba(0,255,170,0.15)" strokeWidth="1" />
            <line x1="300" y1="56" x2="260" y2="86" stroke="rgba(248,113,113,0.3)" strokeWidth="1" />
            <line x1="300" y1="56" x2="340" y2="86" stroke="rgba(0,255,170,0.15)" strokeWidth="1" />
            {/* Nodes */}
            <circle cx="200" cy="30" r="6" fill="rgba(0,255,170,0.3)" stroke="rgba(0,255,170,0.6)" strokeWidth="1" />
            <circle cx="100" cy="56" r="5" fill="rgba(0,255,170,0.2)" stroke="rgba(0,255,170,0.4)" strokeWidth="1" />
            <circle cx="300" cy="56" r="5" fill="rgba(0,255,170,0.2)" stroke="rgba(0,255,170,0.4)" strokeWidth="1" />
            <circle cx="60" cy="86" r="4" fill="rgba(0,255,170,0.15)" stroke="rgba(0,255,170,0.3)" strokeWidth="1" />
            <circle cx="140" cy="86" r="4" fill="rgba(0,255,170,0.15)" stroke="rgba(0,255,170,0.3)" strokeWidth="1" />
            <circle cx="260" cy="86" r="4" fill="rgba(248,113,113,0.3)" stroke="rgba(248,113,113,0.6)" strokeWidth="1" />
            <circle cx="340" cy="86" r="4" fill="rgba(0,255,170,0.15)" stroke="rgba(0,255,170,0.3)" strokeWidth="1" />
            {/* Labels */}
            <text x="200" y="18" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">VPC</text>
            <text x="100" y="48" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">Subnet A</text>
            <text x="300" y="48" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">Subnet B</text>
            <text x="260" y="100" textAnchor="middle" fill="rgba(248,113,113,0.6)" fontSize="7" fontFamily="monospace">VULNERABLE</text>
          </svg>
        </div>

        {/* Findings table */}
        <div className="rounded-lg border border-white/5">
          <div className="grid grid-cols-[60px_1fr_70px_1fr] gap-2 border-b border-white/10 px-3 py-2 font-mono text-[10px] text-gray-500">
            <span>RULE</span>
            <span>RESOURCE</span>
            <span>SEVERITY</span>
            <span>DESCRIPTION</span>
          </div>
          {findings.map((f) => (
            <div
              key={f.rule}
              className="grid grid-cols-[60px_1fr_70px_1fr] gap-2 border-b border-white/5 px-3 py-2 font-mono text-[11px] last:border-0"
            >
              <span className="text-cyan-400">{f.rule}</span>
              <span className="text-gray-300">{f.resource}</span>
              <span className={`inline-block w-fit rounded px-1.5 py-0.5 text-[9px] ${sevColor[f.severity as keyof typeof sevColor]}`}>
                {f.severity.toUpperCase()}
              </span>
              <span className="truncate text-gray-400">{f.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
