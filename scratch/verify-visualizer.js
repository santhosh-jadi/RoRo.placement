const assert = require('assert');
const { DSA_PROBLEMS } = require('../js/data.js');
const VisEngineCore = require('../js/vis-engine.js');
const VisLinearTracers = require('../js/vis-tracers-linear.js');
const VisAdvancedTracers = require('../js/vis-tracers-advanced.js');

console.log('=== Visualization Engine Verification ===\n');

// 1. Verify all 140 problems resolve to valid step traces
let totalStepsGenerated = 0;
const kindsUsed = new Set();

for (const prob of DSA_PROBLEMS) {
  const trace = VisAdvancedTracers.resolveTrace(prob);
  assert(!trace.error, `Error resolving ${prob.id}: ${trace.error}`);
  assert(!trace.unsupported, `Unsupported problem ${prob.id}: ${prob.title}`);
  assert(Array.isArray(trace.steps) && trace.steps.length > 0, `No steps for ${prob.id}`);
  assert(Array.isArray(trace.pseudocode) && trace.pseudocode.length > 0, `No pseudocode for ${prob.id}`);

  totalStepsGenerated += trace.steps.length;
  kindsUsed.add(trace.visualKind);

  trace.steps.forEach((s, idx) => {
    assert.strictEqual(s.stepNumber, idx + 1, `${prob.id} stepNumber mismatch`);
    assert(typeof s.activeLine === 'number' && s.activeLine >= 1, `${prob.id} activeLine invalid`);
    assert(typeof s.operation === 'string' && s.operation.length > 0, `${prob.id} operation missing`);
    assert(typeof s.what === 'string' && s.what.length > 0, `${prob.id} what explanation missing`);
    assert(typeof s.changing === 'string' && s.changing.length > 0, `${prob.id} changing explanation missing`);
    assert(typeof s.why === 'string' && s.why.length > 0, `${prob.id} why explanation missing`);
    assert(typeof s.next === 'string' && s.next.length > 0, `${prob.id} next explanation missing`);
    assert(typeof s.comparisonCount === 'number', `${prob.id} comparisonCount missing`);
    assert(typeof s.swapCount === 'number', `${prob.id} swapCount missing`);
  });

  if (trace.randomGenerator) {
    const rand = trace.randomGenerator();
    const randTrace = VisAdvancedTracers.resolveTrace(prob, rand);
    assert(!randTrace.error && randTrace.steps.length > 0, `Random input failed for ${prob.id}: ${rand}`);
  }
}

console.log(`[✓] All ${DSA_PROBLEMS.length}/140 problems resolved cleanly (${totalStepsGenerated} total steps across ${kindsUsed.size} visual kinds: ${[...kindsUsed].join(', ')})`);

// 2. Verify Two Sum exact beginner trace ([2, 7, 11, 15] | 9)
const twoSum = DSA_PROBLEMS.find(p => p.id === 'arr_7');
const tsTrace = VisAdvancedTracers.resolveTrace(twoSum, '2, 7, 11, 15 | 9');
assert(tsTrace.steps.length === 7, `Expected 7 steps for Two Sum [2,7,11,15]|9, got ${tsTrace.steps.length}`);
assert(tsTrace.steps[0].pointerPositions.L === 0 && tsTrace.steps[0].pointerPositions.R === 3);
assert(tsTrace.steps[1].variables.sum === 17);
assert(tsTrace.steps[3].variables.sum === 13);
assert(tsTrace.steps[5].variables.sum === 9);
assert(tsTrace.steps[6].operation === 'FOUND' && tsTrace.steps[6].variables.result === '[0, 1]');
console.log('[✓] Two Sum ([2, 7, 11, 15] | 9) exact 7-step trace verified');

// 3. Verify custom input validation
const badInput = VisAdvancedTracers.resolveTrace(twoSum, 'abc, def | xyz');
assert(badInput.error, 'Invalid input should return validation error');
console.log('[✓] Input validation rejects malformed input cleanly');

// 4. Verify Playback Controller reversible navigation
let observedIdx = -1;
const ctrl = new VisEngineCore.VisPlaybackController((i) => { observedIdx = i; });
ctrl.setTotalSteps(7);
assert.strictEqual(observedIdx, 0);
ctrl.stepForward();
ctrl.stepForward();
assert.strictEqual(observedIdx, 2);
ctrl.stepBackward();
assert.strictEqual(observedIdx, 1);
ctrl.seek(5);
assert.strictEqual(observedIdx, 5);
ctrl.reset();
assert.strictEqual(observedIdx, 0);
console.log('[✓] VisPlaybackController reversible navigation verified');

// 5. Verify unknown fallback message
const unknown = VisAdvancedTracers.resolveTrace({ id: 'x_1', title: 'Unknown', section: 'unknown', patterns: [] });
assert(unknown.unsupported === true && unknown.message.includes('No interactive visualizer'), 'Fallback message verified');
console.log('[✓] Unsupported algorithm fallback message verified');

console.log('\n🎉 ALL VISUALIZATION ENGINE TESTS PASSED!');
