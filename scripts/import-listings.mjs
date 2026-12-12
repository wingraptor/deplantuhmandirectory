// Turns a CSV export of the "Contacts" tab into src/data/listings.json.
// Only the columns below are copied, so contact names and notes stay private.
import { readFileSync, writeFileSync } from "node:fs";
import Papa from "papaparse";

export const PUBLIC_FIELDS = [
  "id", "name", "category", "description", "descriptionLong", "email", "phone",
  "phone2", "address", "website", "facebook", "instagram", "twitter", "logoUrl",
];

const file = process.argv[2];
if (!file) {
  console.error("Usage: npm run import -- path/to/Contacts.csv");
  process.exit(1);
}

const { data, meta } = Papa.parse(readFileSync(file, "utf8"), {
  header: true,
  skipEmptyLines: true,
  transformHeader: (header) => header.replace(/^\uFEFF/, "").trim(),
});

// Guard against importing the wrong tab, such as the raw form responses
const missing = ["id", "name", "category"].filter((field) => !meta.fields.includes(field));
if (missing.length) {
  console.error(`This does not look like the Contacts tab. Missing columns: ${missing.join(", ")}`);
  process.exit(1);
}

const rows = data
  .filter((row) => row.name?.trim())
  .map((row) =>
    Object.fromEntries(PUBLIC_FIELDS.map((field) => [field, row[field]?.trim()]).filter(([, value]) => value))
  );

writeFileSync(new URL("../src/data/listings.json", import.meta.url), JSON.stringify(rows, null, 2) + "\n");
console.log(`Wrote ${rows.length} listings`);
