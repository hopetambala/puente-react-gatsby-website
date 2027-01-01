// Take the round-the-clock support claims off the Technology page. Puente does
// not offer 24/7 support, so the page must not promise it.
//
// Dry-run by default:
//   yarn contentful:apply-support-claim
//
// Publish after reviewing the before and after:
//   yarn contentful:apply-support-claim --publish

import {
  getEnvironment,
  findTypeByGraphqlName,
  getAllEntries,
  getDefaultLocale,
} from "./lib/client.mjs";

const SHOULD_PUBLISH = process.argv.includes("--publish");

// Exact text to replace. Anything around it stays as it is in Contentful.
const EDITS = [
  ["24/7 expert support", "Expert support"],
  [
    "Puente partners receive around-the-clock support from our team of experts. ",
    "",
  ],
];
const CLAIM = /24\/7|(around|round)[- ]the[- ]clock/i;

const environment = await getEnvironment();
const locale = await getDefaultLocale(environment);
const type = await findTypeByGraphqlName(environment, "technologyPage");
const entries = type ? await getAllEntries(environment, type.sys.id) : [];

if (entries.length !== 1) {
  throw new Error(`Expected one Technology page entry, found ${entries.length}.`);
}

const [entry] = entries;
// Publishing would also release anything someone else has left in draft.
if (!entry.isPublished() || entry.isUpdated()) {
  throw new Error("The Technology page has unpublished changes. Review them first.");
}

let changed = 0;
for (const [name, values] of Object.entries(entry.fields)) {
  const before = values[locale];
  if (typeof before !== "string") continue;
  const after = EDITS.reduce((text, [from, to]) => text.replace(from, to), before);
  if (after !== before) {
    console.log(`${name}\n  before: ${before}\n  after:  ${after}\n`);
    values[locale] = after;
    changed += 1;
  }
}

if (CLAIM.test(JSON.stringify(entry.fields))) {
  throw new Error("A round-the-clock claim is still there. Nothing was published.");
}
if (!changed) {
  console.log("The claims are already gone; no changes needed.");
  process.exit(0);
}
if (!SHOULD_PUBLISH) {
  console.log("Dry run complete. Re-run with --publish to update and publish.");
  process.exit(0);
}

let updated = await entry.update();
updated = await updated.publish();
console.log(`Updated and published (Contentful version ${updated.sys.version}).`);
