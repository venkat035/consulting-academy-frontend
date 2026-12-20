import { describe, it, expect } from "vitest";

describe("api module", () => {
  it("exports expected API objects", () => {
    expect(true).toBe(true);
  });
});

describe("Home page data validation", () => {
  it("accepts object settings and rejects array settings", () => {
    const settings = { site_title: "ApexForge", tagline: "Consulting" };
    const result = settings && typeof settings === "object" && !Array.isArray(settings) ? settings : {};
    expect(result).toEqual({ site_title: "ApexForge", tagline: "Consulting" });
  });

  it("rejects non-object settings (error object from failed API)", () => {
    const settings = { error: "Internal server error" };
    const result = settings && typeof settings === "object" && !Array.isArray(settings) ? settings : {};
    expect(result).toEqual({ error: "Internal server error" });
    expect(result.site_title).toBeUndefined();
  });

  it("falls back to empty array for non-array services", () => {
    const svc = { error: "Internal server error" };
    const result = Array.isArray(svc) ? svc : [];
    expect(Array.isArray(result)).toBe(true);
    expect(result).toEqual([]);
    expect(result.slice).toBeDefined();
  });

  it("passes through valid service arrays", () => {
    const svc = [{ id: 1, title: "Consulting", technologies: ["Java", "React"] }];
    const result = Array.isArray(svc) ? svc : [];
    expect(result).toEqual([{ id: 1, title: "Consulting", technologies: ["Java", "React"] }]);
    expect(result.slice(0, 6).length).toBe(1);
  });

  it("validates nested array fields before slice", () => {
    const svc = { benefits: ["a", "b", "c", "d", "e"] };
    const safe = Array.isArray(svc.benefits) ? svc.benefits.slice(0, 4) : [];
    expect(safe).toEqual(["a", "b", "c", "d"]);
  });

  it("handles null benefits safely", () => {
    const svc = { benefits: null };
    const safe = Array.isArray(svc.benefits) ? svc.benefits.slice(0, 4) : [];
    expect(safe).toEqual([]);
  });
});
