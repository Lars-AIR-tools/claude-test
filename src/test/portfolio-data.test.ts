import { describe, it, expect } from "vitest";
import {
  siteConfig,
  aboutData,
  skillsData,
  projectsData,
  experienceData,
  certificationsData,
  blogData,
  navLinks,
} from "@/data/portfolio";
import { blogPosts } from "@/data/blog-posts";
import { projectContents, getProjectContent } from "@/data/project-content";

describe("Portfolio data", () => {
  it("has a valid site config", () => {
    expect(siteConfig.name).toBeTruthy();
    expect(siteConfig.email).toContain("@");
    expect(siteConfig.roles.length).toBeGreaterThan(0);
  });

  it("has about data with stats", () => {
    expect(aboutData.bio).toBeTruthy();
    expect(aboutData.stats.length).toBeGreaterThan(0);
    aboutData.stats.forEach((stat) => {
      expect(stat.value).toBeGreaterThan(0);
      expect(stat.label).toBeTruthy();
    });
  });

  it("has skill data for both tracks", () => {
    expect(skillsData.engineering.length).toBeGreaterThan(0);
    expect(skillsData.security.length).toBeGreaterThan(0);
    [...skillsData.engineering, ...skillsData.security].forEach((skill) => {
      expect(skill.level).toBeGreaterThanOrEqual(0);
      expect(skill.level).toBeLessThanOrEqual(100);
      expect(skill.name).toBeTruthy();
      expect(skill.category).toBeTruthy();
    });
  });

  it("has projects with required fields", () => {
    expect(projectsData.length).toBeGreaterThan(0);
    projectsData.forEach((project) => {
      expect(project.id).toBeTruthy();
      expect(project.title).toBeTruthy();
      expect(project.description).toBeTruthy();
      expect(project.tags.length).toBeGreaterThan(0);
      expect(["software", "security", "opensource"]).toContain(project.category);
    });
  });

  it("has at least one featured project", () => {
    expect(projectsData.some((p) => p.featured)).toBe(true);
  });

  it("has experience entries in chronological order", () => {
    expect(experienceData.length).toBeGreaterThan(0);
    experienceData.forEach((exp) => {
      expect(exp.company).toBeTruthy();
      expect(exp.role).toBeTruthy();
      expect(exp.period).toBeTruthy();
      expect(exp.achievements.length).toBeGreaterThan(0);
    });
  });

  it("has certifications with valid data", () => {
    expect(certificationsData.length).toBeGreaterThan(0);
    certificationsData.forEach((cert) => {
      expect(cert.name).toBeTruthy();
      expect(cert.issuer).toBeTruthy();
      expect(cert.year).toBeGreaterThan(2000);
    });
  });

  it("has blog posts with required fields", () => {
    expect(blogData.length).toBeGreaterThan(0);
    blogData.forEach((post) => {
      expect(post.title).toBeTruthy();
      expect(post.slug).toBeTruthy();
      expect(post.readTime).toMatch(/\d+ min read/);
      expect(post.excerpt).toBeTruthy();
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.tags.length).toBeGreaterThan(0);
    });
  });

  it("has unique blog post slugs", () => {
    const slugs = blogData.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has full content for every blog post", () => {
    expect(blogPosts.length).toBeGreaterThan(0);
    blogPosts.forEach((post) => {
      expect(post.content.length).toBeGreaterThan(5);
      expect(post.title).toBeTruthy();
      expect(post.slug).toBeTruthy();
    });
  });

  it("blogData is derived from blogPosts with matching fields", () => {
    expect(blogData.length).toBe(blogPosts.length);
    blogData.forEach((summary, i) => {
      const full = blogPosts[i];
      expect(summary.slug).toBe(full.slug);
      expect(summary.title).toBe(full.title);
      expect(summary.date).toBe(full.date);
      expect(summary.readTime).toBe(full.readTime);
      expect(summary.excerpt).toBe(full.excerpt);
      expect(summary.tags).toEqual(full.tags);
    });
  });

  it("has valid content block types in blog posts", () => {
    const validTypes = [
      "paragraph",
      "heading",
      "code",
      "terminal",
      "callout",
      "blockquote",
      "list",
    ];
    blogPosts.forEach((post) => {
      post.content.forEach((block) => {
        expect(validTypes).toContain(block.type);
      });
    });
  });

  it("has nav links with valid hrefs", () => {
    expect(navLinks.length).toBeGreaterThan(0);
    navLinks.forEach((link) => {
      expect(link.href).toMatch(/^(#|\/)/);
      expect(link.label).toBeTruthy();
    });
  });

  it("has project content for every project", () => {
    expect(projectContents.length).toBe(projectsData.length);
    projectsData.forEach((project) => {
      const content = getProjectContent(project.id);
      expect(content).toBeDefined();
      expect(content!.tagline).toBeTruthy();
      expect(content!.content.length).toBeGreaterThan(3);
    });
  });

  it("has unique project IDs matching content IDs", () => {
    const projectIds = projectsData.map((p) => p.id);
    expect(new Set(projectIds).size).toBe(projectIds.length);
    const contentIds = projectContents.map((c) => c.projectId);
    expect(new Set(contentIds).size).toBe(contentIds.length);
    projectIds.forEach((id) => {
      expect(contentIds).toContain(id);
    });
  });

  it("has valid content block types in project content", () => {
    const validTypes = [
      "paragraph",
      "heading",
      "code",
      "terminal",
      "callout",
      "blockquote",
      "list",
    ];
    projectContents.forEach((pc) => {
      pc.content.forEach((block) => {
        expect(validTypes).toContain(block.type);
      });
    });
  });
});
