const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { clamp, capitalize, unique, isNil } = require("../src/index");

describe("clamp", () => {
  it("returns min when value is below range", () => {
    assert.equal(clamp(-5, 0, 10), 0);
  });
  it("returns max when value is above range", () => {
    assert.equal(clamp(15, 0, 10), 10);
  });
  it("returns value when within range", () => {
    assert.equal(clamp(5, 0, 10), 5);
  });
});

describe("capitalize", () => {
  it("capitalizes first letter", () => {
    assert.equal(capitalize("hello"), "Hello");
  });
  it("returns empty string unchanged", () => {
    assert.equal(capitalize(""), "");
  });
  it("returns non-string values unchanged", () => {
    assert.equal(capitalize(42), 42);
  });
});

describe("unique", () => {
  it("removes duplicate numbers", () => {
    assert.deepEqual(unique([1, 2, 2, 3, 3, 3]), [1, 2, 3]);
  });
  it("handles arrays with no duplicates", () => {
    assert.deepEqual(unique([1, 2, 3]), [1, 2, 3]);
  });
});

describe("isNil", () => {
  it("returns true for null", () => {
    assert.equal(isNil(null), true);
  });
  it("returns true for undefined", () => {
    assert.equal(isNil(undefined), true);
  });
  it("returns false for 0 or empty string", () => {
    assert.equal(isNil(0), false);
    assert.equal(isNil(""), false);
  });
});
