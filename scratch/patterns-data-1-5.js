// Patterns 1 to 5: Core Pointer & Search Patterns (Video Featured)

const PATTERNS_1_TO_5 = [
  {
    id: "pattern-1",
    num: "01",
    title: "Two Pointers Pattern",
    videoFeatured: true,
    category: "arrays",
    difficulty: "Medium",
    frequency: "Very High (FAANG 95%)",
    tagline: "Converging or synchronized traversal to eliminate nested O(N²) loops into optimal linear O(N) time.",
    mentalModel: "Instead of comparing every element with every other element using two nested loops (O(N²)), we position two pointers at strategic locations (usually opposite ends of a sorted sequence, or at the start) and advance them based on conditional invariants. Because each pointer moves monotonically in one direction, each element is visited at most twice, guaranteeing O(N) linear time.",
    triggerKeywords: [
      "Sorted array/string",
      "Find a pair that meets a target sum/condition",
      "Reverse in-place / Palindrome verification",
      "Partition array around a pivot",
      "Container with most water / Trapping rainwater"
    ],
    variations: [
      {
        name: "Opposite Ends Converging",
        desc: "One pointer at index 0 (`left`), another at index `N-1` (`right`). Used in Two Sum II, Container With Most Water, Palindrome check."
      },
      {
        name: "Same Direction (Fast & Slow)",
        desc: "Both start at index 0; `fast` scans ahead while `slow` writes unique or filtered items. Used in Remove Duplicates, Move Zeroes."
      },
      {
        name: "Two Pointers Across Two Arrays",
        desc: "Pointer `i` in array A, pointer `j` in array B. Used in Merge Two Sorted Arrays, Intersection of Two Arrays."
      }
    ],
    steps: [
      { title: "Precondition Verification", desc: "Check if the data is sorted. If not sorted and problem permits, sort in O(N log N)." },
      { title: "Initialize Pointers", desc: "Place `left = 0` and `right = nums.length - 1` (or `slow = 0, fast = 0`)." },
      { title: "Evaluate Invariant", desc: "Compute metric: `currentSum = nums[left] + nums[right]`." },
      { title: "Monotonic Adjustment", desc: "If `currentSum == target`, return match. If `currentSum < target`, increment `left++` (need larger sum). If `currentSum > target`, decrement `right--` (need smaller sum)." },
      { title: "Termination Condition", desc: "Loop terminates when `left >= right` with zero elements overlooked." }
    ],
    asciiDiagram: `
Opposite Ends Converging (Two Sum / Target = 18):
Array (Sorted):  [2,  7,  11,  15]
                  ^             ^
                left          right
  Sum = 2 + 15 = 17 < 18  ==> left++ moves rightward!

Step 2:          [2,  7,  11,  15]
                      ^         ^
                    left      right
  Sum = 7 + 15 = 22 > 18  ==> right-- moves leftward!

Step 3:          [2,  7,  11,  15]
                      ^    ^
                    left right
  Sum = 7 + 11 = 18 == 18 ==> TARGET FOUND at [1, 2] in O(N)!
`,
    templates: {
      java: `public class TwoPointersTemplate {
    // 1. Converging Two Pointers (e.g. Sorted Target Sum)
    public int[] twoSumSorted(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left < right) {
            int currentSum = nums[left] + nums[right];
            if (currentSum == target) {
                return new int[]{left, right}; // Found match
            } else if (currentSum < target) {
                left++;  // Increase sum by moving left pointer forward
            } else {
                right--; // Decrease sum by moving right pointer backward
            }
        }
        return new int[]{-1, -1}; // No pair exists
    }

    // 2. Same-Direction Two Pointers (e.g. Remove Duplicates in-place)
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        int slow = 0;
        for (int fast = 1; fast < nums.length; fast++) {
            if (nums[fast] != nums[slow]) {
                nums[++slow] = nums[fast];
            }
        }
        return slow + 1;
    }
}`,
      cpp: `class TwoPointersTemplate {
public:
    // Converging Two Pointers
    vector<int> twoSumSorted(vector<int>& nums, int target) {
        int left = 0, right = (int)nums.size() - 1;
        while (left < right) {
            int currentSum = nums[left] + nums[right];
            if (currentSum == target) return {left, right};
            else if (currentSum < target) left++;
            else right--;
        }
        return {-1, -1};
    }
};`,
      python: `def two_sum_sorted(nums: list[int], target: int) -> list[int]:
    left, right = 0, len(nums) - 1
    while left < right:
        curr_sum = nums[left] + nums[right]
        if curr_sum == target:
            return [left, right]
        elif curr_sum < target:
            left += 1
        else:
            right -= 1
    return [-1, -1]`,
      javascript: `function twoSumSorted(nums, target) {
    let left = 0, right = nums.length - 1;
    while (left < right) {
        const currentSum = nums[left] + nums[right];
        if (currentSum === target) return [left, right];
        if (currentSum < target) left++;
        else right--;
    }
    return [-1, -1];
}`
    },
    dryRun: {
      problem: "Two Sum II on nums = [1, 3, 4, 6, 8, 11], target = 10",
      headers: ["Step", "Left (val)", "Right (val)", "Current Sum", "Comparison vs 10", "Action Taken"],
      rows: [
        ["1", "idx 0 (1)", "idx 5 (11)", "1 + 11 = 12", "12 > 10 (Too big)", "right--"],
        ["2", "idx 0 (1)", "idx 4 (8)", "1 + 8 = 9", "9 < 10 (Too small)", "left++"],
        ["3", "idx 1 (3)", "idx 4 (8)", "3 + 8 = 11", "11 > 10 (Too big)", "right--"],
        ["4", "idx 1 (3)", "idx 3 (6)", "3 + 6 = 9", "9 < 10 (Too small)", "left++"],
        ["5", "idx 2 (4)", "idx 3 (6)", "4 + 6 = 10", "10 == 10 (MATCH!)", "Return [2, 3]"]
      ]
    },
    complexity: {
      best: "O(1)",
      average: "O(N)",
      worst: "O(N)",
      auxSpace: "O(1) in-place"
    },
    benchmarkProblems: [
      { title: "Two Sum", id: "arr_7", diff: "easy" },
      { title: "Container With Most Water", id: "arr_13", diff: "medium" },
      { title: "Trapping Rain Water", id: "arr_12", diff: "hard" },
      { title: "Dutch National Flag", id: "arr_9", diff: "medium" },
      { title: "Valid Palindrome", id: "arr_17", diff: "easy" }
    ],
    pitfalls: [
      "Forgetting that converging pointers strictly require sorted data.",
      "Using `left <= right` when pair elements must be distinct (leads to pairing element with itself).",
      "Integer overflow during `nums[left] + nums[right]` in C++/Java (use `long` or subtraction if values exceed 10^9)."
    ]
  },
  {
    id: "pattern-2",
    num: "02",
    title: "Sliding Window Pattern",
    videoFeatured: true,
    category: "arrays",
    difficulty: "Medium",
    frequency: "Extremely High (FAANG 98%)",
    tagline: "Dynamically maintain a continuous range [L, R] to process contiguous subarrays or substrings in linear time.",
    mentalModel: "When asked to find the max, min, or satisfying contiguous subarray/substring, re-evaluating each candidate subarray takes O(N²). The sliding window reuses overlapping computations: as the right edge `R` advances to include a new element, the left edge `L` contracts only as much as necessary to maintain the problem's invariant.",
    triggerKeywords: [
      "Contiguous subarray or substring",
      "Maximum / Minimum sum of subarray of size K",
      "Longest substring with at most K distinct characters",
      "Longest substring without repeating characters",
      "Minimum window substring containing all characters of pattern"
    ],
    variations: [
      {
        name: "Fixed-Size Window (Length K)",
        desc: "Window size stays exactly K. Add element at `R`, subtract element at `R - K`. Time: O(N), Space: O(1)."
      },
      {
        name: "Dynamic Expanding & Shrinking Window",
        desc: "`R` expands to find a valid solution; `L` contracts to minimize or restore validity. Both pointers move forward monotonically."
      }
    ],
    steps: [
      { title: "Window State Definition", desc: "Initialize window metrics: `int windowSum = 0; Map<Character, Integer> freq = new HashMap<>();`." },
      { title: "Expand Right Edge", desc: "Iterate `right` from `0` to `N-1`. Incorporate `nums[right]` into current window state." },
      { title: "Contract Left Edge", desc: "While window violates constraints (e.g., duplicates exist or sum exceeds threshold), shrink window: remove `nums[left]` from state and `left++`." },
      { title: "Record Optimal Answer", desc: "Update global answer: `maxLen = Math.max(maxLen, right - left + 1)`." }
    ],
    asciiDiagram: `
Dynamic Sliding Window (Longest Substring Without Repeating: "abcabcbb")
  Window: [ a  b  c ] a  b  c  b  b
            ^     ^
            L     R   (len = 3, valid set: {a, b, c})

  Next:     [ a  b  c  a ] b  c  b  b
              ^        ^
              L        R   ('a' duplicated! Contract L past previous 'a')

  Contract:  a [ b  c  a ] b  c  b  b
                 ^     ^
                 L     R   (valid again, len = 3)
`,
    templates: {
      java: `public class SlidingWindowTemplate {
    // Dynamic Window: Longest Substring Without Repeating Characters
    public int lengthOfLongestSubstring(String s) {
        int[] lastSeen = new int[128];
        Arrays.fill(lastSeen, -1);
        int maxLen = 0, left = 0;

        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (lastSeen[c] >= left) {
                left = lastSeen[c] + 1; // Contract left past previous occurrence
            }
            lastSeen[c] = right;
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
      cpp: `int lengthOfLongestSubstring(string s) {
    vector<int> lastSeen(128, -1);
    int maxLen = 0, left = 0;
    for (int right = 0; right < s.size(); right++) {
        if (lastSeen[s[right]] >= left) {
            left = lastSeen[s[right]] + 1;
        }
        lastSeen[s[right]] = right;
        maxLen = max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
      python: `def length_of_longest_substring(s: str) -> int:
    last_seen = {}
    max_len = left = 0
    for right, char in enumerate(s):
        if char in last_seen and last_seen[char] >= left:
            left = last_seen[char] + 1
        last_seen[char] = right
        max_len = max(max_len, right - left + 1)
    return max_len`,
      javascript: `function lengthOfLongestSubstring(s) {
    const lastSeen = new Map();
    let maxLen = 0, left = 0;
    for (let right = 0; right < s.length; right++) {
        const c = s[right];
        if (lastSeen.has(c) && lastSeen.get(c) >= left) {
            left = lastSeen.get(c) + 1;
        }
        lastSeen.set(c, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}`
    },
    dryRun: {
      problem: "Max Sum Subarray of size K = 3 on nums = [2, 1, 5, 1, 3, 2]",
      headers: ["Window [L, R]", "Element Added", "Element Removed", "Window Sum", "Global Max"],
      rows: [
        ["[0, 2] -> [2, 1, 5]", "+5", "None (initial)", "2 + 1 + 5 = 8", "8"],
        ["[1, 3] -> [1, 5, 1]", "+1", "-2 (index 0)", "8 + 1 - 2 = 7", "8"],
        ["[2, 4] -> [5, 1, 3]", "+3", "-1 (index 1)", "7 + 3 - 1 = 9", "9 (New Max!)"],
        ["[3, 5] -> [1, 3, 2]", "+2", "-5 (index 2)", "9 + 2 - 5 = 6", "9"]
      ]
    },
    complexity: {
      best: "O(N)",
      average: "O(N)",
      worst: "O(N)",
      auxSpace: "O(1) to O(K) alphabet map"
    },
    benchmarkProblems: [
      { title: "Longest Substring Without Repeating", id: "arr_18", diff: "medium" },
      { title: "Minimum Window Substring", id: "arr_20", diff: "hard" },
      { title: "Sliding Window Maximum", id: "sq_10", diff: "hard" },
      { title: "Max Consecutive Ones III", id: "arr_11", diff: "medium" }
    ],
    pitfalls: [
      "Failing to advance `left` inside a `while` loop when multiple contractions are required.",
      "Resetting `left` to zero instead of sliding forward incrementally.",
      "Forgetting to subtract the leaving element when contracting the window."
    ]
  },
  {
    id: "pattern-3",
    num: "03",
    title: "Fast & Slow Pointers (Floyd's Tortoise & Hare)",
    videoFeatured: true,
    category: "linkedlists",
    difficulty: "Medium",
    frequency: "High (FAANG 90%)",
    tagline: "Two pointers moving at different speeds to detect cycles, midpoints, or loop entries in O(1) space.",
    mentalModel: "If two runners run on a circular track at different speeds, the faster runner is guaranteed to lap and meet the slower runner. By advancing `slow` by 1 step and `fast` by 2 steps, we detect cycles in linked lists or number sequences with zero auxiliary memory, preventing infinite loops.",
    triggerKeywords: [
      "Linked list cycle detection",
      "Find middle node of a singly linked list in a single pass",
      "Find start node of linked list cycle",
      "Happy Number (cycle detection in digit square sum)",
      "Find duplicate number in array without modifying it"
    ],
    variations: [
      {
        name: "Cycle Detection",
        desc: "`slow` moves 1 step, `fast` moves 2 steps. If `slow == fast`, a cycle exists. If `fast == null`, no cycle exists."
      },
      {
        name: "Cycle Entry Finder",
        desc: "After `slow` and `fast` collide, reset `slow` to head. Move both 1 step at a time; their meeting point is the loop origin."
      },
      {
        name: "List Midpoint",
        desc: "When `fast` reaches the end (`fast == null || fast.next == null`), `slow` is guaranteed to be at the exact middle."
      }
    ],
    steps: [
      { title: "Initialize Pointers", desc: "Set `ListNode slow = head, fast = head;`." },
      { title: "Advance at Asymmetric Speeds", desc: "In a loop, check `while (fast != null && fast.next != null)`. Move `slow = slow.next; fast = fast.next.next;`." },
      { title: "Collision Check", desc: "If `slow == fast`, cycle confirmed." },
      { title: "Mathematical Origin Alignment", desc: "To find cycle start: set `slow = head`. Move both `slow = slow.next` and `fast = fast.next` by 1 step until they meet." }
    ],
    asciiDiagram: `
Floyd's Cycle Collision:
  1 -> 2 -> 3 -> 4 -> 5
            ^         |
            |_________|

  Step 0: slow at 1, fast at 1
  Step 1: slow at 2, fast at 3
  Step 2: slow at 3, fast at 5
  Step 3: slow at 4, fast at 4  <-- COLLISION DETECTED!

Cycle Origin Derivation:
  Distance to cycle start = L.
  Collision occurs (C - x) steps inside cycle.
  Distance from head to entry == Distance from collision to entry!
`,
    templates: {
      java: `public class FastSlowTemplate {
    // 1. Detect Cycle
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }

    // 2. Find Cycle Start Node
    public ListNode detectCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                // Phase 2: Reset slow to head and move at same speed
                ListNode entry = head;
                while (entry != slow) {
                    entry = entry.next;
                    slow = slow.next;
                }
                return entry; // Cycle origin
            }
        }
        return null;
    }
}`,
      cpp: `bool hasCycle(ListNode *head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
      python: `def has_cycle(head: Optional[ListNode]) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False`,
      javascript: `function hasCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}`
    },
    dryRun: {
      problem: "Find Middle Node of [1, 2, 3, 4, 5]",
      headers: ["Step", "Slow Pointer (1 step)", "Fast Pointer (2 steps)", "Fast End Condition"],
      rows: [
        ["0 (Init)", "Node 1", "Node 1", "fast != null"],
        ["1", "Node 2", "Node 3", "fast.next != null"],
        ["2", "Node 3", "Node 5", "fast.next == null (STOPS)"],
        ["End Result", "Node 3 (Middle)", "Node 5 (Tail)", "Returns Node 3 in O(1) space!"]
      ]
    },
    complexity: {
      best: "O(1)",
      average: "O(N)",
      worst: "O(N)",
      auxSpace: "O(1) strictly constant"
    },
    benchmarkProblems: [
      { title: "Detect Cycle in Linked List", id: "ll_3", diff: "easy" },
      { title: "Find Middle of Linked List", id: "ll_2", diff: "easy" },
      { title: "Starting Node of Cycle", id: "ll_4", diff: "medium" },
      { title: "Palindrome Linked List", id: "ll_7", diff: "easy" },
      { title: "Find the Duplicate Number", id: "arr_6", diff: "medium" }
    ],
    pitfalls: [
      "NullPointerException: checking `fast.next.next` without verifying `fast != null && fast.next != null` first.",
      "Infinite loop: failing to move pointers inside the while loop.",
      "Incorrect even-length midpoint behavior: knowing whether problem wants first middle or second middle."
    ]
  },
  {
    id: "pattern-4",
    num: "04",
    title: "Merge Intervals Pattern",
    videoFeatured: true,
    category: "intervals",
    difficulty: "Medium",
    frequency: "Very High (FAANG 92%)",
    tagline: "Sort intervals by start time to consolidate overlapping ranges and solve meeting conflicts.",
    mentalModel: "Two intervals [A_start, A_end] and [B_start, B_end] overlap if and only if B_start <= A_end (assuming A_start <= B_start). By sorting all intervals by their start points upfront in O(N log N), all potentially overlapping intervals become consecutive neighbors, turning an O(N²) all-pairs check into an optimal O(N) single pass.",
    triggerKeywords: [
      "Intervals [start, end]",
      "Overlapping time slots / meeting rooms",
      "Merge overlapping intervals",
      "Insert interval into non-overlapping list",
      "Non-overlapping intervals / minimum removals"
    ],
    variations: [
      {
        name: "Interval Merging",
        desc: "If `curr.start <= prev.end`, merge: `prev.end = max(prev.end, curr.end)`. Otherwise append `curr` as fresh interval."
      },
      {
        name: "Interval Intersection",
        desc: "Overlap exists if `max(A.start, B.start) <= min(A.end, B.end)`. Advance the interval that ends first."
      },
      {
        name: "Meeting Rooms (Min Platforms)",
        desc: "Track concurrent active intervals using Min-Heap or separate sorted arrays for starts and ends."
      }
    ],
    steps: [
      { title: "Sort by Start Time", desc: "Sort intervals in ascending order: `Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));`." },
      { title: "Initialize Merged List", desc: "Add the first interval to result list: `merged.add(intervals[0]);`." },
      { title: "Iterate and Check Overlap", desc: "For each interval `curr`: let `prev = merged.get(merged.size() - 1)`." },
      { title: "Merge or Append", desc: "If `curr[0] <= prev[1]`, merge: `prev[1] = Math.max(prev[1], curr[1])`. Else: `merged.add(curr)`." }
    ],
    asciiDiagram: `
Overlapping Interval Merging:
Interval A:  [ 1 -------- 4 ]
Interval B:       [ 2 -------- 6 ]
Condition:   B.start (2) <= A.end (4) ==> OVERLAP!
Merged:      [ 1 ------------- 6 ]  (end = max(4, 6) = 6)

Disjoint Interval:
Interval C:                          [ 8 ---- 10 ]
Condition:   C.start (8) > Merged.end (6) ==> NO OVERLAP. Append C!
Result:      [ [1, 6], [8, 10] ]
`,
    templates: {
      java: `public class MergeIntervalsTemplate {
    public int[][] merge(int[][] intervals) {
        if (intervals.length <= 1) return intervals;
        
        // 1. Sort by start times
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> merged = new ArrayList<>();
        
        int[] current = intervals[0];
        merged.add(current);
        
        for (int i = 1; i < intervals.length; i++) {
            int[] next = intervals[i];
            if (next[0] <= current[1]) {
                // Overlap: extend the current interval's end
                current[1] = Math.max(current[1], next[1]);
            } else {
                // Disjoint: start tracking new interval
                current = next;
                merged.add(current);
            }
        }
        return merged.toArray(new int[merged.size()][]);
    }
}`,
      cpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    if (intervals.empty()) return {};
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> merged = {intervals[0]};
    for (size_t i = 1; i < intervals.size(); i++) {
        if (intervals[i][0] <= merged.back()[1]) {
            merged.back()[1] = max(merged.back()[1], intervals[i][1]);
        } else {
            merged.push_back(intervals[i]);
        }
    }
    return merged;
}`,
      python: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`,
      javascript: `function merge(intervals) {
    if (intervals.length <= 1) return intervals;
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [intervals[0]];
    for (let i = 1; i < intervals.length; i++) {
        const last = merged[merged.length - 1];
        if (intervals[i][0] <= last[1]) {
            last[1] = Math.max(last[1], intervals[i][1]);
        } else {
            merged.push(intervals[i]);
        }
    }
    return merged;
}`
    },
    dryRun: {
      problem: "Merge [[1, 3], [2, 6], [8, 10], [15, 18]]",
      headers: ["Step", "Next Interval", "Current Merged Tail", "Condition", "Action"],
      rows: [
        ["1", "[1, 3]", "None", "Initial", "Add [1, 3] to result"],
        ["2", "[2, 6]", "[1, 3]", "2 <= 3 (Overlap!)", "Update tail end: max(3, 6) = 6 -> [1, 6]"],
        ["3", "[8, 10]", "[1, 6]", "8 > 6 (Disjoint)", "Add [8, 10] to result"],
        ["4", "[15, 18]", "[8, 10]", "15 > 10 (Disjoint)", "Add [15, 18] to result"],
        ["End", "—", "—", "Done", "Result: [[1, 6], [8, 10], [15, 18]]"]
      ]
    },
    complexity: {
      best: "O(N log N)",
      average: "O(N log N)",
      worst: "O(N log N) dominated by sort",
      auxSpace: "O(N) for output array"
    },
    benchmarkProblems: [
      { title: "Merge Overlapping Intervals", id: "gr_7", diff: "medium" },
      { title: "Insert Interval", id: "ss_12", diff: "medium" },
      { title: "Minimum Platforms Required", id: "gr_8", diff: "medium" },
      { title: "Non-overlapping Intervals", id: "gr_1", diff: "medium" }
    ],
    pitfalls: [
      "Integer comparison overflow: using `a[0] - b[0]` in Java can overflow if negative numbers are present; use `Integer.compare(a[0], b[0])`.",
      "Forgetting to update `end = Math.max(prev.end, curr.end)` (the current interval might be completely nested inside previous).",
      "Treating touching endpoints like `[1, 2]` and `[2, 3]` incorrectly based on problem definition (inclusive vs exclusive)."
    ]
  },
  {
    id: "pattern-5",
    num: "05",
    title: "Modified Binary Search Pattern",
    videoFeatured: true,
    category: "searching",
    difficulty: "Medium",
    frequency: "Extremely High (FAANG 95%)",
    tagline: "Logarithmic O(log N) search on monotonic spaces, rotated arrays, peak elements, and answer ranges.",
    mentalModel: "Binary search isn't limited to sorted arrays! It applies to any problem possessing monotonicity: a predicate f(x) that transitions from True to False (or False to True) exactly once. At each step, comparing the midpoint eliminates half of the search space, yielding blazingly fast O(log N) runtime.",
    triggerKeywords: [
      "Find element in sorted or rotated sorted array",
      "Find peak element in array",
      "Search in 2D sorted matrix",
      "Minimize the maximum / Maximize the minimum",
      "Find integer square root / Kth element in sorted multiplication table"
    ],
    variations: [
      {
        name: "Standard Search",
        desc: "Classic `target == nums[mid]`. Narrow down with `low = mid + 1` or `high = mid - 1`."
      },
      {
        name: "Rotated Sorted Array",
        desc: "At least one half `[low, mid]` or `[mid, high]` is guaranteed to be normally sorted. Check if target lies within the sorted half."
      },
      {
        name: "Binary Search on Answer Space",
        desc: "Search range is `[minPossibleAnswer, maxPossibleAnswer]`. Use a boolean validation function `isValid(mid)` to steer search."
      }
    ],
    steps: [
      { title: "Define Search Boundaries", desc: "Set `low = 0, high = N - 1` (or min/max feasible answer)." },
      { title: "Compute Mid Safely", desc: "Use `mid = low + (high - low) / 2` to prevent 32-bit integer overflow." },
      { title: "Identify Sorted Half", desc: "If `nums[low] <= nums[mid]`, left half is sorted; otherwise right half is sorted." },
      { title: "Prune Half Space", desc: "Check if target lies inside the sorted range. If yes, explore it; if no, explore opposite half." }
    ],
    asciiDiagram: `
Rotated Sorted Array Search: [4, 5, 6, 7, 0, 1, 2], Target = 0
  low = 0 (4), mid = 3 (7), high = 6 (2)

  Check: nums[low] <= nums[mid] (4 <= 7) ==> LEFT HALF IS SORTED!
  Does target (0) lie in [4, 7]? NO (0 < 4).
  ==> ELIMINATE LEFT HALF! Set low = mid + 1 (idx 4).

Step 2:
  [ 0,  1,  2 ]
   low mid high  (nums[mid] = 1, target = 0 < 1 ==> high = mid - 1)

Step 3:
  [ 0 ]
   low=mid=high ==> TARGET 0 FOUND AT INDEX 4 in O(log N)!
`,
    templates: {
      java: `public class BinarySearchTemplate {
    // 1. Search in Rotated Sorted Array
    public int searchRotated(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;

            // Left half is sorted
            if (nums[low] <= nums[mid]) {
                if (target >= nums[low] && target < nums[mid]) {
                    high = mid - 1;
                } else {
                    low = mid + 1;
                }
            } 
            // Right half is sorted
            else {
                if (target > nums[mid] && target <= nums[high]) {
                    low = mid + 1;
                } else {
                    high = mid - 1;
                }
            }
        }
        return -1;
    }

    // 2. Binary Search on Answer (e.g. Allocate Books / Capacity)
    public int shipWithinDays(int[] weights, int days) {
        int low = 0, high = 0;
        for (int w : weights) {
            low = Math.max(low, w);
            high += w;
        }
        int ans = high;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (canShip(weights, days, mid)) {
                ans = mid;
                high = mid - 1; // Try smaller capacity
            } else {
                low = mid + 1;  // Need larger capacity
            }
        }
        return ans;
    }

    private boolean canShip(int[] weights, int days, int cap) {
        int d = 1, current = 0;
        for (int w : weights) {
            if (current + w > cap) {
                d++;
                current = 0;
            }
            current += w;
        }
        return d <= days;
    }
}`,
      cpp: `int searchRotated(vector<int>& nums, int target) {
    int low = 0, high = (int)nums.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[low] <= nums[mid]) {
            if (target >= nums[low] && target < nums[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}`,
      python: `def search_rotated(nums: list[int], target: int) -> int:
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[low] <= nums[mid]:
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            if nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
    return -1`,
      javascript: `function searchRotated(nums, target) {
    let low = 0, high = nums.length - 1;
    while (low <= high) {
        const mid = Math.floor(low + (high - low) / 2);
        if (nums[mid] === target) return mid;
        if (nums[low] <= nums[mid]) {
            if (target >= nums[low] && target < nums[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}`
    },
    dryRun: {
      problem: "Binary Search for 7 in [1, 3, 5, 7, 9, 11]",
      headers: ["Step", "Low (val)", "High (val)", "Mid = low + (high-low)/2", "Nums[mid] vs 7", "Adjustment"],
      rows: [
        ["1", "idx 0 (1)", "idx 5 (11)", "idx 2 (5)", "5 < 7", "low = mid + 1 = 3"],
        ["2", "idx 3 (7)", "idx 5 (11)", "idx 4 (9)", "9 > 7", "high = mid - 1 = 3"],
        ["3", "idx 3 (7)", "idx 3 (7)", "idx 3 (7)", "7 == 7 (MATCH!)", "Return index 3 in 3 steps!"]
      ]
    },
    complexity: {
      best: "O(1)",
      average: "O(log N)",
      worst: "O(log N)",
      auxSpace: "O(1) iterative"
    },
    benchmarkProblems: [
      { title: "Binary Search", id: "ss_1", diff: "easy" },
      { title: "Search in Rotated Sorted Array", id: "ss_3", diff: "medium" },
      { title: "Find Peak Element", id: "ss_4", diff: "medium" },
      { title: "Search a 2D Matrix", id: "ss_11", diff: "medium" },
      { title: "Allocate Minimum Pages", id: "ss_10", diff: "hard" }
    ],
    pitfalls: [
      "Integer overflow from `(low + high) / 2` when sum exceeds 2^31 - 1. Always use `low + (high - low) / 2`.",
      "Off-by-one errors: confusing `while (low <= high)` with `while (low < high)`.",
      "Infinite loop caused by not advancing `low = mid + 1` or `high = mid - 1`."
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PATTERNS_1_TO_5 };
}
