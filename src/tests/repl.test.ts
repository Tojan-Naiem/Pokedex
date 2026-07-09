import cleanInput from "../core/repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "HELLO WORLD",
    expected: ["hello", "world"],
  },
  {
    input: "   javascript   typescript   ",
    expected: ["javascript", "typescript"],
  },
  {
    input: "One",
    expected: ["one"],
  },
  {
    input: "  Hello   Beautiful   World  ",
    expected: ["hello", "beautiful", "world"],
  },
  {
    input: "TESTING WITH VITEST",
    expected: ["testing", "with", "vitest"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual=cleanInput(input)
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});