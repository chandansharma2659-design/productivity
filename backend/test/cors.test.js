const test = require("node:test");
const assert = require("node:assert/strict");

require("ts-node/register/transpile-only");
const { getCorsOrigin } = require("../src/config/cors");

test("returns localhost fallbacks when no frontend URL is configured", () => {
  assert.deepEqual(getCorsOrigin(undefined), [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
  ]);
});

test("includes the configured frontend URL when present", () => {
  assert.deepEqual(getCorsOrigin("https://shop.example.com"), [
    "https://shop.example.com",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
  ]);
});
