import { expect, test } from "bun:test";
import { isDisposableEmail } from "./disposable-email.ts";

test("blocks throwaway email domains", () => {
  expect(isDisposableEmail("tamiworkman5033@euploading.com")).toBe(true);
  expect(isDisposableEmail("x@MAILINATOR.com")).toBe(true);
});
test("allows real email domains", () => {
  expect(isDisposableEmail("samigwe@icloud.com")).toBe(false);
  expect(isDisposableEmail("matthew@astellsolutions.com")).toBe(false);
});
