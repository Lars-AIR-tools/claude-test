import type { ContentBlock } from "@/data/blog-posts";
import CodeBlock from "./CodeBlock";
import TerminalBlock from "./TerminalBlock";

type Props = {
  content: ContentBlock[];
};

const calloutStyles = {
  info: "border-cyan-400/30 bg-cyan-400/5 text-cyan-300",
  warning: "border-amber-400/30 bg-amber-400/5 text-amber-300",
  tip: "border-magenta-400/30 bg-magenta-400/5 text-magenta-400",
};

const calloutLabels = {
  info: "INFO",
  warning: "WARNING",
  tip: "TIP",
};

export default function BlogContent({ content }: Props) {
  return (
    <div className="prose-invert max-w-none">
      {content.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={i} className="mb-6 leading-relaxed text-gray-300">
                {block.text}
              </p>
            );

          case "heading":
            if (block.level === 2) {
              return (
                <h2
                  key={i}
                  className="mb-4 mt-12 font-mono text-xl font-bold text-white"
                >
                  {block.text}
                </h2>
              );
            }
            return (
              <h3
                key={i}
                className="mb-3 mt-8 font-mono text-lg font-semibold text-gray-200"
              >
                {block.text}
              </h3>
            );

          case "code":
            return (
              <CodeBlock
                key={i}
                language={block.language}
                code={block.code}
                filename={block.filename}
              />
            );

          case "terminal":
            return (
              <TerminalBlock
                key={i}
                command={block.command}
                output={block.output}
              />
            );

          case "callout":
            return (
              <div
                key={i}
                className={`my-6 rounded-lg border-l-4 px-6 py-4 ${calloutStyles[block.variant]}`}
              >
                <span className="mb-1 block font-mono text-xs font-bold tracking-widest">
                  {calloutLabels[block.variant]}
                </span>
                <p className="text-sm leading-relaxed">{block.text}</p>
              </div>
            );

          case "blockquote":
            return (
              <blockquote
                key={i}
                className="my-6 border-l-2 border-cyan-400/40 pl-6 italic text-gray-400"
              >
                {block.text}
              </blockquote>
            );

          case "list":
            if (block.ordered) {
              return (
                <ol
                  key={i}
                  className="my-6 list-inside list-decimal space-y-2 text-gray-300"
                >
                  {block.items.map((item, j) => (
                    <li key={j} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <ul
                key={i}
                className="my-6 list-inside list-disc space-y-2 text-gray-300"
              >
                {block.items.map((item, j) => (
                  <li key={j} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
