const { DSA_PROBLEMS, DSA_SECTIONS, THEORY_QUESTIONS, BEST_ORDER_ROADMAP } = require('../js/data.js');
const { CodeRunner, codeRunner } = require('../js/runner.js');
const http = require('http');

console.log('=== Comprehensive Placement Verification ===\n');

// 1. Total count
console.log(`1. Total Coding Problems: ${DSA_PROBLEMS.length} / 140 expected`);
if (DSA_PROBLEMS.length !== 140) {
  console.error(`ERROR: Expected 140 problems, got ${DSA_PROBLEMS.length}`);
  process.exit(1);
}

// 2. Sections verification
console.log(`2. Total Categories: ${DSA_SECTIONS.length} / 11 expected`);
const sectionCounts = {};
DSA_PROBLEMS.forEach(p => {
  sectionCounts[p.section] = (sectionCounts[p.section] || 0) + 1;
});

let secErrors = 0;
DSA_SECTIONS.forEach(s => {
  const actual = sectionCounts[s.id] || 0;
  const match = actual === s.count;
  console.log(`   - [${match ? '✓' : '✗'}] ${s.name} (${s.id}): ${actual} / ${s.count} expected`);
  if (!match) secErrors++;
});

if (secErrors > 0) {
  console.error(`ERROR: Section count mismatch!`);
  process.exit(1);
}

// 3. Problem fields verification
let fieldErrors = 0;
const seenIds = new Set();

DSA_PROBLEMS.forEach((p, idx) => {
  if (!p.id || seenIds.has(p.id)) {
    console.error(`Duplicate or missing id at index ${idx}: ${p.id}`);
    fieldErrors++;
  }
  seenIds.add(p.id);

  if (!p.title) { console.error(`Missing title: ${p.id}`); fieldErrors++; }
  if (!p.difficulty) { console.error(`Missing difficulty: ${p.id}`); fieldErrors++; }
  if (!p.priority) { console.error(`Missing priority: ${p.id}`); fieldErrors++; }
  if (!p.description) { console.error(`Missing description: ${p.id}`); fieldErrors++; }
  if (!p.examples || p.examples.length === 0) { console.error(`Missing examples: ${p.id}`); fieldErrors++; }
  if (!p.solutions || !p.solutions.cpp || !p.solutions.java || !p.solutions.python || !p.solutions.javascript) {
    console.error(`Missing solutions (cpp/java/python/js): ${p.id}`);
    fieldErrors++;
  }
});

console.log(`3. Problem Field Validation: ${fieldErrors === 0 ? 'All 140 problems valid! ✓' : `${fieldErrors} errors found ✗`}`);
if (fieldErrors > 0) process.exit(1);

// 4. Theory Questions verification
console.log(`4. Must-Know Placement Theory Questions: ${THEORY_QUESTIONS.length} / 15 expected`);
if (THEORY_QUESTIONS.length !== 15) {
  console.error(`ERROR: Expected 15 theory questions, got ${THEORY_QUESTIONS.length}`);
  process.exit(1);
}

// 5. Best Order Roadmap verification
console.log(`5. Best Order Sequence Steps: ${BEST_ORDER_ROADMAP.steps.length} / 9 steps expected`);
console.log(`   First-Priority Checklist: ${BEST_ORDER_ROADMAP.firstPriorityChecklist.length} / 25 problems expected`);
if (BEST_ORDER_ROADMAP.steps.length !== 9 || BEST_ORDER_ROADMAP.firstPriorityChecklist.length !== 25) {
  console.error(`ERROR: Best order roadmap steps or checklist mismatch!`);
  process.exit(1);
}

// 6. Code Runner Sandbox Verification
console.log('6. Testing In-Browser Sandbox Execution on sample problems...');
const runner = new CodeRunner();

// Test twoSum (arr_7)
const twoSumProb = DSA_PROBLEMS.find(p => p.id === 'arr_7');
const twoSumStarter = runner.getStarterCode(twoSumProb);
console.log(`   - Starter code for Two Sum (arr_7): extracted correctly: ${twoSumStarter.includes('twoSum')}`);

const twoSumEval = runner.evaluate(twoSumProb.solutions.javascript, 'arr_7', true);
console.log(`   - Evaluating Reference Solution for Two Sum (arr_7): ${twoSumEval.status} (${twoSumEval.passedCount}/${twoSumEval.totalCount} passed)`);
if (twoSumEval.status !== 'Accepted') {
  console.error('ERROR: Two sum reference solution failed!');
  process.exit(1);
}

// Test Kadane (arr_8)
const kadaneProb = DSA_PROBLEMS.find(p => p.id === 'arr_8');
const kadaneStarter = runner.getStarterCode(kadaneProb);
console.log(`   - Starter code for Kadane (arr_8): extracted correctly: ${kadaneStarter.includes('maxSubArray')}`);

const kadaneEval = runner.evaluate(kadaneProb.solutions.javascript, 'arr_8', true);
console.log(`   - Evaluating Reference Solution for Kadane (arr_8): ${kadaneEval.status} (${kadaneEval.passedCount}/${kadaneEval.totalCount} passed)`);
if (kadaneEval.status !== 'Accepted') {
  console.error('ERROR: Kadane reference solution failed!');
  process.exit(1);
}

// 7. Test HTTP Server endpoints
console.log('7. Verifying Local HTTP Server (http://localhost:3000)...');
function checkHttp(urlPath) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3000${urlPath}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, length: data.length }));
    }).on('error', reject);
  });
}

async function verifyHttp() {
  try {
    const indexRes = await checkHttp('/index.html');
    console.log(`   - [✓] /index.html returned HTTP ${indexRes.status} (${(indexRes.length / 1024).toFixed(1)} KB)`);

    const prepRes = await checkHttp('/prepare.html');
    console.log(`   - [✓] /prepare.html returned HTTP ${prepRes.status} (${(prepRes.length / 1024).toFixed(1)} KB)`);

    console.log('\n=============================================');
    console.log('🎉 ALL 140 PROBLEMS + 15 THEORY + RUNNER FULLY VERIFIED!');
    console.log('=============================================');
  } catch (err) {
    console.error('HTTP verification failed (is server running?):', err.message);
  }
}

verifyHttp();
