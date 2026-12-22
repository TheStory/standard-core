import Pagination from "../library/atoms/Pagination/Pagination";
import { NextIntlClientProvider } from "next-intl";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import {
  PathnameContext,
  SearchParamsContext,
} from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";

vi.mock("@the-story/standard-core/config/navigation", async () => {
  const { default: LocalizedLink } = await import("next/link");
  return { LocalizedLink, useRouter: () => ({}) };
});

it.each([
  { page: 1, num: "0", disabled: ["first", "previous"], enabled: "next" },
  { page: 3, num: "4", disabled: ["last", "next"], enabled: "previous" },
])(
  "renders link targets within range on page $page",
  ({ page, num, disabled, enabled }) => {
    const html = renderToStaticMarkup(
      <NextIntlClientProvider locale="en" timeZone="UTC">
        <AppRouterContext.Provider value={null}>
          <PathnameContext.Provider value="/products">
            <SearchParamsContext.Provider
              value={
                new URLSearchParams({ page: String(page), category: "chairs" })
              }
            >
              <Pagination totalPages={3} />
            </SearchParamsContext.Provider>
          </PathnameContext.Provider>
        </AppRouterContext.Provider>
      </NextIntlClientProvider>,
    );
    for (const control of disabled) {
      const button = html.match(
        new RegExp(`<button[^>]+aria-label="Go to ${control} page"[^>]*>`),
      )?.[0];
      expect(button).toContain('disabled=""');
      expect(button).not.toContain("href=");
    }
    const neighbor = html.match(
      new RegExp(`<a[^>]+aria-label="Go to ${enabled} page"[^>]*>`),
    )?.[0];
    expect(neighbor).toContain('href="/products?page=2&amp;category=chairs"');
    expect(html).not.toContain(
      `href="/products?page=${num}&amp;category=chairs"`,
    );
  },
);
