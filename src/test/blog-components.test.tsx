import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import BlogContent from "@/components/blog/BlogContent";
import CodeBlock from "@/components/blog/CodeBlock";
import TerminalBlock from "@/components/blog/TerminalBlock";
import type { ContentBlock } from "@/data/blog-posts";

// Mock framer-motion for components that use it indirectly
vi.mock("framer-motion", () => ({
  motion: {
    div: ({
      children,
      className,
      ...rest
    }: {
      children?: React.ReactNode;
      className?: string;
      [key: string]: unknown;
    }) => (
      <div className={className} data-testid="motion-div" {...rest}>
        {children}
      </div>
    ),
  },
  useReducedMotion: () => false,
  useMotionValue: (initial: string) => ({ set: vi.fn(), get: () => initial }),
}));

describe("TerminalBlock", () => {
  it("renders output text", () => {
    render(<TerminalBlock output="Connection established" />);
    expect(screen.getByText("Connection established")).toBeInTheDocument();
  });

  it("renders command with $ prefix when provided", () => {
    render(<TerminalBlock command="nmap -sV target" output="Host is up" />);
    expect(screen.getByText("nmap -sV target")).toBeInTheDocument();
    expect(screen.getByText("$")).toBeInTheDocument();
  });

  it("does not render command prompt when command is absent", () => {
    const { container } = render(<TerminalBlock output="Just output" />);
    // When no command is provided, there should be no command line div
    // The terminal body should only contain the <pre> output
    const bodyDiv = container.querySelector(".p-4");
    expect(bodyDiv?.children.length).toBe(1); // only the <pre>
    expect(bodyDiv?.querySelector("pre")?.textContent).toBe("Just output");
  });

  it("renders terminal header dots", () => {
    const { container } = render(<TerminalBlock output="test" />);
    const dots = container.querySelectorAll(".rounded-full");
    expect(dots.length).toBe(3);
  });
});

describe("CodeBlock", () => {
  it("renders code content", () => {
    render(<CodeBlock language="rust" code="fn main() {}" />);
    expect(screen.getByText("fn main() {}")).toBeInTheDocument();
  });

  it("shows filename when provided", () => {
    render(
      <CodeBlock language="python" code="print('hi')" filename="main.py" />
    );
    expect(screen.getByText("main.py")).toBeInTheDocument();
  });

  it("falls back to language name when no filename", () => {
    render(<CodeBlock language="go" code="package main" />);
    const headers = screen.getAllByText("go");
    expect(headers.length).toBeGreaterThanOrEqual(1);
  });
});

describe("BlogContent", () => {
  it("renders paragraph blocks", () => {
    const content: ContentBlock[] = [
      { type: "paragraph", text: "Hello world paragraph" },
    ];
    render(<BlogContent content={content} />);
    expect(screen.getByText("Hello world paragraph")).toBeInTheDocument();
  });

  it("renders h2 for level 2 headings", () => {
    const content: ContentBlock[] = [
      { type: "heading", text: "Section Title", level: 2 },
    ];
    const { container } = render(<BlogContent content={content} />);
    const h2 = container.querySelector("h2");
    expect(h2).toBeInTheDocument();
    expect(h2?.textContent).toBe("Section Title");
  });

  it("renders h3 for level 3 headings", () => {
    const content: ContentBlock[] = [
      { type: "heading", text: "Subsection", level: 3 },
    ];
    const { container } = render(<BlogContent content={content} />);
    const h3 = container.querySelector("h3");
    expect(h3).toBeInTheDocument();
    expect(h3?.textContent).toBe("Subsection");
  });

  it("renders callout with correct label", () => {
    const content: ContentBlock[] = [
      { type: "callout", variant: "warning", text: "Be careful!" },
    ];
    render(<BlogContent content={content} />);
    expect(screen.getByText("WARNING")).toBeInTheDocument();
    expect(screen.getByText("Be careful!")).toBeInTheDocument();
  });

  it("renders blockquote", () => {
    const content: ContentBlock[] = [
      { type: "blockquote", text: "A wise quote" },
    ];
    const { container } = render(<BlogContent content={content} />);
    const bq = container.querySelector("blockquote");
    expect(bq).toBeInTheDocument();
    expect(bq?.textContent).toBe("A wise quote");
  });

  it("renders unordered list by default", () => {
    const content: ContentBlock[] = [
      { type: "list", items: ["Item A", "Item B"] },
    ];
    const { container } = render(<BlogContent content={content} />);
    expect(container.querySelector("ul")).toBeInTheDocument();
    expect(screen.getByText("Item A")).toBeInTheDocument();
    expect(screen.getByText("Item B")).toBeInTheDocument();
  });

  it("renders ordered list when ordered is true", () => {
    const content: ContentBlock[] = [
      { type: "list", items: ["First", "Second"], ordered: true },
    ];
    const { container } = render(<BlogContent content={content} />);
    expect(container.querySelector("ol")).toBeInTheDocument();
    expect(container.querySelector("ul")).not.toBeInTheDocument();
  });

  it("renders empty content array without error", () => {
    const { container } = render(<BlogContent content={[]} />);
    expect(container).toBeTruthy();
  });

  it("renders code and terminal blocks via sub-components", () => {
    const content: ContentBlock[] = [
      { type: "code", language: "rust", code: "let x = 1;" },
      { type: "terminal", output: "$ done" },
    ];
    render(<BlogContent content={content} />);
    expect(screen.getByText("let x = 1;")).toBeInTheDocument();
    expect(screen.getByText("$ done")).toBeInTheDocument();
  });
});
