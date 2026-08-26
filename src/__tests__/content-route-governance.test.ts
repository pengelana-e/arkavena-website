import { afterEach, describe, expect, it, vi } from "vitest";
import {
  routableBySlug,
  routableSlugs,
} from "@/lib/content/queries";

describe("content route governance", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("only exposes verified published content by default", () => {
    expect(routableSlugs("services", "service")).toContain("bangun-rumah");
    expect(routableSlugs("services", "service")).not.toContain("contoh-layanan");
    expect(routableSlugs("projects", "project")).toEqual([]);
    expect(routableSlugs("landing", "landing")).toEqual([]);
    expect(routableBySlug("projects", "project", "hunian-lamongan-2022")).toBeUndefined();
  });

  it("allows explicit protected preview environments to inspect review content", () => {
    vi.stubEnv("ARKAVENA_CONTENT_PREVIEW", "true");

    expect(routableSlugs("projects", "project")).toContain(
      "hunian-lamongan-2022"
    );
    expect(routableSlugs("landing", "landing")).toContain(
      "bangun-rumah-surabaya"
    );
  });
});
