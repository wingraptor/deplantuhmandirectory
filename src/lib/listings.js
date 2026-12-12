// Pure helpers for listing data. Listings come from a spreadsheet that the
// public can submit to, so links and addresses are checked before use.

const text = (value) => String(value ?? "").trim();

export function safeUrl(value) {
  const raw = text(value);
  if (!raw) return "";
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
    const isWeb = url.protocol === "http:" || url.protocol === "https:";
    return isWeb && url.hostname.includes(".") ? url.href : "";
  } catch {
    return "";
  }
}

export function safeEmail(value) {
  const email = text(value);
  return /^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(email) ? email : "";
}

export function formatPhone(value) {
  const digits = text(value).replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+1-${digits.slice(1, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return text(value);
}

export function phoneHref(value) {
  const digits = text(value).replace(/\D/g, "");
  // Too short to dial, such as a number half written in letters
  if (digits.length < 7) return "";
  const international = text(value).startsWith("+") || (digits.length === 11 && digits.startsWith("1"));
  return `tel:${international ? "+" : ""}${digits}`;
}

const slug = (value) => text(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function normalizeListings(rows) {
  return rows
    .filter((row) => text(row.name))
    .map((row) => ({
      id: text(row.id) || slug(row.name),
      name: text(row.name),
      category: text(row.category) || "Other",
      description: text(row.description) || text(row.descriptionLong),
      details: text(row.descriptionLong) || text(row.description),
      logo: safeUrl(row.logoUrl),
      address: text(row.address),
      email: safeEmail(row.email),
      phones: [row.phone, row.phone2].map(text).filter(phoneHref),
      website: safeUrl(row.website),
      facebook: safeUrl(row.facebook),
      instagram: safeUrl(row.instagram),
      twitter: safeUrl(row.twitter),
    }));
}

export function categoriesOf(listings) {
  const counts = new Map();
  for (const { category } of listings) counts.set(category, (counts.get(category) ?? 0) + 1);
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

// Every word typed must appear somewhere in the listing
export function searchListings(listings, { category = "", query = "" } = {}) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return listings
    .filter((item) => !category || item.category === category)
    .filter((item) => {
      const haystack = [item.name, item.category, item.details, item.address].join(" ").toLowerCase();
      return words.every((word) => haystack.includes(word));
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function paginate(items, requested, size) {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(Math.max(Number.parseInt(requested, 10) || 1, 1), pages);
  return { current, pages, items: items.slice((current - 1) * size, current * size) };
}
