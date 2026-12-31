// Strict Step 1–6 deep-chapter & ledger completeness validator.
// Fails with exit code 1 if ANY ledger item for a deepened chapter lacks a valid
// status ("extracted" | "merged" | "skipped"), if any figure lacks inspectedPageImage
// + whatItShows + howToRead + keyInsight + originalRedraw, or if the 3 provenances
// (authorSays / inference / workedExample) or Step 4 QA score (>=9/10) are missing.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const LEDGERS_DIR = path.join(ROOT, 'knowledge', 'ledgers');
const CHAPTERS_DIR = path.join(ROOT, 'knowledge', 'chapters');
const QA_DIR = path.join(ROOT, 'knowledge', 'qa');

let errors = 0;
let warnings = 0;
const err = (ctx, msg) => { console.error(`  [ERROR] ${ctx}: ${msg}`); errors++; };
const warn = (ctx, msg) => { console.warn(`  [WARN]  ${ctx}: ${msg}`); warnings++; };

const checkBi = (ctx, obj, field, min = 10) => {
  if (!obj || typeof obj !== 'object') return err(ctx, `${field} missing`);
  for (const lang of ['en', 'pt']) {
    if (typeof obj[lang] !== 'string' || obj[lang].trim().length < min) {
      err(ctx, `${field}.${lang} missing or <${min} chars`);
    }
  }
};

const checkBiArr = (ctx, obj, field, minItems = 1) => {
  if (!obj || typeof obj !== 'object') return err(ctx, `${field} missing`);
  for (const lang of ['en', 'pt']) {
    if (!Array.isArray(obj[lang]) || obj[lang].length < minItems) {
      err(ctx, `${field}.${lang} must be array with >=${minItems} items`);
    } else {
      const bad = obj[lang].filter(x => typeof x !== 'string' || x.trim().length < 10);
      if (bad.length) err(ctx, `${field}.${lang} has ${bad.length} empty or <10 char item(s)`);
    }
  }
};

if (!fs.existsSync(CHAPTERS_DIR)) {
  console.error('No knowledge/chapters/ directory found.');
  process.exit(1);
}

const chapterFiles = fs.readdirSync(CHAPTERS_DIR)
  .filter(f => f.endsWith('.json') && !/-part[A-Z0-9]+\.json$/i.test(f))
  .sort();

if (!chapterFiles.length) {
  console.error('No merged deep chapter JSON files found in knowledge/chapters/.');
  process.exit(1);
}

const VALID_STATUS = new Set(['extracted', 'merged', 'skipped']);

for (const file of chapterFiles) {
  const ctx = file;
  const ch = JSON.parse(fs.readFileSync(path.join(CHAPTERS_DIR, file), 'utf8'));
  const ledgerPath = path.join(LEDGERS_DIR, `${ch.bookSlug}.ledger.json`);
  if (!fs.existsSync(ledgerPath)) {
    err(ctx, `Missing ledger ${ledgerPath}`);
    continue;
  }
  const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
  if (!ledger.bookUnderstanding?.centralArgument?.en || !ledger.bookUnderstanding?.centralArgument?.pt) {
    err(ctx, `Ledger ${ch.bookSlug} missing Step 2 bookUnderstanding`);
  }

  // 1. Validate Step 3 provenance separation & section depth
  checkBi(ctx, ch.title, 'title', 4);
  checkBi(ctx, ch.shortAnswer, 'shortAnswer', 40);
  if (!Array.isArray(ch.problemEntryPoints) || ch.problemEntryPoints.length < 3) {
    err(ctx, 'problemEntryPoints must have >=3 user symptoms');
  }
  if (!Array.isArray(ch.sections) || ch.sections.length < 3) {
    err(ctx, `sections must have >=3 deep sections (found ${ch.sections?.length || 0})`);
  }

  for (const s of ch.sections || []) {
    const sctx = `${ctx}#${s.id}`;
    checkBi(sctx, s.title, 'title', 3);
    // Provenance 1: Author says
    checkBi(sctx, s.authorSays?.plainLanguage, 'authorSays.plainLanguage', 25);
    checkBiArr(sctx, s.authorSays?.fullTheory, 'authorSays.fullTheory', 1);
    if (!Array.isArray(s.authorSays?.principles) || s.authorSays.principles.length < 1) {
      err(sctx, 'authorSays.principles must have >=1 principle');
    }
    // Provenance 2: Inference
    checkBiArr(sctx, s.inference?.howToApply?.steps, 'inference.howToApply.steps', 2);
    checkBi(sctx, s.inference?.howToApply?.whereItFits, 'inference.howToApply.whereItFits', 15);
    checkBi(sctx, s.inference?.howToApply?.whenNotToUse, 'inference.howToApply.whenNotToUse', 15);
    checkBi(sctx, s.inference?.howToApply?.verificationCheck, 'inference.howToApply.verificationCheck', 15);
    if (!Array.isArray(s.inference?.tradeOffs) || s.inference.tradeOffs.length < 1) {
      err(sctx, 'inference.tradeOffs must have >=1 trade-off');
    }
    checkBiArr(sctx, s.inference?.commonMistakes, 'inference.commonMistakes', 1);
    // Provenance 3: Original worked example
    checkBi(sctx, s.workedExample?.title, 'workedExample.title', 4);
    checkBi(sctx, s.workedExample?.scenario, 'workedExample.scenario', 20);
    if (typeof s.workedExample?.codeOrNumbers !== 'string' || s.workedExample.codeOrNumbers.trim().length < 25) {
      err(sctx, 'workedExample.codeOrNumbers missing or too short');
    }
    checkBi(sctx, s.workedExample?.outcome, 'workedExample.outcome', 15);
    // Links, Search Terms & Exact Source
    if (!Array.isArray(s.links) || s.links.length < 1) err(sctx, 'links must have >=1 typed cross-link');
    for (const lk of s.links || []) {
      if (!['prerequisite', 'related', 'opposing'].includes(lk.type)) err(sctx, `invalid link type "${lk.type}"`);
      checkBi(sctx, lk.explanation, 'link.explanation', 15);
    }
    if (!s.source?.book || !s.source?.chapter || !s.source?.section || !s.source?.pages) {
      err(sctx, 'source must declare book, chapter, section, and pages');
    }
  }

  // 2. Validate every extracted figure has visual inspection + whatItShows + howToRead + keyInsight + originalRedraw
  for (const fig of ch.figures || []) {
    const fctx = `${ctx}#${fig.figRef}`;
    if (fig.inspectedPageImage !== true) err(fctx, 'inspectedPageImage must be true');
    checkBi(fctx, fig.title, 'title', 3);
    checkBi(fctx, fig.whatItShows, 'whatItShows', 20);
    checkBi(fctx, fig.howToRead, 'howToRead', 15);
    checkBi(fctx, fig.keyInsight, 'keyInsight', 15);
    const hasAscii = typeof fig.originalRedraw?.ascii === 'string' && fig.originalRedraw.ascii.trim().length >= 15;
    const hasSvg = typeof fig.originalRedraw?.svg === 'string' && fig.originalRedraw.svg.includes('<svg');
    if (!hasAscii && !hasSvg) err(fctx, 'originalRedraw must include ascii or inline svg');
  }

  // 3. STRICT LEDGER PROOF (Step 4): EVERY ledger item in this chapter MUST have valid status!
  const chLedgerItems = ledger.items.filter(it => it.chapterNum === ch.chapterNum);
  const counts = { total: chLedgerItems.length, extracted: 0, merged: 0, skipped: 0, missing: 0 };
  for (const it of chLedgerItems) {
    if (!VALID_STATUS.has(it.status)) {
      err(ctx, `Ledger item ${it.id} (${it.ref}) has invalid/missing status "${it.status}"`);
      counts.missing++;
    } else {
      counts[it.status]++;
      if (it.status === 'merged' && !it.mergedInto) err(ctx, `Ledger item ${it.id} marked merged without mergedInto`);
      if (it.status === 'skipped' && !it.skipReason) err(ctx, `Ledger item ${it.id} marked skipped without skipReason`);
    }
  }

  // 4. Verify Step 4 Blind 10-Question QA report exists and scores >= 9/10
  const qaPath = path.join(QA_DIR, `${ch.bookSlug}-ch${String(ch.chapterNum).padStart(2, '0')}.json`);
  let qaScoreStr = 'MISSING';
  if (!fs.existsSync(qaPath)) {
    err(ctx, `Missing Step 4 blind 10-question QA report at ${qaPath}`);
  } else {
    const qa = JSON.parse(fs.readFileSync(qaPath, 'utf8'));
    qaScoreStr = `${qa.score}/${qa.total}`;
    if ((qa.total || 0) < 10) err(ctx, `QA test must have >=10 hard questions (found ${qa.total})`);
    if ((qa.score || 0) < 9) err(ctx, `QA test score ${qa.score}/${qa.total} is below mandatory 9/10 threshold`);
  }

  console.log(
    `✓ ${ctx}: ${ch.sections?.length || 0} deep sections | ${ch.figures?.length || 0} inspected figures | ledger ${counts.total} (extracted=${counts.extracted}, merged=${counts.merged}, skipped=${counts.skipped}, missing=${counts.missing}) | QA ${qaScoreStr}`
  );
}

// Validate Step 5 Concept Map & Step 6 2025-2026 Updates if present
for (const [name, rel] of [
  ['concept-map', 'knowledge/concept-map.json'],
  ['updates-2025-2026', 'knowledge/updates-2025-2026.json'],
  ['skill-evals', 'knowledge/skill-evals.json'],
]) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    warn(name, `${rel} not yet generated`);
  } else {
    const data = JSON.parse(fs.readFileSync(full, 'utf8'));
    console.log(`✓ ${rel}: verified valid JSON (${Object.keys(data).join(', ')})`);
  }
}

console.log(`\nDeep Knowledge Validation: ${errors} error(s), ${warnings} warning(s).`);
if (errors > 0) process.exit(1);
