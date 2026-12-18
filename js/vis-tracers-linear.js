// ==========================================================================
// RoRo Placement - Linear Pattern Tracers
// Covers: Arrays & Strings, Searching/Sorting, Linked Lists, Stacks & Queues
// ==========================================================================

(function (root) {
  'use strict';

  const core = root.VisEngineCore || (typeof require !== 'undefined' ? require('./vis-engine.js') : null);
  const { TraceBuilder, parseIntArray, parseArrayAndTarget, randomIntArray } = core;

  // 1. Two Sum / Two Pointers (Sorted Two-Pointer & Unsorted HashMap)
  function traceTwoSum(problem, customRaw) {
    const defaultInput = '2, 7, 11, 15 | 9';
    const parsed = parseArrayAndTarget(customRaw || defaultInput, [2, 7, 11, 15], 9);
    if (parsed.error) return { error: parsed.error };
    const { arr, target } = parsed;

    // Pair with original indices and sort if unsorted so Two Pointers is mathematically valid
    const indexed = arr.map((v, i) => ({ v, i }));
    const isAlreadySorted = arr.every((v, idx) => idx === 0 || arr[idx - 1] <= v);
    const work = isAlreadySorted ? indexed : [...indexed].sort((a, b) => a.v - b.v);
    const displayArr = work.map(x => x.v);

    const tb = new TraceBuilder({
      pattern: 'Two Pointers',
      visualKind: 'array',
      timeComplexity: isAlreadySorted ? 'O(N)' : 'O(N log N)',
      spaceComplexity: 'O(1)',
      spaceNote: 'Only left, right, and sum variables are maintained.',
      defaultInput,
      inputPlaceholder: '2, 7, 11, 15 | 9',
      inputHint: 'Format: comma-separated numbers | target',
      pseudocode: [
        'left = 0, right = n - 1',
        'while left < right:',
        '  sum = nums[left] + nums[right]',
        '  if sum == target: return [left, right]',
        '  else if sum < target: left += 1',
        '  else: right -= 1',
        'return [] // no pair found'
      ]
    });

    let left = 0;
    let right = displayArr.length - 1;

    tb.addStep({
      activeLine: 1,
      operation: 'INIT',
      title: 'Initialize Two Pointers',
      what: `Initialize left = 0 (value ${displayArr[left]}) and right = ${right} (value ${displayArr[right]}), target = ${target}.`,
      changing: `left = 0, right = ${right}`,
      why: 'In a sorted array, placing pointers at both extremes lets us eliminate one element every comparison.',
      next: 'Enter the loop and compute nums[left] + nums[right].',
      arrayState: displayArr,
      pointerPositions: { L: left, R: right },
      activeIndices: [left, right],
      variables: { left, right, target, sum: '-' }
    });

    let found = false;
    while (left < right) {
      const sum = displayArr[left] + displayArr[right];
      tb.addStep({
        activeLine: 3,
        operation: 'COMPARE',
        countComparison: true,
        title: `Calculate ${displayArr[left]} + ${displayArr[right]} = ${sum}`,
        what: `Calculate nums[${left}] + nums[${right}] = ${displayArr[left]} + ${displayArr[right]} = ${sum}.`,
        changing: `sum = ${sum}`,
        why: `We compare the current pair sum (${sum}) against target (${target}) to decide which pointer to move.`,
        next: sum === target ? 'Sum matches target! Return the pair.' : (sum < target ? 'Since sum < target, move left pointer right.' : 'Since sum > target, move right pointer left.'),
        arrayState: displayArr,
        pointerPositions: { L: left, R: right },
        comparingIndices: [left, right],
        variables: { left, right, 'nums[L]': displayArr[left], 'nums[R]': displayArr[right], sum, target }
      });

      if (sum === target) {
        found = true;
        tb.addStep({
          activeLine: 4,
          operation: 'FOUND',
          title: `Target Found at [${left}, ${right}]`,
          what: `Target ${target} found at indices [${left}, ${right}] (${displayArr[left]} + ${displayArr[right]} = ${target}).`,
          changing: `result = [${left}, ${right}]`,
          why: 'The pair sums exactly to target, so no further search is needed.',
          next: 'Algorithm terminates successfully.',
          arrayState: displayArr,
          pointerPositions: { L: left, R: right },
          matchedIndices: [left, right],
          variables: { left, right, sum, target, result: `[${left}, ${right}]` }
        });
        break;
      } else if (sum < target) {
        const prevL = left;
        left++;
        tb.addStep({
          activeLine: 5,
          operation: 'MOVE_POINTER',
          title: 'Move Left Pointer Right',
          what: `Since ${sum} < ${target}, increment left from ${prevL} to ${left}.`,
          changing: `left: ${prevL} -> ${left}`,
          why: 'Moving left forward increases the sum because the array is sorted in ascending order.',
          next: left < right ? `Compute new sum with nums[${left}] and nums[${right}].` : 'Pointers met; exit loop.',
          arrayState: displayArr,
          pointerPositions: { L: left, R: right },
          activeIndices: [left, right],
          variables: { left, right, sum, target }
        });
      } else {
        const prevR = right;
        right--;
        tb.addStep({
          activeLine: 6,
          operation: 'MOVE_POINTER',
          title: 'Move Right Pointer Left',
          what: `Since ${sum} > ${target}, decrement right from ${prevR} to ${right}.`,
          changing: `right: ${prevR} -> ${right}`,
          why: 'Moving right backward decreases the sum because all elements to the right are >= nums[right].',
          next: left < right ? `Compute new sum with nums[${left}] and nums[${right}].` : 'Pointers met; exit loop.',
          arrayState: displayArr,
          pointerPositions: { L: left, R: right },
          activeIndices: [left, right],
          variables: { left, right, sum, target }
        });
      }
    }

    if (!found) {
      tb.addStep({
        activeLine: 7,
        operation: 'DONE',
        title: 'No Pair Found',
        what: `Pointers crossed (left=${left}, right=${right}) without finding target ${target}.`,
        changing: 'result = []',
        why: 'All candidate pairs have been pruned via the sorted monotonicity invariant.',
        next: 'Algorithm complete.',
        arrayState: displayArr,
        variables: { left, right, target, result: '[]' }
      });
    }

    return tb.build({
      examples: [
        { label: 'Classic [2,7,11,15] | 9', input: '2, 7, 11, 15 | 9', expected: '[0, 1]' },
        { label: 'Target 13', input: '1, 4, 6, 7, 10 | 13', expected: '[2, 3]' },
        { label: 'No Match', input: '2, 5, 8, 12 | 20', expected: '[]' }
      ],
      randomGenerator: () => {
        const r = randomIntArray(6, 1, 18).sort((a, b) => a - b);
        const i = 1, j = 4;
        return `${r.join(', ')} | ${r[i] + r[j]}`;
      }
    });
  }

  // 2. Two-Pointer In-Place Array Mutation (Reverse / Move Zeroes / Remove Duplicates / Palindrome)
  function traceTwoPointerArray(problem, customRaw) {
    const id = problem.id;
    const isReverse = id === 'arr_2' || problem.title.toLowerCase().includes('reverse');
    const isZeroes = id === 'arr_3' || problem.title.toLowerCase().includes('zero');
    const defaultArr = isZeroes ? [0, 1, 0, 3, 12] : (id === 'arr_4' ? [1, 1, 2, 2, 3, 4] : [1, 2, 3, 4, 5]);
    const arr = customRaw ? parseIntArray(customRaw, null) : [...defaultArr];
    if (!arr || arr.length === 0) return { error: 'Enter valid integers like 0, 1, 0, 3, 12' };
    if (arr.length > 14) return { error: 'Keep array length ≤ 14.' };

    const nums = [...arr];
    const tb = new TraceBuilder({
      pattern: 'Two Pointers (In-Place)',
      visualKind: 'array',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      spaceNote: 'Modifies the input array in-place without allocating a copy.',
      defaultInput: defaultArr.join(', '),
      inputPlaceholder: defaultArr.join(', '),
      inputHint: 'Comma-separated integers',
      pseudocode: isReverse ? [
        'left = 0, right = n - 1',
        'while left < right:',
        '  swap(nums[left], nums[right])',
        '  left++, right--',
        'return nums'
      ] : isZeroes ? [
        'slow = 0',
        'for fast = 0 to n - 1:',
        '  if nums[fast] != 0:',
        '    swap(nums[slow], nums[fast])',
        '    slow++',
        'return nums'
      ] : [
        'slow = 0',
        'for fast = 1 to n - 1:',
        '  if nums[fast] != nums[slow]:',
        '    slow++, nums[slow] = nums[fast]',
        'return slow + 1'
      ]
    });

    if (isReverse) {
      let l = 0, r = nums.length - 1;
      tb.addStep({
        activeLine: 1, operation: 'INIT', title: 'Initialize Opposite Pointers',
        what: `Start with left = 0 and right = ${r}.`,
        changing: `left = 0, right = ${r}`,
        why: 'Swapping symmetric ends reverses the array in O(1) space.',
        next: 'Swap nums[left] and nums[right] while left < right.',
        arrayState: nums, pointerPositions: { L: l, R: r }, activeIndices: [l, r],
        variables: { left: l, right: r }
      });
      while (l < r) {
        tb.addStep({
          activeLine: 3, operation: 'SWAP', countSwap: true,
          title: `Swap nums[${l}] (${nums[l]}) and nums[${r}] (${nums[r]})`,
          what: `Swap values ${nums[l]} and ${nums[r]} at positions ${l} and ${r}.`,
          changing: `nums[${l}] <-> nums[${r}]`,
          why: 'Places both elements in their final reversed positions.',
          next: 'Move left forward and right backward.',
          arrayState: (() => { const tmp = nums[l]; nums[l] = nums[r]; nums[r] = tmp; return nums; })(),
          pointerPositions: { L: l, R: r }, swappedIndices: [l, r],
          variables: { left: l, right: r }
        });
        l++; r--;
      }
      tb.addStep({
        activeLine: 5, operation: 'DONE', title: 'Array Reversed',
        what: `Reversed array: [${nums.join(', ')}].`,
        changing: 'Completed', why: 'Pointers met in the middle.', next: 'Done.',
        arrayState: nums, matchedIndices: nums.map((_, i) => i), variables: { result: `[${nums.join(', ')}]` }
      });
    } else if (isZeroes) {
      let slow = 0;
      tb.addStep({
        activeLine: 1, operation: 'INIT', title: 'Initialize Slow & Fast Pointers',
        what: 'Initialize slow = 0 to mark the next non-zero write slot.',
        changing: 'slow = 0', why: 'Maintains relative order of non-zeros.', next: 'Scan with fast pointer.',
        arrayState: nums, pointerPositions: { S: slow, F: 0 }, activeIndices: [0], variables: { slow, fast: 0 }
      });
      for (let fast = 0; fast < nums.length; fast++) {
        tb.addStep({
          activeLine: 3, operation: 'COMPARE', countComparison: true,
          title: `Check nums[${fast}] = ${nums[fast]}`,
          what: `Inspect nums[${fast}] (${nums[fast]}).`,
          changing: `fast = ${fast}`,
          why: 'Only non-zero values belong before the slow boundary.',
          next: nums[fast] !== 0 ? 'Swap with slow and advance slow.' : 'Zero stays behind; advance fast.',
          arrayState: nums, pointerPositions: { S: slow, F: fast }, comparingIndices: [fast],
          variables: { slow, fast, val: nums[fast] }
        });
        if (nums[fast] !== 0) {
          if (slow !== fast) {
            const tmp = nums[slow]; nums[slow] = nums[fast]; nums[fast] = tmp;
            tb.addStep({
              activeLine: 4, operation: 'SWAP', countSwap: true,
              title: `Swap nums[${slow}] and nums[${fast}]`,
              what: `Move non-zero ${nums[slow]} into slot ${slow}.`,
              changing: `nums[${slow}] <-> nums[${fast}], slow -> ${slow + 1}`,
              why: 'Preserves non-zero order while pushing zeros right.',
              next: 'Advance slow and fast.',
              arrayState: nums, pointerPositions: { S: slow, F: fast }, swappedIndices: [slow, fast],
              variables: { slow, fast }
            });
          }
          slow++;
        }
      }
      tb.addStep({
        activeLine: 6, operation: 'DONE', title: 'Zeros Partitioned to End',
        what: `Final array: [${nums.join(', ')}].`, changing: 'Done',
        why: 'All non-zeros placed in [0..slow-1].', next: 'Complete.',
        arrayState: nums, matchedIndices: nums.map((_, i) => i), variables: { slow }
      });
    } else {
      let slow = 0;
      tb.addStep({
        activeLine: 1, operation: 'INIT', title: 'Initialize Unique Boundary',
        what: 'Set slow = 0 (first element is always unique).', changing: 'slow = 0',
        why: 'slow tracks the last confirmed unique element.', next: 'Scan with fast from index 1.',
        arrayState: nums, pointerPositions: { S: 0, F: 1 }, activeIndices: [0], variables: { slow: 0, fast: 1 }
      });
      for (let fast = 1; fast < nums.length; fast++) {
        const diff = nums[fast] !== nums[slow];
        tb.addStep({
          activeLine: 3, operation: 'COMPARE', countComparison: true,
          title: `Compare nums[${fast}] (${nums[fast]}) vs nums[${slow}] (${nums[slow]})`,
          what: diff ? `New unique value ${nums[fast]} found.` : `Duplicate ${nums[fast]} skipped.`,
          changing: diff ? `slow -> ${slow + 1}, nums[${slow + 1}] = ${nums[fast]}` : `fast -> ${fast + 1}`,
          why: 'In sorted arrays, duplicates are adjacent.', next: 'Continue scanning.',
          arrayState: nums, pointerPositions: { S: slow, F: fast }, comparingIndices: [slow, fast],
          variables: { slow, fast, uniqueCount: slow + 1 }
        });
        if (diff) {
          slow++;
          nums[slow] = nums[fast];
        }
      }
      tb.addStep({
        activeLine: 5, operation: 'DONE', title: `${slow + 1} Unique Elements`,
        what: `Unique prefix is [${nums.slice(0, slow + 1).join(', ')}] (length ${slow + 1}).`,
        changing: `k = ${slow + 1}`, why: 'All duplicates compacted.', next: 'Complete.',
        arrayState: nums, matchedIndices: Array.from({ length: slow + 1 }, (_, i) => i),
        variables: { uniqueCount: slow + 1 }
      });
    }

    return tb.build({
      examples: [
        { label: 'Default Example', input: defaultArr.join(', '), expected: 'Transformed Array' },
        { label: 'Larger Sample', input: isZeroes ? '4, 0, 5, 0, 0, 8, 2' : '10, 20, 30, 40, 50, 60', expected: 'Transformed' }
      ],
      randomGenerator: () => randomIntArray(6, isZeroes ? 0 : 1, isZeroes ? 5 : 20).join(', ')
    });
  }

  // 3. Sliding Window (Strings & Arrays)
  function traceSlidingWindow(problem, customRaw) {
    const defaultStr = 'abcabcbb';
    const inputStr = (customRaw && typeof customRaw === 'string' && !customRaw.includes(','))
      ? customRaw.trim().slice(0, 14)
      : defaultStr;
    if (!inputStr) return { error: 'Enter a non-empty string (e.g. abcabcbb).' };

    const chars = inputStr.split('');
    const tb = new TraceBuilder({
      pattern: 'Sliding Window',
      visualKind: 'array',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(min(N, Σ))',
      spaceNote: 'HashMap stores at most the character alphabet size.',
      defaultInput: defaultStr,
      inputPlaceholder: 'abcabcbb',
      inputHint: 'String up to 14 characters',
      pseudocode: [
        'left = 0, best = 0, seen = {}',
        'for right = 0 to n - 1:',
        '  if s[right] in seen and seen[s[right]] >= left:',
        '    left = seen[s[right]] + 1',
        '  seen[s[right]] = right',
        '  best = max(best, right - left + 1)',
        'return best'
      ]
    });

    let left = 0, best = 0;
    const seen = {};
    tb.addStep({
      activeLine: 1, operation: 'INIT', title: 'Initialize Empty Window',
      what: `Start with left = 0, best = 0 on string "${inputStr}".`,
      changing: 'left = 0, best = 0',
      why: 'Sliding window expands right to explore and shrinks left on duplicates.',
      next: 'Expand right pointer character by character.',
      arrayState: chars, pointerPositions: { L: 0 }, windowRange: [0, -1],
      variables: { left: 0, right: '-', best: 0, seen: '{}' }
    });

    for (let right = 0; right < chars.length; right++) {
      const ch = chars[right];
      const dup = seen[ch] !== undefined && seen[ch] >= left;
      tb.addStep({
        activeLine: 3, operation: 'COMPARE', countComparison: true,
        title: `Expand Right to '${ch}' (index ${right})`,
        what: dup
          ? `Character '${ch}' already inside window at index ${seen[ch]}!`
          : `Character '${ch}' is unique inside current window [${left}..${right}].`,
        changing: dup ? `Conflict on '${ch}'` : `Window grows to [${left}..${right}]`,
        why: 'We must ensure every character in [left..right] appears once.',
        next: dup ? `Jump left to ${seen[ch] + 1}.` : 'Update best window length.',
        arrayState: chars, pointerPositions: { L: left, R: right },
        windowRange: [left, right], comparingIndices: dup ? [seen[ch], right] : [right],
        variables: { left, right, char: `'${ch}'`, best, windowSize: right - left + 1 }
      });

      if (dup) {
        left = seen[ch] + 1;
        tb.addStep({
          activeLine: 4, operation: 'MOVE_POINTER',
          title: `Shrink Window Left to ${left}`,
          what: `Move left to ${left} (right past previous '${ch}').`,
          changing: `left = ${left}`,
          why: 'Removes the duplicate occurrence in O(1) without scanning step-by-step.',
          next: `Record seen['${ch}'] = ${right} and update best.`,
          arrayState: chars, pointerPositions: { L: left, R: right }, windowRange: [left, right],
          activeIndices: [left, right],
          variables: { left, right, best, windowSize: right - left + 1 }
        });
      }

      seen[ch] = right;
      const winLen = right - left + 1;
      if (winLen > best) best = winLen;
      tb.addStep({
        activeLine: 6, operation: 'UPDATE',
        title: `Window [${left}..${right}] Length = ${winLen}`,
        what: `Store seen['${ch}'] = ${right}. Best length so far is ${best}.`,
        changing: `best = ${best}`,
        why: 'Tracks the longest valid substring observed.',
        next: right + 1 < chars.length ? 'Advance right pointer.' : 'All characters processed.',
        arrayState: chars, pointerPositions: { L: left, R: right }, windowRange: [left, right],
        matchedIndices: winLen === best ? Array.from({ length: winLen }, (_, k) => left + k) : [],
        variables: { left, right, best, windowSize: winLen }
      });
    }

    return tb.build({
      examples: [
        { label: 'abcabcbb', input: 'abcabcbb', expected: '3 ("abc")' },
        { label: 'bbbbb', input: 'bbbbb', expected: '1 ("b")' },
        { label: 'pwwkew', input: 'pwwkew', expected: '3 ("wke")' }
      ],
      randomGenerator: () => Array.from({ length: 8 }, () => 'abcdef'[Math.floor(Math.random() * 6)]).join('')
    });
  }

  // 4. Kadane's Algorithm (Max Subarray Sum)
  function traceKadane(problem, customRaw) {
    const defaultArr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
    const nums = customRaw ? parseIntArray(customRaw, null) : [...defaultArr];
    if (!nums || nums.length === 0) return { error: 'Enter valid integers like -2, 1, -3, 4, -1, 2, 1' };
    if (nums.length > 14) return { error: 'Keep array length ≤ 14.' };

    const tb = new TraceBuilder({
      pattern: "Kadane's Algorithm (DP)",
      visualKind: 'array',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      spaceNote: 'Uses only currSum and maxSum scalars.',
      defaultInput: defaultArr.join(', '),
      inputPlaceholder: '-2, 1, -3, 4, -1, 2, 1, -5, 4',
      inputHint: 'Comma-separated integers (including negatives)',
      pseudocode: [
        'currSum = nums[0], maxSum = nums[0]',
        'for i = 1 to n - 1:',
        '  currSum = max(nums[i], currSum + nums[i])',
        '  maxSum = max(maxSum, currSum)',
        'return maxSum'
      ]
    });

    let currSum = nums[0], maxSum = nums[0], start = 0, bestL = 0, bestR = 0;
    tb.addStep({
      activeLine: 1, operation: 'INIT', title: 'Initialize Kadane State',
      what: `Initialize currSum = ${currSum} and maxSum = ${maxSum} from index 0.`,
      changing: `currSum = ${currSum}, maxSum = ${maxSum}`,
      why: 'Every non-empty subarray starts with at least one element.',
      next: 'Decide at each index whether to extend or restart the subarray.',
      arrayState: nums, pointerPositions: { i: 0 }, windowRange: [0, 0],
      variables: { i: 0, currSum, maxSum }
    });

    for (let i = 1; i < nums.length; i++) {
      const extend = currSum + nums[i];
      const restart = nums[i] > extend;
      currSum = restart ? nums[i] : extend;
      if (restart) start = i;
      if (currSum > maxSum) {
        maxSum = currSum;
        bestL = start;
        bestR = i;
      }
      tb.addStep({
        activeLine: 3, operation: restart ? 'RESET_SUBARRAY' : 'EXTEND', countComparison: true,
        title: restart ? `Restart Subarray at index ${i} (${nums[i]})` : `Extend Subarray to index ${i}`,
        what: restart
          ? `Previous sum (${extend - nums[i]}) dragged total down (${extend} < ${nums[i]}), so restart at ${nums[i]}.`
          : `Extending gives ${extend} >= ${nums[i]}, so keep accumulating.`,
        changing: `currSum = ${currSum}, maxSum = ${maxSum}`,
        why: 'Negative prefix sums can never improve future subarrays.',
        next: i + 1 < nums.length ? `Evaluate index ${i + 1}.` : `Return maxSum = ${maxSum}.`,
        arrayState: nums, pointerPositions: { i }, windowRange: [start, i],
        activeIndices: [i], matchedIndices: Array.from({ length: bestR - bestL + 1 }, (_, k) => bestL + k),
        variables: { i, 'nums[i]': nums[i], currSum, maxSum, bestWindow: `[${bestL}..${bestR}]` }
      });
    }

    return tb.build({
      examples: [
        { label: 'Classic [-2,1,-3,4,-1,2,1,-5,4]', input: '-2, 1, -3, 4, -1, 2, 1, -5, 4', expected: '6' },
        { label: 'All Negatives', input: '-5, -2, -8, -1', expected: '-1' }
      ],
      randomGenerator: () => randomIntArray(7, -8, 10).join(', ')
    });
  }

  // 5. Prefix Sum & HashMap (Subarray Sum Equals K)
  function tracePrefixSum(problem, customRaw) {
    const parsed = parseArrayAndTarget(customRaw || '1, 2, 3, -1, 4 | 5', [1, 2, 3, -1, 4], 5);
    if (parsed.error) return { error: parsed.error };
    const { arr, target } = parsed;

    const tb = new TraceBuilder({
      pattern: 'Prefix Sum + HashMap',
      visualKind: 'array',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      spaceNote: 'HashMap stores prefix sum frequencies.',
      defaultInput: '1, 2, 3, -1, 4 | 5',
      inputPlaceholder: '1, 2, 3, -1, 4 | 5',
      inputHint: 'Array | Target Sum K',
      pseudocode: [
        'prefix = 0, count = 0, map = {0: 1}',
        'for i, x in enumerate(nums):',
        '  prefix += x',
        '  if (prefix - k) in map: count += map[prefix - k]',
        '  map[prefix] = map.get(prefix, 0) + 1',
        'return count'
      ]
    });

    let prefix = 0, count = 0;
    const freq = { 0: 1 };
    tb.addStep({
      activeLine: 1, operation: 'INIT', title: 'Initialize Prefix Map {0: 1}',
      what: `Start with prefix = 0, count = 0, and map = {0: 1} for target K = ${target}.`,
      changing: 'map = {0: 1}',
      why: 'Seeding 0:1 allows subarrays starting at index 0 to be counted.',
      next: 'Accumulate prefix sums across the array.',
      arrayState: arr, variables: { prefix: 0, target, count: 0, map: '{0:1}' }
    });

    for (let i = 0; i < arr.length; i++) {
      prefix += arr[i];
      const need = prefix - target;
      const hit = freq[need] || 0;
      count += hit;
      freq[prefix] = (freq[prefix] || 0) + 1;
      tb.addStep({
        activeLine: hit > 0 ? 4 : 3,
        operation: hit > 0 ? 'FOUND' : 'DP_UPDATE',
        countComparison: true,
        title: `Index ${i}: prefix = ${prefix}${hit > 0 ? ` (Found ${hit} subarray!)` : ''}`,
        what: `prefix becomes ${prefix}. Check if prefix - ${target} = ${need} exists in map (${hit} times).`,
        changing: `prefix = ${prefix}, count = ${count}`,
        why: 'If prefix[j] - prefix[i] == K, the subarray (i..j] sums to K.',
        next: i + 1 < arr.length ? `Process index ${i + 1}.` : `Total subarrays = ${count}.`,
        arrayState: arr, pointerPositions: { i },
        activeIndices: [i], matchedIndices: hit > 0 ? [i] : [],
        variables: { i, prefix, need, hit, count }
      });
    }

    return tb.build({
      examples: [
        { label: '[1,2,3,-1,4] | 5', input: '1, 2, 3, -1, 4 | 5', expected: '2' },
        { label: '[1,1,1] | 2', input: '1, 1, 1 | 2', expected: '2' }
      ],
      randomGenerator: () => `${randomIntArray(6, -2, 6).join(', ')} | 5`
    });
  }

  // 6. Binary Search (Standard, Rotated, Bounds, Peak)
  function traceBinarySearch(problem, customRaw) {
    const isRotated = problem.id === 'ss_3';
    const defaultInput = isRotated ? '4, 5, 6, 7, 0, 1, 2 | 0' : '2, 5, 8, 12, 16, 23, 38 | 16';
    const parsed = parseArrayAndTarget(
      customRaw || defaultInput,
      isRotated ? [4, 5, 6, 7, 0, 1, 2] : [2, 5, 8, 12, 16, 23, 38],
      isRotated ? 0 : 16
    );
    if (parsed.error) return { error: parsed.error };
    const { arr, target } = parsed;
    const nums = isRotated ? arr : [...arr].sort((a, b) => a - b);

    const tb = new TraceBuilder({
      pattern: isRotated ? 'Modified Binary Search' : 'Binary Search',
      visualKind: 'array',
      timeComplexity: 'O(log N)',
      spaceComplexity: 'O(1)',
      spaceNote: 'Constant search bounds low, mid, high.',
      defaultInput,
      inputPlaceholder: defaultInput,
      inputHint: 'Sorted array | target',
      pseudocode: [
        'low = 0, high = n - 1',
        'while low <= high:',
        '  mid = low + (high - low) // 2',
        '  if nums[mid] == target: return mid',
        '  if nums[mid] < target: low = mid + 1',
        '  else: high = mid - 1',
        'return -1'
      ]
    });

    let low = 0, high = nums.length - 1, foundIdx = -1;
    tb.addStep({
      activeLine: 1, operation: 'INIT', title: 'Initialize Search Space',
      what: `Set search bounds low = 0, high = ${high} for target = ${target}.`,
      changing: `low = 0, high = ${high}`,
      why: 'Binary search halves the candidate range at every iteration.',
      next: 'Calculate mid and inspect nums[mid].',
      arrayState: nums, pointerPositions: { L: low, H: high }, windowRange: [low, high],
      variables: { low, high, mid: '-', target }
    });

    while (low <= high) {
      const mid = low + Math.floor((high - low) / 2);
      tb.addStep({
        activeLine: 3, operation: 'COMPARE', countComparison: true,
        title: `Inspect mid = ${mid} (value ${nums[mid]})`,
        what: `Midpoint is index ${mid} with value ${nums[mid]}. Compare against target ${target}.`,
        changing: `mid = ${mid}`,
        why: 'Checking the midpoint eliminates half of the remaining elements.',
        next: nums[mid] === target ? 'Exact match found!' : 'Discard half of the range.',
        arrayState: nums, pointerPositions: { L: low, M: mid, H: high },
        windowRange: [low, high], comparingIndices: [mid],
        variables: { low, mid, high, 'nums[mid]': nums[mid], target }
      });

      if (nums[mid] === target) {
        foundIdx = mid;
        tb.addStep({
          activeLine: 4, operation: 'FOUND', title: `Found Target at Index ${mid}`,
          what: `nums[${mid}] == ${target}. Return index ${mid}.`,
          changing: `result = ${mid}`, why: 'Target located in logarithmic steps.', next: 'Done.',
          arrayState: nums, pointerPositions: { M: mid }, matchedIndices: [mid],
          variables: { low, mid, high, result: mid }
        });
        break;
      }

      const goRight = isRotated
        ? (nums[low] <= nums[mid] ? !(target >= nums[low] && target < nums[mid]) : (target > nums[mid] && target <= nums[high]))
        : nums[mid] < target;

      if (goRight) {
        low = mid + 1;
        tb.addStep({
          activeLine: 5, operation: 'MOVE_POINTER', title: `Search Right Half [${low}..${high}]`,
          what: `Move low to ${low}.`, changing: `low = ${low}`,
          why: 'Target can only reside in the right half.', next: 'Recompute mid.',
          arrayState: nums, pointerPositions: { L: low, H: high }, windowRange: [low, high],
          variables: { low, high, target }
        });
      } else {
        high = mid - 1;
        tb.addStep({
          activeLine: 6, operation: 'MOVE_POINTER', title: `Search Left Half [${low}..${high}]`,
          what: `Move high to ${high}.`, changing: `high = ${high}`,
          why: 'Target can only reside in the left half.', next: 'Recompute mid.',
          arrayState: nums, pointerPositions: { L: low, H: high }, windowRange: [low, high],
          variables: { low, high, target }
        });
      }
    }

    if (foundIdx === -1) {
      tb.addStep({
        activeLine: 7, operation: 'DONE', title: 'Target Not Present (-1)',
        what: `Search space exhausted (low=${low} > high=${high}).`, changing: 'result = -1',
        why: 'No remaining indices can hold target.', next: 'Complete.',
        arrayState: nums, variables: { low, high, target, result: -1 }
      });
    }

    return tb.build({
      examples: [
        { label: 'Found [2,5,8,12,16,23,38] | 16', input: '2, 5, 8, 12, 16, 23, 38 | 16', expected: '4' },
        { label: 'Not Found', input: '2, 5, 8, 12, 16, 23, 38 | 10', expected: '-1' }
      ],
      randomGenerator: () => {
        const s = randomIntArray(7, 1, 40).sort((a, b) => a - b);
        return `${s.join(', ')} | ${s[Math.floor(Math.random() * s.length)]}`;
      }
    });
  }

  // 7. Sorting Algorithms (Quick Sort, Merge Sort, Dutch National Flag)
  function traceSorting(problem, customRaw) {
    const isDNF = problem.id === 'ss_11';
    const isMerge = problem.id === 'ss_7' || problem.id === 'ss_13';
    const defaultArr = isDNF ? [2, 0, 2, 1, 1, 0] : [38, 27, 43, 3, 9, 82, 10];
    const nums = customRaw ? parseIntArray(customRaw, null) : [...defaultArr];
    if (!nums || nums.length === 0) return { error: 'Enter valid integers to sort.' };
    if (nums.length > 12) return { error: 'Keep array length ≤ 12 for sorting clarity.' };

    const arr = [...nums];
    if (isDNF) {
      const tb = new TraceBuilder({
        pattern: 'Dutch National Flag (3-Way Partition)',
        visualKind: 'array',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        spaceNote: 'Single pass with low, mid, high pointers.',
        defaultInput: defaultArr.join(', '),
        inputPlaceholder: '2, 0, 2, 1, 1, 0',
        inputHint: 'Array of 0s, 1s, and 2s',
        pseudocode: [
          'low = 0, mid = 0, high = n - 1',
          'while mid <= high:',
          '  if nums[mid] == 0: swap(low++, mid++)',
          '  else if nums[mid] == 1: mid++',
          '  else: swap(mid, high--)',
          'return nums'
        ]
      });
      let low = 0, mid = 0, high = arr.length - 1;
      tb.addStep({
        activeLine: 1, operation: 'INIT', title: 'Initialize Three Pointers',
        what: 'low=0 (0s boundary), mid=0 (scanner), high=n-1 (2s boundary).',
        changing: `low=0, mid=0, high=${high}`,
        why: 'Partitions [0..low-1]=0, [low..mid-1]=1, [high+1..n-1]=2.',
        next: 'Inspect nums[mid].',
        arrayState: arr, pointerPositions: { L: low, M: mid, H: high }, variables: { low, mid, high }
      });
      while (mid <= high) {
        if (arr[mid] === 0) {
          const tmp = arr[low]; arr[low] = arr[mid]; arr[mid] = tmp;
          tb.addStep({
            activeLine: 3, operation: 'SWAP', countComparison: true, countSwap: low !== mid,
            title: `nums[mid] == 0 -> Swap with low (${low})`,
            what: `Place 0 into [0..low] region and advance low & mid.`,
            changing: `low: ${low}->${low + 1}, mid: ${mid}->${mid + 1}`,
            why: 'All zeros belong to the left of low.',
            next: 'Inspect next mid.',
            arrayState: arr, pointerPositions: { L: low, M: mid, H: high }, swappedIndices: [low, mid],
            variables: { low, mid, high }
          });
          low++; mid++;
        } else if (arr[mid] === 1) {
          tb.addStep({
            activeLine: 4, operation: 'MOVE_POINTER', countComparison: true,
            title: `nums[mid] == 1 -> Keep & Advance mid`,
            what: `1 is already in the middle partition.`,
            changing: `mid: ${mid}->${mid + 1}`,
            why: '1s naturally stay between low and high.',
            next: 'Inspect next mid.',
            arrayState: arr, pointerPositions: { L: low, M: mid, H: high }, activeIndices: [mid],
            variables: { low, mid, high }
          });
          mid++;
        } else {
          const tmp = arr[mid]; arr[mid] = arr[high]; arr[high] = tmp;
          tb.addStep({
            activeLine: 5, operation: 'SWAP', countComparison: true, countSwap: mid !== high,
            title: `nums[mid] == 2 -> Swap with high (${high})`,
            what: `Send 2 to right boundary and shrink high (do not advance mid yet!).`,
            changing: `high: ${high}->${high - 1}`,
            why: 'The element swapped from high has not been inspected yet.',
            next: 'Re-inspect new nums[mid].',
            arrayState: arr, pointerPositions: { L: low, M: mid, H: high }, swappedIndices: [mid, high],
            variables: { low, mid, high }
          });
          high--;
        }
      }
      tb.addStep({
        activeLine: 6, operation: 'DONE', title: 'Sorted 0s, 1s, and 2s',
        what: `Final sorted array: [${arr.join(', ')}].`, changing: 'Done',
        why: 'mid crossed high; all three partitions are complete.', next: 'Complete.',
        arrayState: arr, matchedIndices: arr.map((_, i) => i), variables: { result: `[${arr.join(', ')}]` }
      });
      return tb.build({
        examples: [
          { label: '[2,0,2,1,1,0]', input: '2, 0, 2, 1, 1, 0', expected: '[0,0,1,1,2,2]' },
          { label: '[2,0,1]', input: '2, 0, 1', expected: '[0,1,2]' }
        ],
        randomGenerator: () => Array.from({ length: 7 }, () => Math.floor(Math.random() * 3)).join(', ')
      });
    }

    const tb = new TraceBuilder({
      pattern: isMerge ? 'Merge Sort (Divide & Conquer)' : 'Quick Sort (In-Place Partition)',
      visualKind: 'array',
      timeComplexity: 'O(N log N)',
      spaceComplexity: isMerge ? 'O(N)' : 'O(log N)',
      spaceNote: isMerge ? 'Temporary merge buffer of size N.' : 'Recursion stack depth O(log N).',
      defaultInput: defaultArr.join(', '),
      inputPlaceholder: '38, 27, 43, 3, 9, 82, 10',
      inputHint: 'Comma-separated integers (up to 12)',
      pseudocode: isMerge ? [
        'mergeSort(arr, l, r):',
        '  if l >= r: return',
        '  mid = (l + r) // 2',
        '  mergeSort(arr, l, mid); mergeSort(arr, mid+1, r)',
        '  merge(arr, l, mid, r)'
      ] : [
        'quickSort(arr, low, high):',
        '  if low >= high: return',
        '  p = partition(arr, low, high)',
        '  quickSort(arr, low, p - 1)',
        '  quickSort(arr, p + 1, high)'
      ]
    });

    tb.addStep({
      activeLine: 1, operation: 'INIT', title: 'Initial Unsorted Array',
      what: `Begin ${isMerge ? 'Merge Sort' : 'Quick Sort'} on [${arr.join(', ')}].`,
      changing: 'depth = 0', why: 'Divide & conquer splits the problem into smaller subproblems.',
      next: isMerge ? 'Split array recursively at midpoints.' : 'Choose pivot and partition.',
      arrayState: arr, variables: { n: arr.length }
    });

    if (isMerge) {
      function mergeSort(l, r, depth) {
        if (l >= r) return;
        const mid = Math.floor((l + r) / 2);
        tb.addStep({
          activeLine: 3, operation: 'DIVIDE', recursionDepth: depth,
          title: `Divide [${l}..${r}] at mid=${mid}`,
          what: `Split subarray [${l}..${r}] into [${l}..${mid}] and [${mid + 1}..${r}].`,
          changing: `range = [${l}..${r}]`, why: 'Halving reaches single-element sorted base cases.',
          next: `Sort left half [${l}..${mid}].`,
          arrayState: arr, windowRange: [l, r], pointerPositions: { L: l, M: mid, R: r },
          variables: { l, mid, r, depth }
        });
        mergeSort(l, mid, depth + 1);
        mergeSort(mid + 1, r, depth + 1);
        const left = arr.slice(l, mid + 1);
        const right = arr.slice(mid + 1, r + 1);
        let i = 0, j = 0, k = l;
        while (i < left.length && j < right.length) {
          tb.addStep({
            activeLine: 5, operation: 'COMPARE', countComparison: true, recursionDepth: depth,
            title: `Merge Compare ${left[i]} vs ${right[j]}`,
            what: `Compare front of left (${left[i]}) and right (${right[j]}).`,
            changing: `write index ${k}`, why: 'Pick smaller element to maintain sorted merge order.',
            next: 'Write smaller value into arr[k].',
            arrayState: arr, windowRange: [l, r], comparingIndices: [l + i, mid + 1 + j],
            variables: { leftVal: left[i], rightVal: right[j], k, depth }
          });
          if (left[i] <= right[j]) arr[k++] = left[i++];
          else arr[k++] = right[j++];
        }
        while (i < left.length) arr[k++] = left[i++];
        while (j < right.length) arr[k++] = right[j++];
        tb.addStep({
          activeLine: 5, operation: 'MERGE', recursionDepth: depth,
          title: `Merged [${l}..${r}]`,
          what: `Subarray [${l}..${r}] is now sorted: [${arr.slice(l, r + 1).join(', ')}].`,
          changing: `arr[${l}..${r}]`, why: 'Combines two sorted halves into one.',
          next: 'Return up recursion stack.',
          arrayState: arr, windowRange: [l, r],
          matchedIndices: Array.from({ length: r - l + 1 }, (_, x) => l + x),
          variables: { merged: `[${arr.slice(l, r + 1).join(', ')}]`, depth }
        });
      }
      mergeSort(0, arr.length - 1, 1);
    } else {
      function quickSort(low, high, depth) {
        if (low >= high) return;
        const pivot = arr[high];
        let i = low - 1;
        tb.addStep({
          activeLine: 3, operation: 'INIT', recursionDepth: depth,
          title: `Partition [${low}..${high}] Pivot = ${pivot}`,
          what: `Choose arr[${high}] = ${pivot} as pivot.`,
          changing: `pivot = ${pivot}, i = ${i}`, why: 'Elements <= pivot move left of pivot.',
          next: 'Scan j from low to high - 1.',
          arrayState: arr, windowRange: [low, high], pointerPositions: { P: high }, activeIndices: [high],
          variables: { low, high, pivot, depth }
        });
        for (let j = low; j < high; j++) {
          const le = arr[j] <= pivot;
          tb.addStep({
            activeLine: 3, operation: 'COMPARE', countComparison: true, recursionDepth: depth,
            title: `Compare arr[${j}] (${arr[j]}) <= pivot (${pivot})`,
            what: le ? `${arr[j]} <= ${pivot}: swap into left partition.` : `${arr[j]} > ${pivot}: leave in right partition.`,
            changing: le ? `i -> ${i + 1}` : `j -> ${j + 1}`,
            why: 'Maintains partition invariant around pivot.',
            next: 'Continue scanning partition.',
            arrayState: arr, windowRange: [low, high], comparingIndices: [j, high],
            pointerPositions: { j, P: high }, variables: { j, 'arr[j]': arr[j], pivot, i, depth }
          });
          if (le) {
            i++;
            if (i !== j) {
              const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
              tb.addStep({
                activeLine: 3, operation: 'SWAP', countSwap: true, recursionDepth: depth,
                title: `Swap arr[${i}] and arr[${j}]`,
                what: `Move ${arr[i]} left of pivot boundary.`, changing: `arr[${i}] <-> arr[${j}]`,
                why: 'Grows the <= pivot region.', next: 'Advance j.',
                arrayState: arr, windowRange: [low, high], swappedIndices: [i, j],
                variables: { i, j, pivot, depth }
              });
            }
          }
        }
        const pIdx = i + 1;
        const tmp = arr[pIdx]; arr[pIdx] = arr[high]; arr[high] = tmp;
        tb.addStep({
          activeLine: 3, operation: 'SWAP', countSwap: pIdx !== high, recursionDepth: depth,
          title: `Place Pivot ${pivot} at Index ${pIdx}`,
          what: `Pivot ${pivot} is now in its final sorted index ${pIdx}.`,
          changing: `pivotIndex = ${pIdx}`, why: 'All left elements <= pivot < all right elements.',
          next: 'Recurse on left and right subarrays.',
          arrayState: arr, matchedIndices: [pIdx], variables: { pivotIndex: pIdx, depth }
        });
        quickSort(low, pIdx - 1, depth + 1);
        quickSort(pIdx + 1, high, depth + 1);
      }
      quickSort(0, arr.length - 1, 1);
    }

    tb.addStep({
      activeLine: 5, operation: 'DONE', recursionDepth: 0, title: 'Sorting Complete',
      what: `Sorted result: [${arr.join(', ')}].`, changing: 'Sorted',
      why: 'Every subarray is sorted.', next: 'Complete.',
      arrayState: arr, matchedIndices: arr.map((_, i) => i), variables: { result: `[${arr.join(', ')}]` }
    });

    return tb.build({
      examples: [
        { label: '[38,27,43,3,9,82,10]', input: '38, 27, 43, 3, 9, 82, 10', expected: '[3,9,10,27,38,43,82]' },
        { label: 'Reverse Sorted', input: '9, 7, 5, 3, 1', expected: '[1,3,5,7,9]' }
      ],
      randomGenerator: () => randomIntArray(7, 1, 50).join(', ')
    });
  }

  // 8. Linked Lists (Reverse, Fast & Slow, Cycle Detection, Remove Nth)
  function traceLinkedList(problem, customRaw) {
    const id = problem.id;
    const isCycle = id === 'll_3' || id === 'll_4';
    const isFastSlow = id === 'll_2' || id === 'll_7' || isCycle || id === 'arr_6';
    const defaultArr = isCycle ? [3, 2, 0, -4] : [1, 2, 3, 4, 5];
    const parsed = parseArrayAndTarget(customRaw || defaultArr.join(', '), defaultArr, isCycle ? 1 : 2);
    if (parsed.error) return { error: parsed.error };
    const nodes = parsed.arr;
    if (nodes.length < 2) return { error: 'Enter at least 2 linked list node values.' };

    if (isFastSlow) {
      const cyclePos = isCycle ? Math.min(Math.max(0, parsed.target), nodes.length - 1) : -1;
      const tb = new TraceBuilder({
        pattern: isCycle ? "Floyd's Cycle Detection" : 'Fast & Slow Pointers',
        visualKind: 'linked-list',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        spaceNote: 'Only two pointer references (slow, fast).',
        defaultInput: isCycle ? `${nodes.join(', ')} | ${cyclePos}` : nodes.join(', '),
        inputPlaceholder: isCycle ? '3, 2, 0, -4 | 1' : '1, 2, 3, 4, 5',
        inputHint: isCycle ? 'Nodes | cycle target index' : 'Comma-separated node values',
        pseudocode: isCycle ? [
          'slow = head, fast = head',
          'while fast != null and fast.next != null:',
          '  slow = slow.next',
          '  fast = fast.next.next',
          '  if slow == fast: return true',
          'return false'
        ] : [
          'slow = head, fast = head',
          'while fast != null and fast.next != null:',
          '  slow = slow.next',
          '  fast = fast.next.next',
          'return slow // middle node'
        ]
      });

      let slow = 0, fast = 0;
      const nextOf = idx => (idx + 1 < nodes.length ? idx + 1 : cyclePos);
      tb.addStep({
        activeLine: 1, operation: 'INIT', title: 'Initialize Slow & Fast at Head',
        what: `Both slow and fast start at head node (index 0, value ${nodes[0]}).`,
        changing: 'slow = 0, fast = 0',
        why: 'Fast moves 2x speed of slow.',
        next: 'Advance slow by 1 and fast by 2.',
        nodes, cycleTo: cyclePos, pointerPositions: { S: 0, F: 0 }, activeIndices: [0],
        variables: { slow: `${nodes[0]}(#0)`, fast: `${nodes[0]}(#0)`, cyclePos }
      });

      let stepsGuard = 0;
      let cycleDetected = false;
      while (fast !== -1 && nextOf(fast) !== -1 && stepsGuard++ < nodes.length * 3) {
        slow = nextOf(slow);
        fast = nextOf(nextOf(fast));
        const collided = isCycle && slow === fast;
        tb.addStep({
          activeLine: collided ? 5 : 4,
          operation: collided ? 'FOUND' : 'MOVE_POINTER',
          countComparison: isCycle,
          title: collided ? `Cycle Detected at Node ${nodes[slow]} (#${slow})!` : `Move Slow -> #${slow}, Fast -> #${fast}`,
          what: collided
            ? `Fast caught up to Slow at node ${nodes[slow]}! A cycle exists.`
            : `Slow advances 1 step to ${nodes[slow]}; Fast advances 2 steps to ${fast === -1 ? 'null' : nodes[fast]}.`,
          changing: `slow=#${slow}, fast=${fast === -1 ? 'null' : '#' + fast}`,
          why: isCycle ? 'Inside a cycle, fast closes the gap by 1 node per step.' : 'When fast reaches the end, slow is at the exact middle.',
          next: collided ? 'Cycle proven!' : 'Check loop condition.',
          nodes, cycleTo: cyclePos,
          pointerPositions: fast === -1 ? { S: slow } : { S: slow, F: fast },
          matchedIndices: collided ? [slow] : [],
          activeIndices: fast === -1 ? [slow] : [slow, fast],
          variables: { slow: `${nodes[slow]}(#${slow})`, fast: fast === -1 ? 'null' : `${nodes[fast]}(#${fast})` }
        });
        if (collided) { cycleDetected = true; break; }
        if (!isCycle && (fast === -1 || nextOf(fast) === -1)) break;
      }

      if (!isCycle) {
        tb.addStep({
          activeLine: 5, operation: 'FOUND', title: `Middle Node is ${nodes[slow]} (#${slow})`,
          what: `Fast reached end; slow sits at middle node ${nodes[slow]}.`,
          changing: `middle = ${nodes[slow]}`, why: 'Half-speed pointer gives midpoint in one pass.',
          next: 'Done.', nodes, cycleTo: -1, pointerPositions: { S: slow }, matchedIndices: [slow],
          variables: { middle: nodes[slow] }
        });
      } else if (!cycleDetected) {
        tb.addStep({
          activeLine: 6, operation: 'DONE', title: 'No Cycle Found',
          what: 'Fast reached null.', changing: 'result = false', why: 'Acyclic list terminates.', next: 'Done.',
          nodes, cycleTo: -1, variables: { cycle: false }
        });
      }

      return tb.build({
        examples: [
          { label: 'Default', input: isCycle ? '3, 2, 0, -4 | 1' : '1, 2, 3, 4, 5', expected: isCycle ? 'Cycle at index 1' : 'Middle: 3' },
          { label: '6 Nodes', input: isCycle ? '10, 20, 30, 40, 50 | 2' : '10, 20, 30, 40, 50, 60', expected: isCycle ? 'Cycle at 2' : 'Middle: 40' }
        ],
        randomGenerator: () => {
          const r = randomIntArray(5, 1, 30);
          return isCycle ? `${r.join(', ')} | ${Math.floor(Math.random() * 3)}` : r.join(', ');
        }
      });
    }

    // Reverse Linked List (default for other LL problems)
    const tb = new TraceBuilder({
      pattern: 'In-Place Pointer Redirection',
      visualKind: 'linked-list',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      spaceNote: 'Uses only prev, curr, and nextTemp pointers.',
      defaultInput: nodes.join(', '),
      inputPlaceholder: '1, 2, 3, 4, 5',
      inputHint: 'Comma-separated node values',
      pseudocode: [
        'prev = null, curr = head',
        'while curr != null:',
        '  nextTemp = curr.next',
        '  curr.next = prev',
        '  prev = curr; curr = nextTemp',
        'return prev'
      ]
    });

    const curNodes = [...nodes];
    tb.addStep({
      activeLine: 1, operation: 'INIT', title: 'Initialize prev = null, curr = head',
      what: `Start at head node ${curNodes[0]} with prev = null.`,
      changing: 'prev = null, curr = #0', why: 'We reverse links one node at a time.',
      next: 'Save curr.next before redirecting pointer.',
      nodes: curNodes, pointerPositions: { curr: 0 }, activeIndices: [0],
      variables: { prev: 'null', curr: curNodes[0] }
    });

    for (let i = 0; i < curNodes.length; i++) {
      tb.addStep({
        activeLine: 4, operation: 'SWAP', countSwap: true,
        title: `Redirect Node ${curNodes[i]}.next -> ${i === 0 ? 'null' : curNodes[i - 1]}`,
        what: `Save next (${i + 1 < curNodes.length ? curNodes[i + 1] : 'null'}), reverse link of ${curNodes[i]} to point backward.`,
        changing: `curr=${curNodes[i]}, prev=${i === 0 ? 'null' : curNodes[i - 1]}`,
        why: 'Reversing each link transforms head->tail into tail->head.',
        next: i + 1 < curNodes.length ? `Advance prev to ${curNodes[i]} and curr to ${curNodes[i + 1]}.` : 'curr becomes null; prev is new head.',
        nodes: curNodes, pointerPositions: { prev: i, curr: i + 1 < curNodes.length ? i + 1 : i },
        matchedIndices: Array.from({ length: i + 1 }, (_, k) => k),
        variables: { prev: curNodes[i], curr: i + 1 < curNodes.length ? curNodes[i + 1] : 'null' }
      });
    }

    const reversed = [...curNodes].reverse();
    tb.addStep({
      activeLine: 6, operation: 'DONE', title: 'Linked List Reversed',
      what: `New head is ${reversed[0]}: ${reversed.join(' -> ')} -> null.`,
      changing: `newHead = ${reversed[0]}`, why: 'All next pointers redirected.', next: 'Complete.',
      nodes: reversed, matchedIndices: reversed.map((_, i) => i), variables: { newHead: reversed[0] }
    });

    return tb.build({
      examples: [
        { label: '1 -> 2 -> 3 -> 4 -> 5', input: '1, 2, 3, 4, 5', expected: '[5, 4, 3, 2, 1]' },
        { label: '10 -> 20 -> 30', input: '10, 20, 30', expected: '[30, 20, 10]' }
      ],
      randomGenerator: () => randomIntArray(5, 1, 50).join(', ')
    });
  }

  // 9. Stacks & Queues (Valid Parens, Monotonic Stack Next Greater / Histogram, Queue)
  function traceStackQueue(problem, customRaw) {
    const id = problem.id;
    const isQueue = id === 'sq_2' || id === 'sq_4' || id === 'sq_13';
    const isHistogram = id === 'sq_11';
    const isMonotonic = id === 'sq_6' || id === 'sq_7';

    if (isHistogram) {
      const defaultBars = [2, 1, 5, 6, 2, 3];
      const heights = customRaw ? parseIntArray(customRaw, null) : [...defaultBars];
      if (!heights || heights.length === 0) return { error: 'Enter positive bar heights like 2, 1, 5, 6, 2, 3' };
      const tb = new TraceBuilder({
        pattern: 'Monotonic Increasing Stack',
        visualKind: 'histogram',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        spaceNote: 'Each bar index is pushed and popped at most once.',
        defaultInput: defaultBars.join(', '),
        inputPlaceholder: '2, 1, 5, 6, 2, 3',
        inputHint: 'Bar heights',
        pseudocode: [
          'stack = [], maxArea = 0',
          'for i = 0 to n (with sentinel 0 at end):',
          '  while stack not empty and h[i] < h[stack.top]:',
          '    height = h[stack.pop()]',
          '    width = stack.empty ? i : i - stack.top - 1',
          '    maxArea = max(maxArea, height * width)',
          '  stack.push(i)'
        ]
      });
      const stack = [];
      let maxArea = 0;
      const padded = [...heights, 0];
      for (let i = 0; i < padded.length; i++) {
        while (stack.length && padded[i] < padded[stack[stack.length - 1]]) {
          const idx = stack.pop();
          const h = padded[idx];
          const w = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
          const area = h * w;
          if (area > maxArea) maxArea = area;
          tb.addStep({
            activeLine: 4, operation: 'POP', countComparison: true,
            title: `Pop bar #${idx} (h=${h}) -> Area = ${h} x ${w} = ${area}`,
            what: `Height ${padded[i]} < stack top ${h}. Pop bar ${idx}, width=${w}, area=${area}.`,
            changing: `pop(${idx}), maxArea=${maxArea}`,
            why: 'The popped bar cannot extend further right than index i.',
            next: 'Check next stack top or push i.',
            bars: heights.map((val, bi) => ({ value: val, active: bi === idx, inStack: stack.includes(bi) })),
            stack: stack.map(si => `idx ${si} (h=${heights[si]})`),
            variables: { i, poppedIdx: idx, height: h, width: w, area, maxArea }
          });
        }
        if (i < heights.length) {
          stack.push(i);
          tb.addStep({
            activeLine: 7, operation: 'PUSH',
            title: `Push index ${i} (h=${heights[i]})`,
            what: `Push index ${i} onto monotonic increasing stack.`,
            changing: `stack.push(${i})`,
            why: 'Maintains increasing heights on stack.',
            next: `Move to index ${i + 1}.`,
            bars: heights.map((val, bi) => ({ value: val, active: bi === i, inStack: stack.includes(bi) })),
            stack: stack.map(si => `idx ${si} (h=${heights[si]})`),
            variables: { i, maxArea }
          });
        }
      }
      tb.addStep({
        activeLine: 6, operation: 'DONE', title: `Max Rectangle Area = ${maxArea}`,
        what: `Largest rectangle area found is ${maxArea}.`, changing: `maxArea = ${maxArea}`,
        why: 'All bars resolved with exact left/right boundaries.', next: 'Done.',
        bars: heights.map(val => ({ value: val })), stack: [], variables: { maxArea }
      });
      return tb.build({
        examples: [
          { label: '[2,1,5,6,2,3]', input: '2, 1, 5, 6, 2, 3', expected: '10' },
          { label: '[2,4]', input: '2, 4', expected: '4' }
        ],
        randomGenerator: () => randomIntArray(6, 1, 9).join(', ')
      });
    }

    if (isMonotonic) {
      const defaultArr = [2, 1, 2, 4, 3];
      const nums = customRaw ? parseIntArray(customRaw, null) : [...defaultArr];
      if (!nums || nums.length === 0) return { error: 'Enter valid integers like 2, 1, 2, 4, 3' };
      const tb = new TraceBuilder({
        pattern: 'Monotonic Stack (Next Greater Element)',
        visualKind: 'stack-queue',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        spaceNote: 'Stack stores waiting indices.',
        defaultInput: defaultArr.join(', '),
        inputPlaceholder: '2, 1, 2, 4, 3',
        inputHint: 'Comma-separated integers',
        pseudocode: [
          'res = [-1] * n, stack = []',
          'for i = 0 to n - 1:',
          '  while stack not empty and nums[i] > nums[stack.top]:',
          '    idx = stack.pop(); res[idx] = nums[i]',
          '  stack.push(i)',
          'return res'
        ]
      });
      const res = new Array(nums.length).fill(-1);
      const stack = [];
      for (let i = 0; i < nums.length; i++) {
        while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
          const idx = stack.pop();
          res[idx] = nums[i];
          tb.addStep({
            activeLine: 4, operation: 'POP', countComparison: true,
            title: `${nums[i]} > ${nums[idx]} -> NGE[${idx}] = ${nums[i]}`,
            what: `Pop index ${idx}; its next greater element is ${nums[i]}.`,
            changing: `res[${idx}] = ${nums[i]}`,
            why: 'First element on the right larger than nums[idx] resolves it.',
            next: 'Check remaining stack elements.',
            arrayState: res, matchedIndices: [idx], stack: stack.map(s => `${nums[s]} (@${s})`),
            token: nums[i], variables: { i, 'nums[i]': nums[i], res: `[${res.join(', ')}]` }
          });
        }
        stack.push(i);
        tb.addStep({
          activeLine: 5, operation: 'PUSH',
          title: `Push ${nums[i]} (@${i})`,
          what: `Push index ${i} (value ${nums[i]}) to wait for a greater element.`,
          changing: `stack.push(${i})`,
          why: 'Stack stays monotonically decreasing from bottom to top.',
          next: i + 1 < nums.length ? `Inspect ${nums[i + 1]}.` : 'Remaining stack elements have NGE = -1.',
          arrayState: res, activeIndices: [i], stack: stack.map(s => `${nums[s]} (@${s})`),
          token: nums[i], variables: { i, res: `[${res.join(', ')}]` }
        });
      }
      return tb.build({
        examples: [
          { label: '[2,1,2,4,3]', input: '2, 1, 2, 4, 3', expected: '[4, 2, 4, -1, -1]' },
          { label: '[4,5,2,25]', input: '4, 5, 2, 25', expected: '[5, 25, 25, -1]' }
        ],
        randomGenerator: () => randomIntArray(6, 1, 20).join(', ')
      });
    }

    if (isQueue) {
      const defaultArr = [10, 20, 30, 40];
      const vals = customRaw ? parseIntArray(customRaw, null) : [...defaultArr];
      if (!vals || vals.length === 0) return { error: 'Enter valid integers like 10, 20, 30, 40' };
      const tb = new TraceBuilder({
        pattern: 'Queue (FIFO Operations)',
        visualKind: 'stack-queue',
        timeComplexity: 'O(1) per op',
        spaceComplexity: 'O(N)',
        spaceNote: 'FIFO queue buffer.',
        defaultInput: defaultArr.join(', '),
        inputPlaceholder: '10, 20, 30, 40',
        inputHint: 'Elements to enqueue & dequeue',
        pseudocode: [
          'queue = []',
          'for x in items: queue.enqueue(x)',
          'while not queue.empty():',
          '  front = queue.dequeue()'
        ]
      });
      const q = [];
      for (const x of vals) {
        q.push(x);
        tb.addStep({
          activeLine: 2, operation: 'ENQUEUE', title: `Enqueue ${x}`,
          what: `Add ${x} to rear of FIFO queue.`, changing: `queue.push(${x})`,
          why: 'Queues insert at rear and remove from front.', next: 'Continue enqueueing.',
          queue: [...q], token: x, variables: { front: q[0], rear: q[q.length - 1], size: q.length }
        });
      }
      while (q.length) {
        const front = q.shift();
        tb.addStep({
          activeLine: 4, operation: 'DEQUEUE', title: `Dequeue ${front}`,
          what: `Remove ${front} from front of queue.`, changing: `dequeued = ${front}`,
          why: 'FIFO guarantees earliest inserted item exits first.', next: q.length ? 'Dequeue next.' : 'Queue empty.',
          queue: [...q], token: front, variables: { dequeued: front, size: q.length }
        });
      }
      return tb.build({
        examples: [{ label: '[10,20,30,40]', input: '10, 20, 30, 40', expected: 'FIFO 10..40' }],
        randomGenerator: () => randomIntArray(4, 10, 99).join(', ')
      });
    }

    // Valid Parentheses / Stack Operations
    const defaultStr = '{[()]}';
    const str = (customRaw && typeof customRaw === 'string' && /^[()\[\]{}\s]+$/.test(customRaw))
      ? customRaw.replace(/\s+/g, '')
      : defaultStr;
    const tb = new TraceBuilder({
      pattern: 'Stack (LIFO Bracket Matching)',
      visualKind: 'stack-queue',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      spaceNote: 'Stack holds at most N/2 open brackets.',
      defaultInput: defaultStr,
      inputPlaceholder: '{[()]}',
      inputHint: 'Brackets string using (), [], {}',
      pseudocode: [
        'stack = []',
        'for ch in s:',
        '  if ch in "([{": stack.push(ch)',
        '  else if stack empty or mismatch: return false',
        '  else: stack.pop()',
        'return stack.empty()'
      ]
    });
    const stack = [];
    const match = { ')': '(', ']': '[', '}': '{' };
    let valid = true;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if ('([{'.includes(ch)) {
        stack.push(ch);
        tb.addStep({
          activeLine: 3, operation: 'PUSH', title: `Push Opening '${ch}'`,
          what: `Push '${ch}' onto stack.`, changing: `stack.push('${ch}')`,
          why: 'Most recent opening bracket must match the next closing bracket.',
          next: 'Read next character.',
          arrayState: str.split(''), activeIndices: [i], stack: [...stack], token: ch,
          variables: { index: i, char: `'${ch}'`, stackSize: stack.length }
        });
      } else {
        const top = stack[stack.length - 1];
        if (!stack.length || top !== match[ch]) {
          valid = false;
          tb.addStep({
            activeLine: 4, operation: 'COMPARE', countComparison: true,
            title: `Mismatch on '${ch}'!`,
            what: `Expected '${match[ch]}' but stack top is '${top || 'empty'}'.`,
            changing: 'valid = false', why: 'Bracket nesting violated.', next: 'Return false.',
            arrayState: str.split(''), comparingIndices: [i], stack: [...stack], token: ch,
            variables: { index: i, char: `'${ch}'`, valid: false }
          });
          break;
        }
        stack.pop();
        tb.addStep({
          activeLine: 5, operation: 'POP', countComparison: true,
          title: `Match '${top}' with '${ch}' -> Pop`,
          what: `'${ch}' matches stack top '${top}', pop it.`, changing: `stack.pop()`,
          why: 'Closes the innermost open pair.', next: 'Continue scanning.',
          arrayState: str.split(''), matchedIndices: [i], stack: [...stack], token: ch,
          variables: { index: i, char: `'${ch}'`, stackSize: stack.length }
        });
      }
    }
    if (valid) {
      const ok = stack.length === 0;
      tb.addStep({
        activeLine: 6, operation: ok ? 'FOUND' : 'DONE',
        title: ok ? 'Valid Parentheses (true)' : 'Unclosed Brackets (false)',
        what: ok ? 'Stack is empty: all brackets matched!' : 'Remaining unclosed brackets on stack.',
        changing: `result = ${ok}`, why: 'Valid string leaves stack empty.', next: 'Done.',
        arrayState: str.split(''), stack: [...stack], variables: { result: ok }
      });
    }
    return tb.build({
      examples: [
        { label: 'Balanced {[()]}', input: '{[()]}', expected: 'true' },
        { label: 'Unbalanced ([)]', input: '([)]', expected: 'false' }
      ],
      randomGenerator: () => ['()[]{}', '{[()]}', '(([]){})', '([)]'][Math.floor(Math.random() * 4)]
    });
  }

  root.VisLinearTracers = {
    traceTwoSum,
    traceTwoPointerArray,
    traceSlidingWindow,
    traceKadane,
    tracePrefixSum,
    traceBinarySearch,
    traceSorting,
    traceLinkedList,
    traceStackQueue
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = root.VisLinearTracers;
  }
})(typeof window !== 'undefined' ? window : globalThis);
