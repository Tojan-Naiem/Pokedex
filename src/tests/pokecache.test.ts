import { describe, expect, test } from "vitest";
import { Cache } from "../services/pokecache.js";


describe("Cache", () => {
  test("can add and retrieve values", () => {
    const cache = new Cache();

    cache.add("pokemon", "pikachu");

    const result = cache.get<string>("pokemon");

    expect(result?.val).toBe("pikachu");

    cache.stopReapLoop();
  });
});