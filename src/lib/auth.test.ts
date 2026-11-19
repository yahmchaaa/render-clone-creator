import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { friendlyAuthError, passwordStrength } from "./auth";

describe("auth helpers", () => {
  test("explains wrong password", () => {
    assert.match(friendlyAuthError({ code: "invalid_credentials" }), /don't match/);
  });
  test("explains unverified email", () => {
    assert.match(friendlyAuthError({ code: "email_not_confirmed" }), /confirm your email/);
  });
  test("explains email in use", () => {
    assert.match(friendlyAuthError({ code: "user_already_exists" }), /already exists/);
  });
  test("scores passwords", () => {
    assert.equal(passwordStrength("Abcdefgh12!xyz").score, 4);
    assert.equal(passwordStrength("abc").score, 0);
  });
});
