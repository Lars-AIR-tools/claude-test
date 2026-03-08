import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ScrollReveal from "@/components/ScrollReveal";

// Mock framer-motion
vi.mock("framer-motion", () => ({
  motion: {
    div: ({
      children,
      className,
      ...rest
    }: {
      children: React.ReactNode;
      className?: string;
      [key: string]: unknown;
    }) => (
      <div className={className} data-testid="motion-div" {...rest}>
        {children}
      </div>
    ),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  useReducedMotion: () => false,
}));

describe("ScrollReveal", () => {
  it("renders children", () => {
    render(
      <ScrollReveal>
        <p>Test content</p>
      </ScrollReveal>
    );
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });

  it("applies className", () => {
    const { getByText } = render(
      <ScrollReveal className="test-class">
        <p>Styled content</p>
      </ScrollReveal>
    );
    expect(getByText("Styled content").parentElement).toHaveClass("test-class");
  });
});
