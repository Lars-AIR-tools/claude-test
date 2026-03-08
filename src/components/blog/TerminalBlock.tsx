type Props = {
  command?: string;
  output: string;
};

export default function TerminalBlock({ command, output }: Props) {
  return (
    <div className="my-6 overflow-hidden rounded-lg border border-white/10 bg-black/80">
      {/* Terminal header */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2">
        <span className="h-3 w-3 rounded-full bg-red-500/80" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
        <span className="h-3 w-3 rounded-full bg-green-500/80" />
        <span className="ml-2 font-mono text-xs text-gray-500">terminal</span>
      </div>
      {/* Terminal body */}
      <div className="p-4 font-mono text-sm leading-relaxed">
        {command && (
          <div className="mb-2 text-gray-300">
            <span className="text-cyan-400">$</span> {command}
          </div>
        )}
        <pre className="whitespace-pre-wrap text-gray-400">{output}</pre>
      </div>
    </div>
  );
}
