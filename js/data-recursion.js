/**
 * Placement Preparation - Recursion & Backtracking (10 Questions)
 * Curated from "DSA Placement Preparation - Very Important Question Bank for Coding Interviews"
 */

const RECURSION_PROBLEMS = [
  {
    "id": "rec_1",
    "section": "recursion-backtracking",
    "order": 1,
    "title": "Print all Subsets of a Set (Power Set)",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "Bit Manipulation",
      "Pick / Don't Pick"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Meta"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/subsets/",
    "videoUrl": "https://www.youtube.com/watch?v=REOH22Xwdkk",
    "visualizationType": "tree",
    "description": "Given an integer array `nums` of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
        "explanation": "2^3 = 8 subsets total."
      },
      {
        "input": "nums = [0]",
        "output": "[[],[0]]",
        "explanation": "Single element power set has 2 subsets."
      }
    ],
    "bruteForce": {
      "approach": "Iterate through bitmasks from 0 to 2^N - 1, including element `i` if the `i`th bit is 1.",
      "timeComplexity": "O(N * 2^N)",
      "spaceComplexity": "O(N * 2^N)"
    },
    "optimized": {
      "approach": "Backtracking recursion (Include / Exclude pattern). At each index `i`, either include `nums[i]` and recurse, then backtrack and exclude `nums[i]` and recurse.",
      "timeComplexity": "O(N * 2^N)",
      "spaceComplexity": "O(N) recursion call stack"
    },
    "solutions": {
      "cpp": "void backtrack(int idx, vector<int>& nums, vector<int>& curr, vector<vector<int>>& res) {\n    if (idx == nums.size()) {\n        res.push_back(curr);\n        return;\n    }\n    // Pick nums[idx]\n    curr.push_back(nums[idx]);\n    backtrack(idx + 1, nums, curr, res);\n    curr.pop_back(); // Backtrack\n    // Don't pick nums[idx]\n    backtrack(idx + 1, nums, curr, res);\n}\nvector<vector<int>> subsets(vector<int>& nums) {\n    vector<vector<int>> res;\n    vector<int> curr;\n    backtrack(0, nums, curr, res);\n    return res;\n}",
      "java": "public List<List<Integer>> subsets(int[] nums) {\n    List<List<Integer>> res = new ArrayList<>();\n    backtrack(0, nums, new ArrayList<>(), res);\n    return res;\n}\nprivate void backtrack(int idx, int[] nums, List<Integer> curr, List<List<Integer>> res) {\n    if (idx == nums.length) {\n        res.add(new ArrayList<>(curr));\n        return;\n    }\n    curr.add(nums[idx]);\n    backtrack(idx + 1, nums, curr, res);\n    curr.remove(curr.size() - 1);\n    backtrack(idx + 1, nums, curr, res);\n}",
      "python": "def subsets(nums):\n    res = []\n    def backtrack(idx, curr):\n        if idx == len(nums):\n            res.append(list(curr))\n            return\n        curr.append(nums[idx])\n        backtrack(idx + 1, curr)\n        curr.pop()\n        backtrack(idx + 1, curr)\n    backtrack(0, [])\n    return res",
      "javascript": "function subsets(nums) {\n    const res = [];\n    function backtrack(idx, curr) {\n        if (idx === nums.length) {\n            res.push([...curr]);\n            return;\n        }\n        curr.push(nums[idx]);\n        backtrack(idx + 1, curr);\n        curr.pop();\n        backtrack(idx + 1, curr);\n    }\n    backtrack(0, []);\n    return res;\n}"
    },
    "notes": "Total subsets of set of size N is exactly 2^N. For Subsets II (with duplicates), sort the input array first and skip duplicate adjacent elements at the same recursion depth."
  },
  {
    "id": "rec_2",
    "section": "recursion-backtracking",
    "order": 2,
    "title": "Print all Permutations of a String / Array",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "In-Place Swapping",
      "Permutations"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Meta",
      "LinkedIn"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/permutations/",
    "videoUrl": "https://www.youtube.com/watch?v=sPAT_DbvAbc",
    "visualizationType": "tree",
    "description": "Given an array `nums` of distinct integers, return all the possible permutations. You can return the answer in any order. For an array of length N, there are exactly N! permutations.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
        "explanation": "3! = 6 distinct permutations."
      },
      {
        "input": "nums = [0,1]",
        "output": "[[0,1],[1,0]]",
        "explanation": "2! = 2 permutations."
      }
    ],
    "bruteForce": {
      "approach": "Using extra boolean array `used` of size N to track chosen elements.",
      "timeComplexity": "O(N * N!)",
      "spaceComplexity": "O(N) auxiliary"
    },
    "optimized": {
      "approach": "In-place Backtracking by swapping: at index `idx`, swap `nums[idx]` with `nums[i]` for each `i` from `idx` to `n - 1`. Recurse to `idx + 1`, then backtrack by swapping back.",
      "timeComplexity": "O(N * N!)",
      "spaceComplexity": "O(N) recursion stack"
    },
    "solutions": {
      "cpp": "void backtrack(int idx, vector<int>& nums, vector<vector<int>>& res) {\n    if (idx == nums.size()) {\n        res.push_back(nums);\n        return;\n    }\n    for (int i = idx; i < nums.size(); i++) {\n        swap(nums[idx], nums[i]);\n        backtrack(idx + 1, nums, res);\n        swap(nums[idx], nums[i]); // backtrack\n    }\n}\nvector<vector<int>> permute(vector<int>& nums) {\n    vector<vector<int>> res;\n    backtrack(0, nums, res);\n    return res;\n}",
      "java": "public List<List<Integer>> permute(int[] nums) {\n    List<List<Integer>> res = new ArrayList<>();\n    backtrack(0, nums, res);\n    return res;\n}\nprivate void backtrack(int idx, int[] nums, List<List<Integer>> res) {\n    if (idx == nums.length) {\n        List<Integer> list = new ArrayList<>();\n        for (int x : nums) list.add(x);\n        res.add(list);\n        return;\n    }\n    for (int i = idx; i < nums.length; i++) {\n        swap(nums, idx, i);\n        backtrack(idx + 1, nums, res);\n        swap(nums, idx, i);\n    }\n}\nprivate void swap(int[] nums, int i, int j) {\n    int t = nums[i]; nums[i] = nums[j]; nums[j] = t;\n}",
      "python": "def permute(nums):\n    res = []\n    def backtrack(idx):\n        if idx == len(nums):\n            res.append(list(nums))\n            return\n        for i in range(idx, len(nums)):\n            nums[idx], nums[i] = nums[i], nums[idx]\n            backtrack(idx + 1)\n            nums[idx], nums[i] = nums[i], nums[idx]\n    backtrack(0)\n    return res",
      "javascript": "function permute(nums) {\n    const res = [];\n    function backtrack(idx) {\n        if (idx === nums.length) {\n            res.push([...nums]);\n            return;\n        }\n        for (let i = idx; i < nums.length; i++) {\n            [nums[idx], nums[i]] = [nums[i], nums[idx]];\n            backtrack(idx + 1);\n            [nums[idx], nums[i]] = [nums[i], nums[idx]];\n        }\n    }\n    backtrack(0);\n    return res;\n}"
    },
    "notes": "Swapping in-place achieves O(1) auxiliary space beyond recursion stack, avoiding boolean visited tables."
  },
  {
    "id": "rec_3",
    "section": "recursion-backtracking",
    "order": 3,
    "title": "Combination Sum (find combinations adding to target)",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "Unbounded Choice",
      "State Space Tree"
    ],
    "companies": [
      "Amazon",
      "Meta",
      "Google",
      "Airbnb",
      "Uber"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum/",
    "videoUrl": "https://www.youtube.com/watch?v=OyZFFqQtu98",
    "visualizationType": "tree",
    "description": "Given an array of distinct integers `candidates` and a target integer `target`, return a list of all unique combinations of `candidates` where the chosen numbers sum to `target`. The same number may be chosen from `candidates` an unlimited number of times.",
    "examples": [
      {
        "input": "candidates = [2,3,6,7], target = 7",
        "output": "[[2,2,3],[7]]",
        "explanation": "2+2+3 = 7 and 7 = 7."
      },
      {
        "input": "candidates = [2,3,5], target = 8",
        "output": "[[2,2,2,2],[2,3,3],[3,5]]",
        "explanation": "Three valid combinations."
      }
    ],
    "bruteForce": {
      "approach": "Generate all multi-sets and filter by sum.",
      "timeComplexity": "Exponential",
      "spaceComplexity": "O(target)"
    },
    "optimized": {
      "approach": "Recursive decision tree: at index `i`, we can either pick `candidates[i]` (stay at index `i` since element can be reused, reduce target by `candidates[i]`), or move to index `i + 1` (do not pick). Base cases: if target == 0 record combination; if target < 0 or index == n stop.",
      "timeComplexity": "O(2^target * k) where k is average length of combination",
      "spaceComplexity": "O(target / min(candidates))"
    },
    "solutions": {
      "cpp": "void backtrack(int idx, int target, vector<int>& arr, vector<int>& curr, vector<vector<int>>& res) {\n    if (target == 0) {\n        res.push_back(curr);\n        return;\n    }\n    if (idx == arr.size() || target < 0) return;\n    \n    // Pick arr[idx]\n    if (arr[idx] <= target) {\n        curr.push_back(arr[idx]);\n        backtrack(idx, target - arr[idx], arr, curr, res);\n        curr.pop_back();\n    }\n    // Don't pick arr[idx]\n    backtrack(idx + 1, target, arr, curr, res);\n}\nvector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n    vector<vector<int>> res;\n    vector<int> curr;\n    backtrack(0, target, candidates, curr, res);\n    return res;\n}",
      "java": "public List<List<Integer>> combinationSum(int[] candidates, int target) {\n    List<List<Integer>> res = new ArrayList<>();\n    backtrack(0, target, candidates, new ArrayList<>(), res);\n    return res;\n}\nprivate void backtrack(int idx, int target, int[] arr, List<Integer> curr, List<List<Integer>> res) {\n    if (target == 0) {\n        res.add(new ArrayList<>(curr));\n        return;\n    }\n    if (idx == arr.length || target < 0) return;\n    if (arr[idx] <= target) {\n        curr.add(arr[idx]);\n        backtrack(idx, target - arr[idx], arr, curr, res);\n        curr.remove(curr.size() - 1);\n    }\n    backtrack(idx + 1, target, arr, curr, res);\n}",
      "python": "def combinationSum(candidates, target):\n    res = []\n    def backtrack(idx, current_sum, curr):\n        if current_sum == target:\n            res.append(list(curr))\n            return\n        if idx == len(candidates) or current_sum > target:\n            return\n        # Pick candidate\n        curr.append(candidates[idx])\n        backtrack(idx, current_sum + candidates[idx], curr)\n        curr.pop()\n        # Don't pick candidate\n        backtrack(idx + 1, current_sum, curr)\n        \n    backtrack(0, 0, [])\n    return res",
      "javascript": "function combinationSum(candidates, target) {\n    const res = [];\n    function backtrack(idx, rem, curr) {\n        if (rem === 0) {\n            res.push([...curr]);\n            return;\n        }\n        if (idx === candidates.length || rem < 0) return;\n        if (candidates[idx] <= rem) {\n            curr.push(candidates[idx]);\n            backtrack(idx, rem - candidates[idx], curr);\n            curr.pop();\n        }\n        backtrack(idx + 1, rem, curr);\n    }\n    backtrack(0, target, []);\n    return res;\n}"
    },
    "notes": "Notice that in the pick branch, index remains `idx` instead of `idx + 1` to allow repeated elements!"
  },
  {
    "id": "rec_4",
    "section": "recursion-backtracking",
    "order": 4,
    "title": "Generate all Valid Parentheses combinations",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "Catalan Number",
      "Constraint Propagation"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Meta",
      "Google",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/generate-parentheses/",
    "videoUrl": "https://www.youtube.com/watch?v=s9fokUqJ76A",
    "visualizationType": "tree",
    "description": "Given `n` pairs of parentheses, write a function to generate all combinations of well-formed parentheses. Total number of valid combinations is given by the n-th Catalan number: C_n = (1 / (n + 1)) * (2n choose n).",
    "examples": [
      {
        "input": "n = 3",
        "output": "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]",
        "explanation": "5 valid balanced combinations."
      },
      {
        "input": "n = 1",
        "output": "[\"()\"]",
        "explanation": "Only 1 valid combination."
      }
    ],
    "bruteForce": {
      "approach": "Generate all 2^(2n) sequences of '(' and ')' of length 2n and validate each.",
      "timeComplexity": "O(2^(2n) * n)",
      "spaceComplexity": "O(n)"
    },
    "optimized": {
      "approach": "Backtracking with validity invariants: only add '(' if `openCount < n`. Only add ')' if `closeCount < openCount`. When string length reaches `2 * n`, record answer.",
      "timeComplexity": "O(4^n / sqrt(n)) - n-th Catalan number",
      "spaceComplexity": "O(n) recursion stack"
    },
    "solutions": {
      "cpp": "void backtrack(int open, int close, int n, string& curr, vector<string>& res) {\n    if (curr.length() == 2 * n) {\n        res.push_back(curr);\n        return;\n    }\n    if (open < n) {\n        curr.push_back('(');\n        backtrack(open + 1, close, n, curr, res);\n        curr.pop_back();\n    }\n    if (close < open) {\n        curr.push_back(')');\n        backtrack(open, close + 1, n, curr, res);\n        curr.pop_back();\n    }\n}\nvector<string> generateParenthesis(int n) {\n    vector<string> res;\n    string curr = \"\";\n    backtrack(0, 0, n, curr, res);\n    return res;\n}",
      "java": "public List<String> generateParenthesis(int n) {\n    List<String> res = new ArrayList<>();\n    backtrack(0, 0, n, new StringBuilder(), res);\n    return res;\n}\nprivate void backtrack(int open, int close, int n, StringBuilder sb, List<String> res) {\n    if (sb.length() == 2 * n) {\n        res.add(sb.toString());\n        return;\n    }\n    if (open < n) {\n        sb.append('(');\n        backtrack(open + 1, close, n, sb, res);\n        sb.deleteCharAt(sb.length() - 1);\n    }\n    if (close < open) {\n        sb.append(')');\n        backtrack(open, close + 1, n, sb, res);\n        sb.deleteCharAt(sb.length() - 1);\n    }\n}",
      "python": "def generateParenthesis(n):\n    res = []\n    def backtrack(open_cnt, close_cnt, curr):\n        if len(curr) == 2 * n:\n            res.append(\"\".join(curr))\n            return\n        if open_cnt < n:\n            curr.append(\"(\")\n            backtrack(open_cnt + 1, close_cnt, curr)\n            curr.pop()\n        if close_cnt < open_cnt:\n            curr.append(\")\")\n            backtrack(open_cnt, close_cnt + 1, curr)\n            curr.pop()\n    backtrack(0, 0, [])\n    return res",
      "javascript": "function generateParenthesis(n) {\n    const res = [];\n    function backtrack(open, close, curr) {\n        if (curr.length === 2 * n) {\n            res.push(curr);\n            return;\n        }\n        if (open < n) backtrack(open + 1, close, curr + '(');\n        if (close < open) backtrack(open, close + 1, curr + ')');\n    }\n    backtrack(0, 0, \"\");\n    return res;\n}"
    },
    "notes": "The invariant `close < open` ensures we never introduce an invalid closing bracket, eliminating the need to ever validate at the leaf nodes."
  },
  {
    "id": "rec_5",
    "section": "recursion-backtracking",
    "order": 5,
    "title": "N-Queens Problem",
    "difficulty": "Hard",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "Hashing",
      "Diagonal Tracking"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/n-queens/",
    "videoUrl": "https://www.youtube.com/watch?v=i05Ju7AftcM",
    "visualizationType": "grid",
    "description": "The n-queens puzzle is the problem of placing `n` queens on an `n x n` chessboard such that no two queens attack each other (no two queens share the same row, column, or diagonal). Return all distinct solutions to the n-queens puzzle.",
    "examples": [
      {
        "input": "n = 4",
        "output": "[[\\\".Q..\\\",\\\"...Q\\\",\\\"Q...\\\",\\\"..Q.\\\"],[\\\"..Q.\\\",\\\"Q...\\\",\\\"...Q\\\",\\\".Q..\\\"]]",
        "explanation": "Two distinct 4x4 placements."
      },
      {
        "input": "n = 1",
        "output": "[[\\\"Q\\\"]]",
        "explanation": "Trivial solution."
      }
    ],
    "bruteForce": {
      "approach": "Place queens in all C(n^2, n) positions and check if valid.",
      "timeComplexity": "O(n^2 choose n)",
      "spaceComplexity": "O(n^2)"
    },
    "optimized": {
      "approach": "Place one queen per row from row 0 to n - 1. Use hash sets / boolean arrays to track occupied columns (`col`), primary diagonals (`row + col`), and anti-diagonals (`row - col`).",
      "timeComplexity": "O(N!)",
      "spaceComplexity": "O(N)"
    },
    "solutions": {
      "cpp": "void solve(int r, int n, vector<string>& board, vector<vector<string>>& res,\n            vector<bool>& cols, vector<bool>& d1, vector<bool>& d2) {\n    if (r == n) {\n        res.push_back(board);\n        return;\n    }\n    for (int c = 0; c < n; c++) {\n        if (!cols[c] && !d1[r + c] && !d2[r - c + n - 1]) {\n            board[r][c] = 'Q';\n            cols[c] = d1[r + c] = d2[r - c + n - 1] = true;\n            solve(r + 1, n, board, res, cols, d1, d2);\n            board[r][c] = '.';\n            cols[c] = d1[r + c] = d2[r - c + n - 1] = false;\n        }\n    }\n}\nvector<vector<string>> solveNQueens(int n) {\n    vector<vector<string>> res;\n    vector<string> board(n, string(n, '.'));\n    vector<bool> cols(n, false), d1(2 * n, false), d2(2 * n, false);\n    solve(0, n, board, res, cols, d1, d2);\n    return res;\n}",
      "java": "public List<List<String>> solveNQueens(int n) {\n    List<List<String>> res = new ArrayList<>();\n    char[][] board = new char[n][n];\n    for (char[] row : board) Arrays.fill(row, '.');\n    boolean[] cols = new boolean[n];\n    boolean[] d1 = new boolean[2 * n];\n    boolean[] d2 = new boolean[2 * n];\n    solve(0, n, board, res, cols, d1, d2);\n    return res;\n}\nprivate void solve(int r, int n, char[][] board, List<List<String>> res,\n                   boolean[] cols, boolean[] d1, boolean[] d2) {\n    if (r == n) {\n        List<String> b = new ArrayList<>();\n        for (char[] row : board) b.add(new String(row));\n        res.add(b);\n        return;\n    }\n    for (int c = 0; c < n; c++) {\n        if (!cols[c] && !d1[r + c] && !d2[r - c + n - 1]) {\n            board[r][c] = 'Q';\n            cols[c] = d1[r + c] = d2[r - c + n - 1] = true;\n            solve(r + 1, n, board, res, cols, d1, d2);\n            board[r][c] = '.';\n            cols[c] = d1[r + c] = d2[r - c + n - 1] = false;\n        }\n    }\n}",
      "python": "def solveNQueens(n):\n    res = []\n    board = [[\".\"] * n for _ in range(n)]\n    cols = set()\n    pos_diag = set() # (r + c)\n    neg_diag = set() # (r - c)\n    \n    def backtrack(r):\n        if r == n:\n            res.append([\"\".join(row) for row in board])\n            return\n        for c in range(n):\n            if c in cols or (r + c) in pos_diag or (r - c) in neg_diag:\n                continue\n            cols.add(c)\n            pos_diag.add(r + c)\n            neg_diag.add(r - c)\n            board[r][c] = \"Q\"\n            backtrack(r + 1)\n            cols.remove(c)\n            pos_diag.remove(r + c)\n            neg_diag.remove(r - c)\n            board[r][c] = \".\"\n            \n    backtrack(0)\n    return res",
      "javascript": "function solveNQueens(n) {\n    const res = [];\n    const board = Array.from({ length: n }, () => new Array(n).fill('.'));\n    const cols = new Set(), d1 = new Set(), d2 = new Set();\n    function backtrack(r) {\n        if (r === n) {\n            res.push(board.map(row => row.join('')));\n            return;\n        }\n        for (let c = 0; c < n; c++) {\n            if (cols.has(c) || d1.has(r + c) || d2.has(r - c)) continue;\n            cols.add(c); d1.add(r + c); d2.add(r - c);\n            board[r][c] = 'Q';\n            backtrack(r + 1);\n            cols.delete(c); d1.delete(r + c); d2.delete(r - c);\n            board[r][c] = '.';\n        }\n    }\n    backtrack(0);\n    return res;\n}"
    },
    "notes": "Diagonal indexing trick: for any cell (r, c), `r + c` is constant along anti-diagonals, and `r - c` is constant along main diagonals!"
  },
  {
    "id": "rec_6",
    "section": "recursion-backtracking",
    "order": 6,
    "title": "Rat in a Maze",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "Matrix Traversal",
      "Lexicographical Order"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Samsung",
      "Paytm"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
    "videoUrl": "https://www.youtube.com/watch?v=bLGZhJlt4y0",
    "visualizationType": "grid",
    "description": "Consider a rat placed at `(0, 0)` in a square matrix `m` of order `n x n`. It has to reach destination `(n - 1, n - 1)`. Value 0 represents a blocked cell and 1 represents an open cell. Find all possible paths that the rat can take in alphabetical order of directions: 'D' (down), 'L' (left), 'R' (right), 'U' (up).",
    "examples": [
      {
        "input": "n = 4, m = [[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]]",
        "output": "[\"DDRDRR\", \"DRDDRR\"]",
        "explanation": "Two paths from top-left to bottom-right in lexicographical order."
      },
      {
        "input": "n = 2, m = [[1, 0], [1, 0]]",
        "output": "[]",
        "explanation": "Destination cell (1, 1) is 0 (blocked)."
      }
    ],
    "bruteForce": {
      "approach": "Explore paths naively, potentially entering infinite loops without visited tracking.",
      "timeComplexity": "Exponential",
      "spaceComplexity": "O(n^2)"
    },
    "optimized": {
      "approach": "Explore in exact alphabetical order: Down (r+1, c), Left (r, c-1), Right (r, c+1), Up (r-1, c). Mark visited cell as 0 (or use visited boolean table) and backtrack after recursion completes.",
      "timeComplexity": "O(4^(n^2)) worst case",
      "spaceComplexity": "O(n * n) recursion stack"
    },
    "solutions": {
      "cpp": "void solve(int r, int c, vector<vector<int>>& m, int n, string path, vector<string>& res, vector<vector<bool>>& vis) {\n    if (r == n - 1 && c == n - 1) {\n        res.push_back(path);\n        return;\n    }\n    string dir = \"DLRU\";\n    int dr[] = {1, 0, 0, -1};\n    int dc[] = {0, -1, 1, 0};\n    for (int i = 0; i < 4; i++) {\n        int nr = r + dr[i], nc = c + dc[i];\n        if (nr >= 0 && nc >= 0 && nr < n && nc < n && !vis[nr][nc] && m[nr][nc] == 1) {\n            vis[r][c] = true;\n            solve(nr, nc, m, n, path + dir[i], res, vis);\n            vis[r][c] = false; // backtrack\n        }\n    }\n}\nvector<string> findPath(vector<vector<int>>& m, int n) {\n    vector<string> res;\n    if (m[0][0] == 0 || m[n - 1][n - 1] == 0) return res;\n    vector<vector<bool>> vis(n, vector<bool>(n, false));\n    solve(0, 0, m, n, \"\", res, vis);\n    return res;\n}",
      "java": "public ArrayList<String> findPath(int[][] m, int n) {\n    ArrayList<String> res = new ArrayList<>();\n    if (m[0][0] == 0 || m[n - 1][n - 1] == 0) return res;\n    boolean[][] vis = new boolean[n][n];\n    solve(0, 0, m, n, \"\", res, vis);\n    return res;\n}\nprivate void solve(int r, int c, int[][] m, int n, String path, ArrayList<String> res, boolean[][] vis) {\n    if (r == n - 1 && c == n - 1) {\n        res.add(path);\n        return;\n    }\n    int[] dr = {1, 0, 0, -1};\n    int[] dc = {0, -1, 1, 0};\n    char[] dir = {'D', 'L', 'R', 'U'};\n    vis[r][c] = true;\n    for (int i = 0; i < 4; i++) {\n        int nr = r + dr[i], nc = c + dc[i];\n        if (nr >= 0 && nc >= 0 && nr < n && nc < n && !vis[nr][nc] && m[nr][nc] == 1) {\n            solve(nr, nc, m, n, path + dir[i], res, vis);\n        }\n    }\n    vis[r][c] = false;\n}",
      "python": "def findPath(m, n):\n    res = []\n    if m[0][0] == 0 or m[n - 1][n - 1] == 0: return res\n    vis = [[False] * n for _ in range(n)]\n    \n    def backtrack(r, c, path):\n        if r == n - 1 and c == n - 1:\n            res.append(path)\n            return\n        vis[r][c] = True\n        for move, dr, dc in [('D', 1, 0), ('L', 0, -1), ('R', 0, 1), ('U', -1, 0)]:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < n and 0 <= nc < n and not vis[nr][nc] and m[nr][nc] == 1:\n                backtrack(nr, nc, path + move)\n        vis[r][c] = False\n        \n    backtrack(0, 0, \"\")\n    return res",
      "javascript": "function findPath(m, n) {\n    const res = [];\n    if (m[0][0] === 0 || m[n - 1][n - 1] === 0) return res;\n    const vis = Array.from({ length: n }, () => new Array(n).fill(false));\n    \n    function backtrack(r, c, path) {\n        if (r === n - 1 && c === n - 1) {\n            res.push(path);\n            return;\n        }\n        vis[r][c] = true;\n        const moves = [['D', 1, 0], ['L', 0, -1], ['R', 0, 1], ['U', -1, 0]];\n        for (const [dir, dr, dc] of moves) {\n            const nr = r + dr, nc = c + dc;\n            if (nr >= 0 && nc >= 0 && nr < n && nc < n && !vis[nr][nc] && m[nr][nc] === 1) {\n                backtrack(nr, nc, path + dir);\n            }\n        }\n        vis[r][c] = false;\n    }\n    backtrack(0, 0, \"\");\n    return res;\n}"
    },
    "notes": "Exploring strictly in alphabetical order ('D', 'L', 'R', 'U') guarantees the resulting paths are sorted without needing post-sorting!"
  },
  {
    "id": "rec_7",
    "section": "recursion-backtracking",
    "order": 7,
    "title": "Sudoku Solver",
    "difficulty": "Hard",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "Constraint Satisfaction",
      "2D Board"
    ],
    "companies": [
      "Microsoft",
      "Google",
      "Amazon",
      "Uber",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/sudoku-solver/",
    "videoUrl": "https://www.youtube.com/watch?v=FWAIf_EVUKE",
    "visualizationType": "grid",
    "description": "Write a program to solve a Sudoku puzzle by filling the empty cells. A sudoku solution must satisfy all of the following rules: Each of the digits 1-9 must occur exactly once in each row, column, and each of the 9 3x3 sub-boxes of the grid. Empty cells are indicated by `'.'`. Return true once the board is fully solved.",
    "examples": [
      {
        "input": "9x9 board with standard Sudoku clues",
        "output": "Fully solved 9x9 board",
        "explanation": "Each row, col, and 3x3 block contains digits 1-9."
      },
      {
        "input": "Empty cell '.' at (0, 2)",
        "output": "Filled with valid digit satisfying row, col, block constraints",
        "explanation": "Constraint checking eliminates illegal values immediately."
      }
    ],
    "bruteForce": {
      "approach": "Try all 9^81 combinations of digits across the grid.",
      "timeComplexity": "O(9^81)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "approach": "Backtracking: Find the next empty cell `(r, c)`. Try digits `'1'` through `'9'`. If `isValid(board, r, c, d)` holds, place `d` and recursively solve. If recursion returns true, propagate success; otherwise reset cell to `'.'` and backtrack.",
      "timeComplexity": "O(9^m) where m is number of empty cells",
      "spaceComplexity": "O(81) = O(1) recursion depth"
    },
    "solutions": {
      "cpp": "bool isValid(vector<vector<char>>& board, int r, int c, char ch) {\n    for (int i = 0; i < 9; i++) {\n        if (board[r][i] == ch) return false;\n        if (board[i][c] == ch) return false;\n        if (board[3 * (r / 3) + i / 3][3 * (c / 3) + i % 3] == ch) return false;\n    }\n    return true;\n}\nbool solve(vector<vector<char>>& board) {\n    for (int r = 0; r < 9; r++) {\n        for (int c = 0; c < 9; c++) {\n            if (board[r][c] == '.') {\n                for (char ch = '1'; ch <= '9'; ch++) {\n                    if (isValid(board, r, c, ch)) {\n                        board[r][c] = ch;\n                        if (solve(board)) return true;\n                        board[r][c] = '.'; // backtrack\n                    }\n                }\n                return false;\n            }\n        }\n    }\n    return true;\n}\nvoid solveSudoku(vector<vector<char>>& board) {\n    solve(board);\n}",
      "java": "public void solveSudoku(char[][] board) {\n    solve(board);\n}\nprivate boolean solve(char[][] board) {\n    for (int r = 0; r < 9; r++) {\n        for (int c = 0; c < 9; c++) {\n            if (board[r][c] == '.') {\n                for (char ch = '1'; ch <= '9'; ch++) {\n                    if (isValid(board, r, c, ch)) {\n                        board[r][c] = ch;\n                        if (solve(board)) return true;\n                        board[r][c] = '.';\n                    }\n                }\n                return false;\n            }\n        }\n    }\n    return true;\n}\nprivate boolean isValid(char[][] board, int r, int c, char ch) {\n    for (int i = 0; i < 9; i++) {\n        if (board[r][i] == ch) return false;\n        if (board[i][c] == ch) return false;\n        if (board[3 * (r / 3) + i / 3][3 * (c / 3) + i % 3] == ch) return false;\n    }\n    return true;\n}",
      "python": "def solveSudoku(board):\n    def isValid(r, c, ch):\n        for i in range(9):\n            if board[r][i] == ch or board[i][c] == ch: return False\n            if board[3 * (r // 3) + i // 3][3 * (c // 3) + i % 3] == ch: return False\n        return True\n        \n    def solve():\n        for r in range(9):\n            for c in range(9):\n                if board[r][c] == '.':\n                    for d in map(str, range(1, 10)):\n                        if isValid(r, c, d):\n                            board[r][c] = d\n                            if solve(): return True\n                            board[r][c] = '.'\n                    return False\n        return True\n    solve()",
      "javascript": "function solveSudoku(board) {\n    function isValid(r, c, ch) {\n        for (let i = 0; i < 9; i++) {\n            if (board[r][i] === ch || board[i][c] === ch) return false;\n            const subRow = 3 * Math.floor(r / 3) + Math.floor(i / 3);\n            const subCol = 3 * Math.floor(c / 3) + (i % 3);\n            if (board[subRow][subCol] === ch) return false;\n        }\n        return true;\n    }\n    function solve() {\n        for (let r = 0; r < 9; r++) {\n            for (let c = 0; c < 9; c++) {\n                if (board[r][c] === '.') {\n                    for (let d = 1; d <= 9; d++) {\n                        const ch = String(d);\n                        if (isValid(r, c, ch)) {\n                            board[r][c] = ch;\n                            if (solve()) return true;\n                            board[r][c] = '.';\n                        }\n                    }\n                    return false;\n                }\n            }\n        }\n        return true;\n    }\n    solve();\n}"
    },
    "notes": "Formula for the 3x3 block: row starts at `3 * (r / 3)` and col starts at `3 * (c / 3)`. Cell `i` within block is at row `rowStart + i / 3` and col `colStart + i % 3`."
  },
  {
    "id": "rec_8",
    "section": "recursion-backtracking",
    "order": 8,
    "title": "Word Search in a 2D Grid",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "Matrix DFS",
      "Pruning"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Bloomberg",
      "Snapchat"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/word-search/",
    "videoUrl": "https://www.youtube.com/watch?v=pfiQ_PS1g8E",
    "visualizationType": "grid",
    "description": "Given an `m x n` grid of characters `board` and a string `word`, return `true` if `word` exists in the grid. The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.",
    "examples": [
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"",
        "output": "true",
        "explanation": "Word formed along path (0,0)->(0,1)->(0,2)->(1,2)->(2,2)->(2,1)."
      },
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"SEE\"",
        "output": "true",
        "explanation": "Path (1,3)->(2,3)->(2,2)."
      }
    ],
    "bruteForce": {
      "approach": "Explore every path of length equal to word length from every cell.",
      "timeComplexity": "O(M * N * 4^L)",
      "spaceComplexity": "O(L)"
    },
    "optimized": {
      "approach": "Iterate over every cell `(r, c)`. If `board[r][c] == word[0]`, launch DFS backtracking. Temporarily mark `board[r][c] = '#'` to prevent reusing, explore 4 neighbors for `word[k + 1]`, and restore character on return.",
      "timeComplexity": "O(M * N * 3^L) where L is word length",
      "spaceComplexity": "O(L) recursion stack"
    },
    "solutions": {
      "cpp": "bool dfs(vector<vector<char>>& board, string& word, int r, int c, int k) {\n    if (k == word.length()) return true;\n    if (r < 0 || c < 0 || r >= board.size() || c >= board[0].size() || board[r][c] != word[k]) return false;\n    char temp = board[r][c];\n    board[r][c] = '#'; // Mark visited\n    bool found = dfs(board, word, r + 1, c, k + 1) ||\n                 dfs(board, word, r - 1, c, k + 1) ||\n                 dfs(board, word, r, c + 1, k + 1) ||\n                 dfs(board, word, r, c - 1, k + 1);\n    board[r][c] = temp; // Backtrack\n    return found;\n}\nbool exist(vector<vector<char>>& board, string word) {\n    for (int r = 0; r < board.size(); r++) {\n        for (int c = 0; c < board[0].size(); c++) {\n            if (dfs(board, word, r, c, 0)) return true;\n        }\n    }\n    return false;\n}",
      "java": "public boolean exist(char[][] board, String word) {\n    for (int r = 0; r < board.length; r++) {\n        for (int c = 0; c < board[0].length; c++) {\n            if (dfs(board, word, r, c, 0)) return true;\n        }\n    }\n    return false;\n}\nprivate boolean dfs(char[][] board, String word, int r, int c, int k) {\n    if (k == word.length()) return true;\n    if (r < 0 || c < 0 || r >= board.length || c >= board[0].length || board[r][c] != word.charAt(k)) return false;\n    char temp = board[r][c];\n    board[r][c] = '#';\n    boolean found = dfs(board, word, r + 1, c, k + 1) ||\n                    dfs(board, word, r - 1, c, k + 1) ||\n                    dfs(board, word, r, c + 1, k + 1) ||\n                    dfs(board, word, r, c - 1, k + 1);\n    board[r][c] = temp;\n    return found;\n}",
      "python": "def exist(board, word):\n    m, n = len(board), len(board[0])\n    def dfs(r, c, k):\n        if k == len(word): return True\n        if r < 0 or c < 0 or r >= m or c >= n or board[r][c] != word[k]:\n            return False\n        temp = board[r][c]\n        board[r][c] = \"#\"\n        found = (dfs(r + 1, c, k + 1) or\n                 dfs(r - 1, c, k + 1) or\n                 dfs(r, c + 1, k + 1) or\n                 dfs(r, c - 1, k + 1))\n        board[r][c] = temp\n        return found\n        \n    for r in range(m):\n        for c in range(n):\n            if dfs(r, c, 0): return True\n    return False",
      "javascript": "function exist(board, word) {\n    const m = board.length, n = board[0].length;\n    function dfs(r, c, k) {\n        if (k === word.length) return true;\n        if (r < 0 || c < 0 || r >= m || c >= n || board[r][c] !== word[k]) return false;\n        const temp = board[r][c];\n        board[r][c] = '#';\n        const found = dfs(r + 1, c, k + 1) ||\n                      dfs(r - 1, c, k + 1) ||\n                      dfs(r, c + 1, k + 1) ||\n                      dfs(r, c - 1, k + 1);\n        board[r][c] = temp;\n        return found;\n    }\n    for (let r = 0; r < m; r++) {\n        for (let c = 0; c < n; c++) {\n            if (dfs(r, c, 0)) return true;\n        }\n    }\n    return false;\n}"
    },
    "notes": "Mutating the board in-place with '#' avoids allocating a separate O(M*N) visited array."
  },
  {
    "id": "rec_9",
    "section": "recursion-backtracking",
    "order": 9,
    "title": "Palindrome Partitioning",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "String Partitioning",
      "Palindrome"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Meta",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-partitioning/",
    "videoUrl": "https://www.youtube.com/watch?v=3jvWodd7ht0",
    "visualizationType": "tree",
    "description": "Given a string `s`, partition `s` such that every substring of the partition is a palindrome. Return all possible palindrome partitionings of `s`.",
    "examples": [
      {
        "input": "s = \"aab\"",
        "output": "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]",
        "explanation": "\"a\", \"a\", \"b\" are palindromes; \"aa\" and \"b\" are also palindromes."
      },
      {
        "input": "s = \"a\"",
        "output": "[[\"a\"]]",
        "explanation": "Single character is always a palindrome."
      }
    ],
    "bruteForce": {
      "approach": "Generate all 2^(N-1) partitions and check if all parts are palindromes.",
      "timeComplexity": "O(2^N * N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Backtracking: from index `start`, loop `end` from `start` to `n - 1`. If `s[start...end]` is a palindrome, add it to `curr` and recurse for `end + 1`. Backtrack by popping.",
      "timeComplexity": "O(N * 2^N)",
      "spaceComplexity": "O(N) recursion stack"
    },
    "solutions": {
      "cpp": "bool isPal(string& s, int l, int r) {\n    while (l < r) {\n        if (s[l++] != s[r--]) return false;\n    }\n    return true;\n}\nvoid backtrack(int start, string& s, vector<string>& curr, vector<vector<string>>& res) {\n    if (start == s.length()) {\n        res.push_back(curr);\n        return;\n    }\n    for (int end = start; end < s.length(); end++) {\n        if (isPal(s, start, end)) {\n            curr.push_back(s.substr(start, end - start + 1));\n            backtrack(end + 1, s, curr, res);\n            curr.pop_back();\n        }\n    }\n}\nvector<vector<string>> partition(string s) {\n    vector<vector<string>> res;\n    vector<string> curr;\n    backtrack(0, s, curr, res);\n    return res;\n}",
      "java": "public List<List<String>> partition(String s) {\n    List<List<String>> res = new ArrayList<>();\n    backtrack(0, s, new ArrayList<>(), res);\n    return res;\n}\nprivate void backtrack(int start, String s, List<String> curr, List<List<String>> res) {\n    if (start == s.length()) {\n        res.add(new ArrayList<>(curr));\n        return;\n    }\n    for (int end = start; end < s.length(); end++) {\n        if (isPal(s, start, end)) {\n            curr.add(s.substring(start, end + 1));\n            backtrack(end + 1, s, curr, res);\n            curr.remove(curr.size() - 1);\n        }\n    }\n}\nprivate boolean isPal(String s, int l, int r) {\n    while (l < r) {\n        if (s.charAt(l++) != s.charAt(r--)) return false;\n    }\n    return true;\n}",
      "python": "def partition(s):\n    res = []\n    def isPal(sub):\n        return sub == sub[::-1]\n        \n    def backtrack(start, curr):\n        if start == len(s):\n            res.append(list(curr))\n            return\n        for end in range(start, len(s)):\n            piece = s[start:end + 1]\n            if isPal(piece):\n                curr.append(piece)\n                backtrack(end + 1, curr)\n                curr.pop()\n    backtrack(0, [])\n    return res",
      "javascript": "function partition(s) {\n    const res = [];\n    function isPal(str, l, r) {\n        while (l < r) {\n            if (str[l++] !== str[r--]) return false;\n        }\n        return true;\n    }\n    function backtrack(start, curr) {\n        if (start === s.length) {\n            res.push([...curr]);\n            return;\n        }\n        for (let end = start; end < s.length; end++) {\n            if (isPal(s, start, end)) {\n                curr.push(s.substring(start, end + 1));\n                backtrack(end + 1, curr);\n                curr.pop();\n            }\n        }\n    }\n    backtrack(0, []);\n    return res;\n}"
    },
    "notes": "A dynamic programming table `isPal[i][j]` can precompute all palindrome substrings in O(N^2) time to optimize inner checks from O(N) to O(1)."
  },
  {
    "id": "rec_10",
    "section": "recursion-backtracking",
    "order": 10,
    "title": "Letter Combinations of a Phone Number",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Backtracking",
      "Cartesian Product",
      "Keypad Mapping"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Meta",
      "Uber"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    "videoUrl": "https://www.youtube.com/watch?v=0snEunUacZY",
    "visualizationType": "tree",
    "description": "Given a string containing digits from `2-9` inclusive, return all possible letter combinations that the number could represent. Return the answer in any order. A mapping of digits to letters (just like on the telephone buttons) is given: 2: \"abc\", 3: \"def\", 4: \"ghi\", 5: \"jkl\", 6: \"mno\", 7: \"pqrs\", 8: \"tuv\", 9: \"wxyz\".",
    "examples": [
      {
        "input": "digits = \"23\"",
        "output": "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]",
        "explanation": "All combinations of 'abc' and 'def'."
      },
      {
        "input": "digits = \"\"",
        "output": "[]",
        "explanation": "Empty input yields empty array."
      }
    ],
    "bruteForce": {
      "approach": "Nested loops for fixed length inputs.",
      "timeComplexity": "O(4^N * N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Backtracking recursion: at index `idx`, retrieve string of characters mapped to `digits[idx]`. Iterate over each character, append to `curr`, recurse for `idx + 1`, and pop character upon return.",
      "timeComplexity": "O(4^N * N)",
      "spaceComplexity": "O(N) recursion stack"
    },
    "solutions": {
      "cpp": "vector<string> mapping = {\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\nvoid backtrack(int idx, string& digits, string& curr, vector<string>& res) {\n    if (idx == digits.length()) {\n        res.push_back(curr);\n        return;\n    }\n    string letters = mapping[digits[idx] - '0'];\n    for (char c : letters) {\n        curr.push_back(c);\n        backtrack(idx + 1, digits, curr, res);\n        curr.pop_back();\n    }\n}\nvector<string> letterCombinations(string digits) {\n    vector<string> res;\n    if (digits.empty()) return res;\n    string curr = \"\";\n    backtrack(0, digits, curr, res);\n    return res;\n}",
      "java": "public List<String> letterCombinations(String digits) {\n    List<String> res = new ArrayList<>();\n    if (digits == null || digits.length() == 0) return res;\n    String[] mapping = {\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\n    backtrack(0, digits, new StringBuilder(), res, mapping);\n    return res;\n}\nprivate void backtrack(int idx, String digits, StringBuilder sb, List<String> res, String[] map) {\n    if (idx == digits.length()) {\n        res.add(sb.toString());\n        return;\n    }\n    String letters = map[digits.charAt(idx) - '0'];\n    for (int i = 0; i < letters.length(); i++) {\n        sb.append(letters.charAt(i));\n        backtrack(idx + 1, digits, sb, res, map);\n        sb.deleteCharAt(sb.length() - 1);\n    }\n}",
      "python": "def letterCombinations(digits):\n    if not digits: return []\n    phone = {\n        '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',\n        '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'\n    }\n    res = []\n    def backtrack(idx, curr):\n        if idx == len(digits):\n            res.append(\"\".join(curr))\n            return\n        for char in phone[digits[idx]]:\n            curr.append(char)\n            backtrack(idx + 1, curr)\n            curr.pop()\n    backtrack(0, [])\n    return res",
      "javascript": "function letterCombinations(digits) {\n    if (!digits || digits.length === 0) return [];\n    const map = [\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"];\n    const res = [];\n    function backtrack(idx, curr) {\n        if (idx === digits.length) {\n            res.push(curr);\n            return;\n        }\n        const letters = map[Number(digits[idx])];\n        for (const ch of letters) {\n            backtrack(idx + 1, curr + ch);\n        }\n    }\n    backtrack(0, \"\");\n    return res;\n}"
    },
    "notes": "Maximum length of input digits is typically small (<= 4). Total combinations does not exceed 4^4 = 256."
  }
];

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.RECURSION_PROBLEMS = RECURSION_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.RECURSION_PROBLEMS = RECURSION_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { RECURSION_PROBLEMS };
}
