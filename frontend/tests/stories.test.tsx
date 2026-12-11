// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import { routes } from "../src/app/router";

afterEach(cleanup);

it("shows the latest story and links to the previous three and the archive from public navigation", async () => {
  const router = createMemoryRouter(routes, { initialEntries: ["/"] });
  render(<RouterProvider router={router} />);
  const user = userEvent.setup();

  await user.click(screen.getByRole("link", { name: "Stories" }));
  const article = await screen.findByRole("article", { name: "Start with one purchase" });
  expect(article.textContent).toContain("reuse the same use case");

  const previous = within(screen.getByRole("region", { name: "Previous stories" }));
  expect(previous.getAllByRole("listitem").map(item => within(item).getByRole("link").textContent)).toEqual([
    "Group purchases by use case",
    "Read your footprint summary",
    "Revisit your questionnaire responses",
  ]);
  await user.click(previous.getByRole("link", { name: "Group purchases by use case" }));
  expect((await screen.findByRole("article", { name: "Group purchases by use case" })).textContent)
    .toContain("filter the list by use case");

  await user.click(screen.getByRole("link", { name: "All stories" }));
  const archive = within(await screen.findByRole("region", { name: "All stories" }));
  expect(archive.getAllByRole("link").map(link => link.textContent)).toEqual([
    "Start with one purchase",
    "Group purchases by use case",
    "Read your footprint summary",
    "Revisit your questionnaire responses",
  ]);
  await user.click(archive.getByRole("link", { name: "Revisit your questionnaire responses" }));
  expect(await screen.findByRole("article", { name: "Revisit your questionnaire responses" })).toBeTruthy();
});

it("offers the archive when an article URL has an unknown slug", async () => {
  const router = createMemoryRouter(routes, { initialEntries: ["/stories/missing"] });
  render(<RouterProvider router={router} />);

  expect(await screen.findByRole("heading", { name: "Story not found" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "All stories" }).getAttribute("href")).toBe("/stories/archive");
});
