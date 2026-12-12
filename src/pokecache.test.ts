import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

const INTERVAL = 50;

describe("Cache", () => {
  test("returns a value that was added", () => {
    const cache = new Cache(INTERVAL);
    try {
      cache.add("https://example.com", "testdata");

      expect(cache.get<string>("https://example.com")).toBe("testdata");
    } finally {
      cache.stopReapLoop();
    }
  });

  test("returns undefined for a missing key", () => {
    const cache = new Cache(INTERVAL);
    try {
      expect(cache.get("https://example.com/missing")).toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });

  test("replaces the value when the same key is added again", () => {
    const cache = new Cache(INTERVAL);
    try {
      cache.add("key", "first");
      cache.add("key", "second");

      expect(cache.get<string>("key")).toBe("second");
    } finally {
      cache.stopReapLoop();
    }
  });

  test("keeps different keys separate", () => {
    const cache = new Cache(INTERVAL);
    try {
      cache.add("https://example.com", "testdata");
      cache.add("https://example.com/path", { name: "moredata" });

      expect(cache.get<string>("https://example.com")).toBe("testdata");
      expect(cache.get<{ name: string }>("https://example.com/path")).toEqual({
        name: "moredata",
      });
    } finally {
      cache.stopReapLoop();
    }
  });

  test("keeps fresh entries available", () => {
    const cache = new Cache(1000);
    try {
      cache.add("fresh", "still here");

      expect(cache.get<string>("fresh")).toBe("still here");
    } finally {
      cache.stopReapLoop();
    }
  });

  test("removes old entries after the interval", async () => {
    const cache = new Cache(INTERVAL);
    try {
      cache.add("old", "going away");
      expect(cache.get<string>("old")).toBe("going away");

      await expect
        .poll(() => cache.get("old"), { timeout: INTERVAL * 10, interval: 10 })
        .toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });
});
