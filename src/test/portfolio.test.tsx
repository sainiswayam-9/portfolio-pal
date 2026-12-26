import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "../App";

afterEach(() => {
  window.history.replaceState({}, "", "/");
});

describe("portfolio", () => {
  it("links the mobile menu to the portfolio sections", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "Swayam Saini" })).toBeInTheDocument();
    const menuButton = screen.getByRole("button", { name: "Toggle navigation" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    const menu = document.getElementById("mobile-navigation")!;
    const projects = within(menu).getByRole("link", { name: "Projects" });
    expect(projects).toHaveAttribute("href", "#projects");
    expect(document.querySelector(projects.getAttribute("href")!)).toContainElement(
      screen.getByRole("heading", { name: "Featured Work" }),
    );

    fireEvent.click(projects);
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("shows a link back home for unknown routes", () => {
    window.history.replaceState({}, "", "/missing");
    render(<App />);

    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return to Home" })).toHaveAttribute("href", "/");
  });
});
