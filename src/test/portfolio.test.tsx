import React from "react";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { archiveRepositories, featuredProjects } from "@/data/projects";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { FoxAssistant } from "@/components/FoxAssistant";
import NotFound from "@/app/not-found";

describe("Portfolio data & privacy invariants", () => {
  it("never exposes githubUrl for private repositories", () => {
    const privateProjects = featuredProjects.filter(
      (p) => p.visibility === "private"
    );
    expect(privateProjects.length).toBeGreaterThan(0);
    for (const project of privateProjects) {
      expect(project.githubUrl).toBeUndefined();
    }
    const privateArchive = archiveRepositories.filter(
      (r) => r.visibility === "private"
    );
    for (const repo of privateArchive) {
      expect(repo.githubUrl).toBeUndefined();
    }
  });
});

describe("ProjectsSection filtering and archive", () => {
  it("filters featured projects by category", async () => {
    render(<ProjectsSection />);
    expect(screen.getByText("SNAPCHECK")).toBeInTheDocument();
    expect(screen.getByText("StockFlow")).toBeInTheDocument();

    const aiTab = screen.getByRole("tab", { name: "AI/ML" });
    fireEvent.click(aiTab);

    expect(screen.getByText("SNAPCHECK")).toBeInTheDocument();
    expect(screen.getByText("Resume-Matching-Platform")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText("StockFlow")).not.toBeInTheDocument();
    });
  });

  it("toggles secondary repository archive", () => {
    render(<ProjectsSection />);
    const toggleBtn = screen.getByRole("button", {
      name: /Other GitHub Repositories/i,
    });
    expect(screen.queryByText("directpg-platform")).not.toBeInTheDocument();
    fireEvent.click(toggleBtn);
    expect(screen.getByText("directpg-platform")).toBeInTheDocument();
  });
});

describe("CertificatesSection lightbox", () => {
  it("opens certificate modal on click and closes on Escape", async () => {
    render(<CertificatesSection />);
    const certBtn = screen.getByRole("button", { name: /Gen AI 101/i });
    fireEvent.click(certBtn);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(
      within(dialog).getAllByText(/FutureSkills Prime \/ NASSCOM IT-ITeS SSC/i)
        .length
    ).toBeGreaterThanOrEqual(1);

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});

describe("Navbar mobile menu", () => {
  it("opens mobile menu and closes on Escape", () => {
    render(<Navbar />);
    const menuBtn = screen.getByRole("button", {
      name: /Open navigation menu/i,
    });
    fireEvent.click(menuBtn);
    expect(
      screen.getByRole("navigation", { name: /Mobile navigation/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("navigation", { name: /Mobile navigation/i })
    ).not.toBeInTheDocument();
  });
});

describe("ContactSection validation and mailto fallback", () => {
  it("shows validation error on invalid input and never claims backend storage", () => {
    render(<ContactSection />);
    const submitBtn = screen.getByRole("button", { name: /Draft Email/i });
    fireEvent.click(submitBtn);

    expect(screen.getByRole("alert")).toHaveTextContent(
      /Please enter your full name/i
    );
    expect(
      screen.getByText(/No backend form service is configured/i)
    ).toBeInTheDocument();
  });
});

describe("Custom 404 page", () => {
  it("renders 404 heading and navigation links", () => {
    render(<NotFound />);
    expect(
      screen.getByRole("heading", { name: /This route doesn’t exist/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to Home/i })).toHaveAttribute(
      "href",
      "/"
    );
  });
});

describe("FoxAssistant chatbot", () => {
  it("greets visitors, answers quick prompts, and closes on Escape", async () => {
    render(<FoxAssistant />);
    expect(screen.getByText(/Hi! Ask me about Mayank/i)).toBeInTheDocument();

    const openBtn = screen.getByRole("button", { name: /Open fox assistant/i });
    fireEvent.click(openBtn);

    const dialog = screen.getByRole("dialog", {
      name: /Portfolio assistant chat/i,
    });
    expect(dialog).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "9AI Internship" }));
    expect(
      within(dialog).getByText(/Artificial Intelligence Intern at 9AI/i)
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /Portfolio assistant chat/i })
      ).not.toBeInTheDocument();
    });
  });
});
