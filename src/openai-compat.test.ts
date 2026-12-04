import { describe, expect, test } from "bun:test";
import { parseToolArguments } from "./openai-compat";

describe("parseToolArguments", () => {
  test("parses a JSON object", () => {
    expect(parseToolArguments('{"query":"elixir"}')).toEqual({ query: "elixir" });
  });

  test("falls back to {} for empty arguments", () => {
    expect(parseToolArguments("")).toEqual({});
  });

  test("falls back to {} for truncated JSON", () => {
    expect(parseToolArguments('{"query":"eli')).toEqual({});
  });

  test("falls back to {} for non-object JSON", () => {
    expect(parseToolArguments("null")).toEqual({});
    expect(parseToolArguments('"text"')).toEqual({});
    expect(parseToolArguments("[1,2]")).toEqual({});
  });

  test("result always re-serializes to valid JSON", () => {
    for (const raw of ["", "{", "null", '{"a":1}']) {
      expect(() => JSON.parse(JSON.stringify(parseToolArguments(raw)))).not.toThrow();
    }
  });
});
