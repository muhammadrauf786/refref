import { describe, expect, it } from "vitest";
import { authAppReturnPath, callbackPath } from "./auth-callback";

describe("authAppReturnPath", () => {
  it("keeps a path of the auth app", () => {
    for (const path of ["/callback", "/accept-invitation/inv_1?x=1", "/"])
      expect(authAppReturnPath(path)).toBe(path);
  });

  it("sends any other destination through the callback page", () => {
    for (const value of [
      "https://app.example.test/acme",
      "//evil.example.test/x",
      "/\\evil.example.test",
      "/\t/evil.example.test/x",
      "/\n/evil.example.test/x",
      "/\r/evil.example.test/x",
      "javascript:alert(1)",
      "",
    ])
      expect(authAppReturnPath(value)).toBe(callbackPath(value));
  });
});
