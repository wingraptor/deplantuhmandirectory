import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { formatPhone, normalizeListings, paginate, phoneHref, safeEmail, safeUrl, searchListings } from "../src/lib/listings.js";

const saved = JSON.parse(readFileSync(new URL("../src/data/listings.json", import.meta.url)));

test("only web links are kept", () => {
  assert.equal(safeUrl("www.sweetnectar.co"), "https://www.sweetnectar.co/");
  assert.equal(safeUrl("javascript:alert(1)"), "");
  assert.equal(safeUrl("data:text/html,x"), "");
  assert.equal(safeUrl(null), "");
  assert.ok(!safeUrl('https://a.com/"><img src=x onerror=alert(1)>').includes('"'));
});

test("email addresses cannot carry extra mail fields", () => {
  assert.equal(safeEmail("a@b.co"), "a@b.co");
  assert.equal(safeEmail("a@b.co?body=hi"), "");
});

test("phone numbers from text or numbers", () => {
  assert.equal(formatPhone(12468507664), "+1-246-850-7664");
  assert.equal(phoneHref("+1 (246) 417-4316"), "tel:+12464174316");
  assert.equal(phoneHref(""), "");
});

test("rows without a name are skipped and missing ids are filled", () => {
  const rows = normalizeListings([{ name: "" }, { name: "Yam House Farms" }]);
  assert.deepEqual(rows.map((r) => [r.id, r.category]), [["yam-house-farms", "Other"]]);
});

test("search matches every word, in one category", () => {
  const listings = normalizeListings([
    { id: "1", name: "Yam House Farms", category: "Farm", description: "Organic produce", address: "St. Joseph" },
    { id: "2", name: "green box", category: "Garden Supplies" },
    { id: "3", name: "Blossom Gardens", category: "Farm" },
  ]);
  assert.deepEqual(searchListings(listings, { query: "organic joseph" }).map((l) => l.id), ["1"]);
  assert.deepEqual(searchListings(listings, { category: "Farm" }).map((l) => l.id), ["3", "1"]);
});

test("saved listings have unique ids and no private columns", () => {
  const listings = normalizeListings(saved);
  assert.ok(listings.length > 0);
  assert.equal(new Set(listings.map((l) => l.id)).size, listings.length);
  for (const row of saved) assert.ok(!("contactPerson" in row) && !("notes" in row));
});

test("undialable numbers are left out", () => {
  const [listing] = normalizeListings([{ name: "Nature Mix", phone: "+12464266649", phone2: "+1246NMIX" }]);
  assert.deepEqual(listing.phones, ["+12464266649"]);
});

test("page numbers stay in range", () => {
  assert.equal(paginate([1, 2, 3], "9", 2).current, 2);
  assert.equal(paginate([], "abc", 2).current, 1);
});
