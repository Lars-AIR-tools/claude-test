import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { projectsData } from "@/data/portfolio";
import { generateStaticParams } from "@/app/projects/[slug]/page";

// Mock framer-motion
vi.mock("framer-motion", () => ({
  motion: {
    div: ({
      children,
      className,
    }: {
      children?: React.ReactNode;
      className?: string;
      [key: string]: unknown;
    }) => <div className={className}>{children}</div>,
    article: ({
      children,
      className,
    }: {
      children?: React.ReactNode;
      className?: string;
      [key: string]: unknown;
    }) => <article className={className}>{children}</article>,
    span: ({
      children,
      className,
    }: {
      children?: React.ReactNode;
      className?: string;
      [key: string]: unknown;
    }) => <span className={className}>{children}</span>,
    button: ({
      children,
      className,
      onClick,
    }: {
      children?: React.ReactNode;
      className?: string;
      onClick?: () => void;
      [key: string]: unknown;
    }) => (
      <button className={className} onClick={onClick}>
        {children}
      </button>
    ),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  useReducedMotion: () => false,
  useMotionValue: (initial: string) => ({ set: vi.fn(), get: () => initial }),
}));

// Mock next/link
vi.mock("next/link", () => ({
  default: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => <a href={href}>{children}</a>,
}));

describe("generateStaticParams", () => {
  it("returns one slug per project", () => {
    const params = generateStaticParams();
    expect(params).toHaveLength(projectsData.length);
    projectsData.forEach((project) => {
      expect(params).toContainEqual({ slug: project.id });
    });
  });
});

describe("ProjectClient", () => {
  async function loadProjectClient() {
    const mod = await import("@/app/projects/[slug]/ProjectClient");
    return mod.default;
  }

  it("renders 404 for unknown slug", async () => {
    const ProjectClient = await loadProjectClient();
    render(<ProjectClient slug="nonexistent-project" />);
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Project not found.")).toBeInTheDocument();
  });

  it("renders title and tagline for a valid slug", async () => {
    const ProjectClient = await loadProjectClient();
    render(<ProjectClient slug="securevault" />);
    expect(screen.getByText("SecureVault")).toBeInTheDocument();
    expect(
      screen.getByText(/Zero-knowledge encryption for the paranoid/)
    ).toBeInTheDocument();
  });

  it("renders action links", async () => {
    const ProjectClient = await loadProjectClient();
    render(<ProjectClient slug="securevault" />);
    expect(screen.getAllByText(/Live Demo/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/GitHub/).length).toBeGreaterThan(0);
  });

  it("renders related projects section", async () => {
    const ProjectClient = await loadProjectClient();
    render(<ProjectClient slug="securevault" />);
    // securevault is "software" category, devflow is also "software"
    expect(screen.getAllByText("DevFlow").length).toBeGreaterThan(0);
  });
});

describe("ProjectsListingClient", () => {
  async function loadProjectsListing() {
    const mod = await import("@/app/projects/ProjectsListingClient");
    return mod.default;
  }

  it("renders all project titles by default", async () => {
    const ProjectsListingClient = await loadProjectsListing();
    render(<ProjectsListingClient />);
    projectsData.forEach((project) => {
      expect(screen.getAllByText(project.title).length).toBeGreaterThan(0);
    });
  });

  it("filters projects when category button is clicked", async () => {
    const ProjectsListingClient = await loadProjectsListing();
    const { container } = render(<ProjectsListingClient />);

    // Click "Open Source" filter (only 2 projects: ShellGuard, NetProbe)
    const filterButtons = container.querySelectorAll("button");
    const openSourceBtn = Array.from(filterButtons).find(
      (btn) => btn.textContent === "Open Source"
    );
    expect(openSourceBtn).toBeDefined();
    fireEvent.click(openSourceBtn!);

    // Count project cards by looking at h2 elements (project titles in cards)
    const headings = container.querySelectorAll("h2");
    const titles = Array.from(headings).map((h) => h.textContent);

    // Open source projects should be visible
    expect(titles).toContain("ShellGuard");
    expect(titles).toContain("NetProbe");

    // Non-open-source projects should not be visible
    expect(titles).not.toContain("SecureVault");
    expect(titles).not.toContain("ThreatMap");
    expect(titles).not.toContain("DevFlow");
    expect(titles).not.toContain("CloudFortress");
  });
});

describe("Navigation", () => {
  async function loadNavigation() {
    const mod = await import("@/components/Navigation");
    return mod.default;
  }

  it("renders route links as anchor elements with href", async () => {
    const Navigation = await loadNavigation();
    const { container } = render(<Navigation />);

    // Find all anchor tags — Projects and Blog should be links
    const links = container.querySelectorAll('a[href="/projects"]');
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].textContent).toBe("Projects");

    const blogLinks = container.querySelectorAll('a[href="/blog"]');
    expect(blogLinks.length).toBeGreaterThan(0);
    expect(blogLinks[0].textContent).toBe("Blog");
  });

  it("renders hash links as button elements", async () => {
    const Navigation = await loadNavigation();
    const { container } = render(<Navigation />);

    // The desktop nav is inside a div.hidden.md:flex
    const desktopNav = container.querySelector(".hidden.md\\:flex");
    expect(desktopNav).toBeTruthy();

    // Within desktop nav, "About" should be a button (hash link)
    const buttons = desktopNav!.querySelectorAll("button");
    const aboutButton = Array.from(buttons).find(
      (btn) => btn.textContent === "About"
    );
    expect(aboutButton).toBeDefined();
    expect(aboutButton!.tagName).toBe("BUTTON");
  });
});
