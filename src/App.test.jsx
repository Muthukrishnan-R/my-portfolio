import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App.jsx";

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe("routes", () => {
  it.each([
    ["/", /I test beyond the happy path/i],
    ["/about", /I'm Muthu Krishnan/i],
    ["/project", /Case studies and testing work/i],
    ["/resume", /Experience at a glance/i],
  ])("%s renders its main heading", async (path, heading) => {
    renderAt(path);
    expect(await screen.findByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
  });

  it("shows a 404 page for unknown paths instead of redirecting", () => {
    renderAt("/does-not-exist");
    expect(screen.getByRole("heading", { level: 1, name: /404/ })).toBeInTheDocument();
    expect(screen.getByText(/GET \/does-not-exist/)).toBeInTheDocument();
  });

  it("sets a page title per route", () => {
    renderAt("/resume");
    expect(document.title).toBe("Resume | Muthu Krishnan");
  });
});

describe("navigation", () => {
  it("marks the current page link as active", () => {
    renderAt("/about");
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "About" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  });

  it("toggles the mobile menu and reports its state", async () => {
    renderAt("/");
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("case study tabs", () => {
  it("shows the 200 OK response first and switches panels", async () => {
    renderAt("/project");
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveTextContent("HTTP/1.1 200 OK");

    await userEvent.click(screen.getByRole("tab", { name: "Schema contract" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("type Mutation");
  });

  it("supports arrow-key navigation between tabs", async () => {
    renderAt("/project");
    const first = screen.getByRole("tab", { name: /Response/ });
    first.focus();
    await userEvent.keyboard("{ArrowRight}");
    const second = screen.getByRole("tab", { name: /Request/ });
    expect(second).toHaveFocus();
    expect(second).toHaveAttribute("aria-selected", "true");

    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Schema contract" })).toHaveFocus();
  });
});

describe("links", () => {
  it("opens external links safely", () => {
    renderAt("/");
    const external = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href")?.startsWith("http"));
    expect(external.length).toBeGreaterThan(0);
    for (const a of external) {
      expect(a).toHaveAttribute("target", "_blank");
      expect(a.getAttribute("rel")).toContain("noopener");
    }
  });

  it("points resume downloads at the PDF in /public", () => {
    renderAt("/resume");
    expect(screen.getByRole("link", { name: /Download PDF/ })).toHaveAttribute(
      "href",
      "/Muthu-Krishnan-Resume.pdf"
    );
  });
});
