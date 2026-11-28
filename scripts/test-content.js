/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const test = require("node:test");
const assert = require("node:assert");

const root = path.join(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf-8");

function filesUnder(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...filesUnder(rel, exts));
    else if (exts.some((e) => entry.name.endsWith(e))) out.push(rel);
  }
  return out;
}

// Everything that renders visible copy.
const UI_FILES = ["app/page.tsx", "app/success/page.tsx", "lib/content.ts", ...filesUnder("components", [".tsx"])];

test("Devine Digital Academy landing page", async (t) => {
  const content = read("lib/content.ts");

  await t.test("content: Razorpay payment link is intact", () => {
    assert.match(content, /https:\/\/rzp\.io\/rzp\/G9oTVv8Z/);
  });

  await t.test("content: mentor, price and co-founder title present", () => {
    assert.ok(content.includes("Mr. Vivek Maurya"));
    assert.ok(content.includes('"₹999"'));
    assert.ok(content.includes("Co-Founder, Devine Digital Academy"));
  });

  await t.test("content: all 12 modules, 6 FAQs and 9 reviews present", () => {
    for (let i = 1; i <= 12; i++) {
      assert.ok(content.includes(`no: "${String(i).padStart(2, "0")}"`), `module ${i} missing`);
    }
    assert.strictEqual((content.match(/\bq: "/g) || []).length, 6, "expected 6 FAQs");
    for (const name of ["Lakhwinder Chouhan", "Nilofar digital", "Parveen Garg", "Isha Kaushik"]) {
      assert.ok(content.includes(name), `review from ${name} missing`);
    }
    const reviewsBlock = content.slice(content.indexOf("export const REVIEWS"), content.indexOf("export const FAQS"));
    assert.strictEqual((reviewsBlock.match(/\{ name: "/g) || []).length, 9, "expected 9 reviews");
  });

  await t.test("content: video IDs present", () => {
    for (const id of ["2wx8YFyenbc", "YqWambOuoC0", "eQh4P4bl5TA"]) {
      assert.ok(content.includes(id), `video ${id} missing`);
    }
  });

  await t.test("page: every section is mounted, old share section is gone", () => {
    const page = read("app/page.tsx");
    for (const c of ["Hero", "TrustStrip", "AdChallenge", "Curriculum", "Mentor", "Certificate", "Reviews", "HowItWorks", "Pricing", "Faq", "SiteFooter", "MobileDock"]) {
      assert.ok(page.includes(`<${c}`), `<${c}> not rendered`);
    }
    // The only share action allowed is the one-tap WhatsApp challenge link.
    for (const file of UI_FILES) {
      assert.ok(!/Spread the Word|whatsapp\.com\/send|sharer\.php/i.test(read(file)), `share UI found in ${file}`);
    }
  });

  await t.test("live ad studio: goals and challenge point at real modules", () => {
    const modules = new Set([...content.matchAll(/no: "(\d{2})"/g)].map((m) => m[1]));
    const goals = content.slice(content.indexOf("export const GOALS"), content.indexOf("export function moduleByNo"));
    const goalRefs = [...goals.matchAll(/modules: \[([^\]]+)\]/g)].flatMap((m) => m[1].match(/\d{2}/g));
    assert.strictEqual(goalRefs.length, 12, "expected 4 goals x 3 modules");
    const challenge = content.slice(content.indexOf("export const CHALLENGE"));
    const challengeRefs = challenge.match(/modules: \[([^\]]+)\]/)[1].match(/\d{2}/g);
    for (const no of [...goalRefs, ...challengeRefs]) assert.ok(modules.has(no), `module ${no} does not exist`);
  });

  await t.test("live ad studio: sample numbers are labelled and income is never promised", () => {
    const challenge = read("components/sections/ad-challenge.tsx");
    assert.ok(/Illustrative example/.test(challenge), "challenge must say its numbers are illustrative");
    const goals = content.slice(content.indexOf("export const GOALS"), content.indexOf("export function moduleByNo"));
    assert.ok(!/₹|earn|lakh|per month/i.test(goals), "goal milestones must describe skills, not income");
  });

  await t.test("page: nav anchors resolve to section ids", () => {
    const ids = UI_FILES.map(read).join("\n");
    for (const anchor of ["curriculum", "mentor", "reviews", "faq", "pricing", "hero", "challenge", "certificate", "how-it-works"]) {
      assert.ok(ids.includes(`id="${anchor}"`), `missing id="${anchor}"`);
    }
  });

  await t.test("copy: no em or en dashes in visible UI copy", () => {
    for (const file of UI_FILES) {
      const lines = read(file).split("\n");
      lines.forEach((line, i) => {
        assert.ok(!/[—–]/.test(line), `${file}:${i + 1} contains an em/en dash`);
      });
    }
  });

  await t.test("privacy: leads are not stored in the browser or logged", () => {
    for (const file of UI_FILES) {
      assert.ok(!read(file).includes("localStorage"), `${file} uses localStorage`);
    }
    const route = read("app/api/leads/route.ts");
    assert.ok(!/console\.\w+\([^)]*\b(name|phone|email)\b\s*[,}]/.test(route), "lead fields are logged");
  });

  await t.test("structured data: schema types present and FAQ comes from shared content", () => {
    const jsonLd = read("app/jsonld.ts");
    for (const type of ["WebSite", "EducationalOrganization", "Person", "Course", "FAQPage", "VideoObject", "BreadcrumbList"]) {
      assert.ok(jsonLd.includes(`"@type": "${type}"`), `${type} schema missing`);
    }
    assert.ok(jsonLd.includes('"price": "999"'));
    assert.ok(jsonLd.includes('"inLanguage": "hi"'));
    assert.ok(jsonLd.includes("FAQS.map"), "FAQPage should be generated from lib/content FAQS");

    const layout = read("app/layout.tsx");
    assert.ok(layout.includes('import { jsonLd } from "./jsonld";'));
    assert.ok(layout.includes('type="application/ld+json"'));
  });

  await t.test("fonts: loaded with next/font, not a Google Fonts <link>", () => {
    const layout = read("app/layout.tsx");
    assert.ok(layout.includes('from "next/font/google"'));
    assert.ok(!layout.includes("fonts.googleapis.com"));
  });

  await t.test("ESLint passes", () => {
    try {
      execSync("npm run lint", { cwd: root, stdio: "pipe", shell: true });
    } catch (error) {
      assert.fail(`ESLint failed:\n${error.stdout || ""}${error.stderr || ""}`);
    }
  });

  await t.test("Next.js production build passes", () => {
    try {
      execSync("npm run build", { cwd: root, stdio: "pipe", shell: true });
    } catch (error) {
      assert.fail(`Build failed:\n${error.stdout || ""}${error.stderr || ""}`);
    }
  });
});
