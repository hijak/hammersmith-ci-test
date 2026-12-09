// Small utility helpers: just enough real code for CI to install, run and test.

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function wordCount(text) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  return words.length;
}

export function isPalindrome(text) {
  const s = String(text).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!s) return false;
  return s === [...s].reverse().join("");
}
