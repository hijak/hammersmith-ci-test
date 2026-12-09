import test from "node:test";
import assert from "node:assert/strict";

import { isPalindrome, slugify, wordCount } from "../index.js";

test("slugify", () => {
  assert.equal(slugify("Hello, Hammersmith!"), "hello-hammersmith");
  assert.equal(slugify("  leading and trailing   spaces "), "leading-and-trailing-spaces");
  assert.equal(slugify("Müll..."), "m-ll");
  assert.equal(slugify("---"), "");
});

test("wordCount", () => {
  assert.equal(wordCount("the quick brown fox"), 4);
  assert.equal(wordCount(""), 0);
  assert.equal(wordCount("   "), 0);
  assert.equal(wordCount("one"), 1);
});

test("isPalindrome", () => {
  assert.equal(isPalindrome("A man, a plan, a canal: Panama"), true);
  assert.equal(isPalindrome("hammersmith"), false);
  assert.equal(isPalindrome(""), false);
  assert.equal(isPalindrome("race a car"), false);
});
