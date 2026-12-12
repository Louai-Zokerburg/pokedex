
import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";


describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
    {
    input: "  HELLO  world  ",
    expected: ["hello", "world"],
  },
  // TODO: more test cases here
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {

    const actual = cleanInput(input)

    expect(actual).toEqual(expected);
  });
});