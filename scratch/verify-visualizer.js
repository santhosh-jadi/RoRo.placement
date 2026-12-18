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
    assert(typeof s.activeLine === 'number' && s.activeLine >= 1 && s.activeLine <= trace.pseudocode.length,
      `${prob.id} activeLine ${s.activeLine} out of pseudocode bounds 1..${trace.pseudocode.length}`);
    assert(typeof s.operation === 'string' && s.operation.length > 0, `${prob.id} operation missing`);
    assert(typeof s.what === 'string' && s.what.length > 0, `${prob.id} what explanation missing`);
    assert(typeof s.changing === 'string' && s.changing.length > 0, `${prob.id} changing explanation missing`);
    assert(typeof s.why === 'string' && s.why.length > 0, `${prob.id} why explanation missing`);
    assert(typeof s.next === 'string' && s.next.length > 0, `${prob.id} next explanation missing`);
    assert(typeof s.comparisonCount === 'number', `${prob.id} comparisonCount missing`);
    assert(typeof s.swapCount === 'number', `${prob.id} swapCount missing`);
  });

  if (Array.isArray(trace.examples)) {
    for (const ex of trace.examples) {
      const exTrace = VisAdvancedTracers.resolveTrace(prob, ex.input);
      assert(!exTrace.error && exTrace.steps.length > 0, `Example "${ex.label}" failed for ${prob.id}: ${exTrace.error}`);
    }
  }

  if (trace.randomGenerator) {
    const rand = trace.randomGenerator();
    const randTrace = VisAdvancedTracers.resolveTrace(prob, rand);
    assert(!randTrace.error && randTrace.steps.length > 0, `Random input failed for ${prob.id}: ${rand}`);
  }
}

console.log(`[✓] All ${DSA_PROBLEMS.length}/140 problems resolved cleanly (${totalStepsGenerated} total steps across ${kindsUsed.size} visual kinds, activeLine & examples verified)`);

// Verify critical problem-specific routings & algorithmic correctness
function byId(id) { return DSA_PROBLEMS.find(p => p.id === id); }

// N-Queens -> grid with queens placed
const nq = VisAdvancedTracers.resolveTrace(byId('rec_5'));
assert.strictEqual(nq.visualKind, 'grid', 'rec_5 N-Queens must render grid');
assert(nq.steps[nq.steps.length - 1].operation === 'FOUND' && nq.steps[nq.steps.length - 1].variables.queensPlaced === 4, 'rec_5 N-Queens must solve 4-Queens');

// Number of Islands -> grid flood fill (3 islands, NOT chess queens)
const islands = VisAdvancedTracers.resolveTrace(byId('graph_7'));
assert.strictEqual(islands.visualKind, 'grid', 'graph_7 must render grid');
assert(islands.pattern.includes('Flood Fill'), 'graph_7 must run Grid Flood Fill, not N-Queens');
assert.strictEqual(islands.steps[islands.steps.length - 1].variables.islands, 3, '4x4 default grid must count 3 islands');

// Word Break -> 1D DP, not HashMap
const wb = VisAdvancedTracers.resolveTrace(byId('dp_14'));
assert.strictEqual(wb.visualKind, 'array', 'dp_14 Word Break must run DP');
assert(wb.pattern.includes('Word Break'), 'dp_14 must show Word Break pattern');
assert.strictEqual(wb.steps[wb.steps.length - 1].variables.dpI, true, 'Word Break leetcode must end true');

// Buy & Sell Stock -> Greedy profit = 5
const stock = VisAdvancedTracers.resolveTrace(byId('arr_9'));
assert(stock.pattern.includes('Min-So-Far'), 'arr_9 must trace Buy & Sell Stock');
assert.strictEqual(stock.steps[stock.steps.length - 1].variables.maxProfit, 5, 'Stock profit on [7,1,5,3,6,4] must be 5');

// Jump Game -> maxReach true & false cases
const jgOk = VisAdvancedTracers.resolveTrace(byId('gr_5'), '2, 3, 1, 1, 4');
assert.strictEqual(jgOk.steps[jgOk.steps.length - 1].variables.result, true, 'Jump Game [2,3,1,1,4] must be true');
const jgNo = VisAdvancedTracers.resolveTrace(byId('gr_5'), '3, 2, 1, 0, 4');
assert.strictEqual(jgNo.steps[jgNo.steps.length - 1].variables.reachable, false, 'Jump Game [3,2,1,0,4] must be false');

// Merge Sort preserves all elements at every comparison step without losing overwritten left elements
const ms = VisAdvancedTracers.resolveTrace(byId('ss_7'), '38, 27, 43, 3, 9, 82, 10');
assert.strictEqual(ms.steps[ms.steps.length - 1].variables.result, '[3, 9, 10, 27, 38, 43, 82]', 'Merge sort final sorted output mismatch');
ms.steps.forEach((s) => {
  if (s.operation === 'COMPARE' && s.comparingIndices.length === 2) {
    assert.strictEqual(s.arrayState[s.comparingIndices[0]], s.variables.leftVal, 'Merge Sort compare leftVal desync');
    assert.strictEqual(s.arrayState[s.comparingIndices[1]], s.variables.rightVal, 'Merge Sort compare rightVal desync');
  }
});

// Dijkstra settles all reachable nodes including node 5 and computes [0,3,2,5,10,7]
const dijk = VisAdvancedTracers.resolveTrace(byId('graph_9'), '0');
assert.strictEqual(dijk.steps[dijk.steps.length - 1].variables.finalDist, '[0, 3, 2, 5, 10, 7]', 'Dijkstra dist from 0 mismatch');
assert.strictEqual(dijk.steps[dijk.steps.length - 1].visitedNodes.length, 6, 'Dijkstra must settle all 6 vertices');

// Linked List Cycle Detection supports both cycle (true) and no-cycle (-1 -> false)
const cycYes = VisAdvancedTracers.resolveTrace(byId('ll_3'), '3, 2, 0, -4 | 1');
assert.strictEqual(cycYes.steps[cycYes.steps.length - 1].operation, 'FOUND', 'll_3 cycle must be detected');
const cycNo = VisAdvancedTracers.resolveTrace(byId('ll_3'), '1, 2, 3, 4 | -1');
assert.strictEqual(cycNo.steps[cycNo.steps.length - 1].variables.cycle, false, 'll_3 acyclic |-1 must return false');

// HashMap duplicate key [4, 4, 9] | 8 finds Pair [0, 1] instead of [1, 1]
const hmDup = VisAdvancedTracers.resolveTrace(byId('hash_1'), '4, 4, 9 | 8');
const hmLast = hmDup.steps[hmDup.steps.length - 1];
assert.strictEqual(hmLast.operation, 'FOUND');
assert.deepStrictEqual(hmLast.matchedIndices, [0, 1], `Expected pair [0, 1], got ${JSON.stringify(hmLast.matchedIndices)}`);

// MinHeap highlights activeNode on SVG tree
const heapTrace = VisAdvancedTracers.resolveTrace(byId('heap_2'), '10, 4, 15, 20, 1, 8');
assert(heapTrace.steps.every(s => s.activeNode !== null && s.activeNode !== undefined), 'Heap trace must set activeNode for SVG tree');
assert.strictEqual(heapTrace.steps[heapTrace.steps.length - 1].heapArray[0], 1, 'Min-heap root must be 1');

// Coin Change DP
const coin = VisAdvancedTracers.resolveTrace(byId('dp_6'), '1, 2, 5 | 6');
assert.strictEqual(coin.steps[coin.steps.length - 1].variables.result, 2, 'Coin Change 1,2,5 | 6 must be 2');

console.log('[✓] All algorithmic invariants, bounds, and problem routings verified');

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
