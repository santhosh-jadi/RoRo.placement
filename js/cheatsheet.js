// Placement Preparation Cheat Sheet & Interview Patterns Reference

const CHEATSHEET_DATA = {
  goldenRule: {
    title: "The Golden Placement Methodology (from PDF)",
    quote: "For each problem, practice the brute-force idea first, then the optimized approach, followed by time and space complexity.",
    steps: [
      {
        step: "1. Clarify & Ask",
        desc: "Clarify inputs, bounds, negative numbers, duplicates, memory limits, and empty edge cases with the interviewer."
      },
      {
        step: "2. State Brute Force",
        desc: "Never jump straight into coding optimal code without articulating the brute-force baseline ($O(N^2)$, $O(2^N)$) first. It establishes correctness."
      },
      {
        step: "3. Identify Bottlenecks & Patterns",
        desc: "Spot repeated calculations (DP/Memoization), sorting opportunities (Two Pointers), lookup bottlenecks (Hash Map), or tree/graph structures (BFS/DFS)."
      },
      {
        step: "4. Code Cleanly & Dry Run",
        desc: "Write modular variable names, handle boundary conditions (null pointers, single element, empty lists), and dry-run with a test case line-by-line."
      },
      {
        step: "5. State Complexities",
        desc: "State Worst-case and Average-case Time Complexity and Space Complexity (including recursion stack depth)."
      }
    ]
  },
  recommendedOrder: [
    { order: 1, name: "Arrays & Strings", reason: "Builds foundations in two-pointers, sliding window, prefix sums, and in-place transformations." },
    { order: 2, name: "Linked Lists", reason: "Masters pointer manipulation, dummy head techniques, and fast/slow pointer cycle detection." },
    { order: 3, name: "Stack & Queue", reason: "Develops intuition for monotonic structures, parenthesis parsing, and FIFO/LIFO conversions." },
    { order: 4, name: "Trees & Graphs", reason: "Strengthens hierarchical recursion, BFS level order, DFS backtracking, and BST binary search properties." },
    { order: 5, name: "DP & Backtracking", reason: "Tackles state transitions, overlapping subproblems, memoization, and decision trees." },
    { order: 6, name: "Heap & Bit Manipulation", reason: "Finishes with priority queues for Top-K items and O(1) space bitwise optimization tricks." }
  ],
  patterns: [
    {
      name: "Two Pointers (Opposite Ends)",
      whenToUse: "Sorted arrays, searching for pairs with sum target, palindromes, container with most water.",
      template: `int left = 0, right = n - 1;\nwhile (left < right) {\n    int sum = nums[left] + nums[right];\n    if (sum == target) return {left, right};\n    else if (sum < target) left++;\n    else right--;\n}`
    },
    {
      name: "Fast & Slow Pointers (Tortoise & Hare)",
      whenToUse: "Cycle detection in linked list/array, finding middle element, palindrome linked list.",
      template: `ListNode *slow = head, *fast = head;\nwhile (fast && fast->next) {\n    slow = slow->next;\n    fast = fast->next->next;\n    if (slow == fast) return true; // Cycle detected\n}`
    },
    {
      name: "Sliding Window (Dynamic Size)",
      whenToUse: "Subarrays or substrings satisfying a condition (min size subarray sum, longest substring without repeats).",
      template: `int left = 0;\nfor (int right = 0; right < n; right++) {\n    // 1. Add nums[right] to window state\n    while (/* condition invalid or satisfied */) {\n        // 2. Update answer\n        // 3. Remove nums[left] from window state\n        left++;\n    }\n}`
    },
    {
      name: "Monotonic Stack",
      whenToUse: "Next greater/smaller element, largest rectangle in histogram, daily temperatures.",
      template: `stack<int> st;\nfor (int i = 0; i < n; i++) {\n    while (!st.empty() && nums[st.top()] < nums[i]) {\n        int prevIdx = st.top(); st.pop();\n        ans[prevIdx] = nums[i];\n    }\n    st.push(i);\n}`
    },
    {
      name: "Binary Tree Level-Order (BFS)",
      whenToUse: "Level-by-level inspection, shortest path in unweighted graph/tree, minimum depth.",
      template: `queue<TreeNode*> q;\nq.push(root);\nwhile (!q.empty()) {\n    int levelSize = q.size();\n    for (int i = 0; i < levelSize; i++) {\n        TreeNode* node = q.front(); q.pop();\n        if (node->left) q.push(node->left);\n        if (node->right) q.push(node->right);\n    }\n}`
    },
    {
      name: "Backtracking Skeleton",
      whenToUse: "Subsets, permutations, combinations, N-Queens, word search.",
      template: `void backtrack(State state, Path& path, vector<Result>& res) {\n    if (isGoal(state)) {\n        res.push_back(path);\n        return;\n    }\n    for (Choice choice : getChoices(state)) {\n        makeChoice(choice, path);\n        backtrack(nextState, path, res);\n        undoChoice(choice, path); // Backtrack\n    }\n}`
    },
    {
      name: "Top-K Elements via Heap",
      whenToUse: "Kth largest/smallest element, K closest points, top K frequent words.",
      template: `// Kth Largest -> Min-Heap of size K\npriority_queue<int, vector<int>, greater<int>> minHeap;\nfor (int x : nums) {\n    minHeap.push(x);\n    if (minHeap.size() > k) minHeap.pop();\n}\nreturn minHeap.top();`
    },
    {
      name: "Bit Manipulation Tricks",
      whenToUse: "Single number, counting bits, power of two, bitmasking states.",
      template: `// Check if power of 2: (x > 0) && ((x & (x - 1)) == 0)\n// Turn off rightmost set bit: x = x & (x - 1)\n// Isolate rightmost set bit: x & (-x)\n// XOR swap: a ^= b; b ^= a; a ^= b;`
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CHEATSHEET_DATA };
}
