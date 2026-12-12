import assert from "node:assert/strict";

async function get(path, expected = 200) {
  const res = await fetch("http://127.0.0.1:3000" + path, {
    redirect: "error",
    signal: AbortSignal.timeout(60000),
  });
  assert.equal(res.status, expected, path + " returned " + res.status);
  if (path === "/") return res.text();
  assert.match(res.headers.get("content-type") ?? "", /^application\/json/i);
  const body = await res.json();
  assert.equal(body.success, res.ok, path);
  if (!res.ok) assert.ok(body.error?.code, path);
  return body.data;
}

assert.match(await get("/"), /Pathly \| Study Abroad Navigator/);
assert.equal((await get("/api/health")).database, "connected");
const countries = await get("/api/countries");
assert.ok(countries.some((item) => item.slug === "germany" && item.scholarshipAvailable));
await get("/api/countries?search=", 400);
await get("/api/countries/pathly-missing-country", 404);
console.log("Home, database, seeded countries, invalid filter and missing country passed.");
