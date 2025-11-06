import { expect } from "vitest";

(async () => {
  const mod = await import("@testing-library/jest-dom/matchers");
  const matchers = (mod && (mod.default ?? mod)) as Record<string, any>;
  expect.extend(matchers);
})();
