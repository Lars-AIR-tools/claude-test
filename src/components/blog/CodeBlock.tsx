type Props = {
  language: string;
  code: string;
  filename?: string;
};

const languageColors: Record<string, string> = {
  rust: "text-amber-400",
  python: "text-cyan-300",
  go: "text-cyan-400",
  javascript: "text-yellow-400",
  typescript: "text-blue-400",
  powershell: "text-blue-300",
  yaml: "text-magenta-400",
  json: "text-green-400",
  text: "text-gray-400",
};

export default function CodeBlock({ language, code, filename }: Props) {
  const langColor = languageColors[language] ?? "text-gray-400";

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-white/10 bg-white/[0.02]">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2">
        <span className="font-mono text-xs text-gray-400">
          {filename ?? language}
        </span>
        <span className={`font-mono text-xs ${langColor}`}>{language}</span>
      </div>
      {/* Code body */}
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-sm leading-relaxed text-gray-300">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
