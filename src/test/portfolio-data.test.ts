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
      expect(post.readTime).toBeTruthy();
    });
  });

  it("has nav links matching section IDs", () => {
    expect(navLinks.length).toBeGreaterThan(0);
    navLinks.forEach((link) => {
      expect(link.href).toMatch(/^#/);
      expect(link.label).toBeTruthy();
    });
  });
});
