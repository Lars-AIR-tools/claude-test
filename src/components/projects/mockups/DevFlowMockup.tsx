"use client";

export default function DevFlowMockup() {
  const stages = [
    { name: "Build", status: "passed", duration: "1m 23s" },
    { name: "Lint", status: "passed", duration: "32s" },
    { name: "Test", status: "passed", duration: "2m 47s" },
    { name: "Security", status: "warning", duration: "1m 08s" },
    { name: "AI Review", status: "running", duration: "..." },
    { name: "Deploy", status: "pending", duration: "—" },
  ];

  const findings = [
    { file: "src/api/users.ts:47", severity: "high", msg: "SQL injection — raw string interpolation" },
    { file: "src/services/inventory.ts:123", severity: "medium", msg: "Race condition in concurrent updates" },
    { file: "src/utils/auth.ts:89", severity: "low", msg: "Consider using constant-time comparison" },
    { file: "src/components/Form.tsx:34", severity: "info", msg: "Uncontrolled input — add value prop" },
  ];

  const statusIcon = {
    passed: "text-green-400",
    warning: "text-yellow-400",
    running: "text-cyan-400",
    pending: "text-gray-600",
  };

  const statusLabel = {
    passed: "\u2713",
    warning: "!",
    running: "\u25CF",
    pending: "\u25CB",
  };

  const sevColor = {
    high: "text-red-400",
    medium: "text-yellow-400",
    low: "text-blue-400",
    info: "text-gray-400",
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
          DevFlow — PR #847 Review Pipeline
        </span>
        <div className="ml-auto font-mono text-[10px] text-gray-500">
          12 files changed (+347 / -89)
        </div>
      </div>

      <div className="p-4">
        {/* Pipeline stages */}
        <div className="mb-4 flex items-center gap-1">
          {stages.map((stage, i) => (
            <div key={stage.name} className="flex flex-1 items-center">
              <div
                className={`flex flex-1 flex-col items-center rounded-lg border p-2 ${
                  stage.status === "running"
                    ? "border-cyan-400/30 bg-cyan-400/10"
                    : stage.status === "passed"
                      ? "border-green-400/20 bg-green-400/5"
                      : stage.status === "warning"
                        ? "border-yellow-400/20 bg-yellow-400/5"
                        : "border-white/5 bg-white/5"
                }`}
              >
                <span className={`font-mono text-sm font-bold ${statusIcon[stage.status as keyof typeof statusIcon]}`}>
                  {statusLabel[stage.status as keyof typeof statusLabel]}
                </span>
                <span className="font-mono text-[10px] text-gray-300">
                  {stage.name}
                </span>
                <span className="font-mono text-[9px] text-gray-500">
                  {stage.duration}
                </span>
              </div>
              {i < stages.length - 1 && (
                <div className={`mx-0.5 h-px w-2 ${
                  stage.status === "passed" ? "bg-green-400/40" : "bg-white/10"
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Test results bar */}
        <div className="mb-4 rounded-lg border border-white/5 bg-white/5 p-3">
          <div className="mb-2 flex items-center justify-between font-mono text-xs">
            <span className="text-gray-400">Test Results</span>
            <span className="text-green-400">247/249 passed</span>
          </div>
          <div className="flex h-2 overflow-hidden rounded-full">
            <div className="bg-green-400" style={{ width: "99.2%" }} />
            <div className="bg-yellow-400" style={{ width: "0.8%" }} />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[9px] text-gray-500">
            <span>Coverage: 87.3%</span>
            <span>2 skipped</span>
          </div>
        </div>

        {/* AI Review findings */}
        <div className="rounded-lg border border-white/5">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <span className="font-mono text-[10px] text-gray-500">
              AI REVIEW FINDINGS
            </span>
            <span className="rounded bg-cyan-400/20 px-1.5 py-0.5 font-mono text-[9px] text-cyan-400">
              4 findings
            </span>
          </div>
          {findings.map((f, i) => (
            <div
              key={i}
              className="flex items-start gap-2 border-b border-white/5 px-3 py-2 font-mono text-[11px] last:border-0"
            >
              <span className={`mt-0.5 font-bold ${sevColor[f.severity as keyof typeof sevColor]}`}>
                {f.severity === "high" ? "\u2718" : f.severity === "medium" ? "!" : "\u2022"}
              </span>
              <div className="flex-1">
                <span className="text-cyan-400/70">{f.file}</span>
                <p className="text-gray-400">{f.msg}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Risk assessment */}
        <div className="mt-3 flex items-center justify-between rounded-lg border border-yellow-400/20 bg-yellow-400/5 px-3 py-2">
          <span className="font-mono text-xs text-yellow-400">
            Deploy Risk: MEDIUM
          </span>
          <span className="font-mono text-[10px] text-gray-400">
            Suggested: @sarah (DB), @mike (security)
          </span>
        </div>
      </div>
    </div>
  );
}
