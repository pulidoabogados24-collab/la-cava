import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldShowNotice, dismissNotice } from "../js/edad.js";

function fakeStorage() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
}
const throwing = {
  getItem() { throw new Error("denied"); },
  setItem() { throw new Error("denied"); },
};

test("shows notice with empty storage", () => {
  assert.equal(shouldShowNotice(fakeStorage()), true);
});

test("hides notice after dismiss", () => {
  const s = fakeStorage();
  dismissNotice(s);
  assert.equal(shouldShowNotice(s), false);
});

test("shows notice when storage throws", () => {
  assert.equal(shouldShowNotice(throwing), true);
});

test("dismiss does not throw when storage throws", () => {
  assert.doesNotThrow(() => dismissNotice(throwing));
});

test("shows notice when storage is undefined", () => {
  assert.equal(shouldShowNotice(undefined), true);
  assert.doesNotThrow(() => dismissNotice(undefined));
});
