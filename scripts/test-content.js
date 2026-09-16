/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const test = require('node:test');
const assert = require('node:assert');

const projectRoot = path.join(__dirname, '..');
const pagePath = path.join(projectRoot, 'app', 'page.tsx');

test('Devine Digital Academy landing page content and integrity tests', async (t) => {
  
  await t.test('Page file exists', () => {
    assert.ok(fs.existsSync(pagePath), 'app/page.tsx does not exist');
  });

  const pageContent = fs.readFileSync(pagePath, 'utf-8');

  await t.test('Contains correct Razorpay payment link', () => {
    const enrollLinkPattern = /https:\/\/rzp\.io\/rzp\/G9oTVv8Z/;
    assert.ok(enrollLinkPattern.test(pageContent), 'Razorpay payment URL is missing or incorrect');
  });

  await t.test('Contains Mr. Vivek Maurya as mentor', () => {
    assert.ok(pageContent.includes('Mr. Vivek Maurya'), 'Mentor name Vivek Maurya is missing');
  });

  await t.test('Contains ₹999 price tags', () => {
    assert.ok(pageContent.includes('₹999'), 'Course pricing of ₹999 is missing');
  });

  await t.test('Does not contain unused Clock import from lucide-react', () => {
    const clockImportPattern = /\bClock\b/;
    const lucideImport = pageContent.slice(0, pageContent.indexOf('from "lucide-react"'));
    assert.ok(!clockImportPattern.test(lucideImport), 'Unused Clock import is still present');
  });

  await t.test('Unescaped quotes have been resolved', () => {
    // Check that we don't have common unescaped quote occurrences in JSX
    assert.ok(!pageContent.includes("Tools You'll Master"), 'Unescaped quote "Tools You\'ll Master" found');
    assert.ok(!pageContent.includes("Industry's most powerful"), 'Unescaped quote "Industry\'s most powerful" found');
    assert.ok(!pageContent.includes("You'll be equipped to"), 'Unescaped quote "You\'ll be equipped to" found');
    assert.ok(!pageContent.includes("Don't miss your chance"), 'Unescaped quote "Don\'t miss your chance" found');
    assert.ok(!pageContent.includes("won't last"), 'Unescaped quote "won\'t last" found');
  });

  await t.test('Contains co-founder title, reviews, and video embeds from live site migration', () => {
    assert.ok(pageContent.includes('Mr. Vivek Maurya (Co-Founder, Devine Digital Academy)'), 'Co-founder line in hero is missing');
    assert.ok(pageContent.includes('Lakhwinder Chouhan'), 'Student review from Lakhwinder Chouhan is missing');
    assert.ok(pageContent.includes('Nilofar digital'), 'Student review from Nilofar digital is missing');
    assert.ok(pageContent.includes('2wx8YFyenbc'), 'Main promotional video embed ID is missing');
    assert.ok(pageContent.includes('eQh4P4bl5TA'), 'Aarti Rai success story video embed ID is missing');
    assert.ok(pageContent.includes('YqWambOuoC0'), 'Doshant Singh success story video embed ID is missing');
  });

  await t.test('JSON-LD structured data exists and is complete', () => {
    const jsonLdPath = path.join(projectRoot, 'app', 'jsonld.ts');
    assert.ok(fs.existsSync(jsonLdPath), 'app/jsonld.ts does not exist');
    const jsonLdContent = fs.readFileSync(jsonLdPath, 'utf-8');

    // Schema types present in @graph
    assert.ok(jsonLdContent.includes('"@type": "WebSite"'), 'WebSite schema missing');
    assert.ok(jsonLdContent.includes('"@type": "EducationalOrganization"'), 'EducationalOrganization schema missing');
    assert.ok(jsonLdContent.includes('"@type": "Person"'), 'Person schema missing');
    assert.ok(jsonLdContent.includes('"@type": "Course"'), 'Course schema missing');
    assert.ok(jsonLdContent.includes('"@type": "FAQPage"'), 'FAQPage schema missing');
    assert.ok(jsonLdContent.includes('"@type": "VideoObject"'), 'VideoObject schema missing');
    assert.ok(jsonLdContent.includes('"@type": "BreadcrumbList"'), 'BreadcrumbList schema missing');

    // Brand and Academy details
    assert.ok(jsonLdContent.includes('Devine Digital Academy'), 'Brand Devine Digital Academy is missing');
    assert.ok(jsonLdContent.includes('Mr. Vivek Maurya'), 'Instructor Mr. Vivek Maurya is missing');
    assert.ok(jsonLdContent.includes('"price": "999"'), 'Course price ₹999 is missing');
    assert.ok(jsonLdContent.includes('"inLanguage": "hi"'), 'Hindi language tag is missing');

    // Check syllabus modules
    assert.ok(jsonLdContent.includes('01. Digital Marketing Fundamentals'), 'Module 1 missing');
    assert.ok(jsonLdContent.includes('12. How to Close Deals and Get Paid Easily'), 'Module 12 missing');

    // Check FAQs
    assert.ok(jsonLdContent.includes('Is this course suitable for complete beginners?'), 'FAQ 1 missing');
    assert.ok(jsonLdContent.includes('Can I earn money after this course?'), 'FAQ 6 missing');

    // Check integration in layout.tsx
    const layoutPath = path.join(projectRoot, 'app', 'layout.tsx');
    const layoutContent = fs.readFileSync(layoutPath, 'utf-8');
    assert.ok(layoutContent.includes('import { jsonLd } from "./jsonld";'), 'layout.tsx does not import jsonLd');
    assert.ok(layoutContent.includes('type="application/ld+json"'), 'application/ld+json script tag missing in layout.tsx');
  });

  await t.test('Runs ESLint check successfully', () => {
    try {
      execSync('npm run lint', { cwd: projectRoot, stdio: 'pipe', shell: true });
      assert.ok(true, 'ESLint check passed');
    } catch (error) {
      const output = (error.stdout ? error.stdout.toString() : '') + (error.stderr ? error.stderr.toString() : '');
      assert.fail(`ESLint checks failed: ${output || error.message}`);
    }
  });

  await t.test('Runs Next.js production build successfully', () => {
    try {
      execSync('npm run build', { cwd: projectRoot, stdio: 'pipe', shell: true });
      assert.ok(true, 'Next.js build passed');
    } catch (error) {
      const output = (error.stdout ? error.stdout.toString() : '') + (error.stderr ? error.stderr.toString() : '');
      assert.fail(`Next.js production build failed: ${output || error.message}`);
    }
  });

});
