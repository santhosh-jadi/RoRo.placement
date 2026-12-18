/**
 * Placement Preparation - Dynamic Programming (15 Questions)
 * Curated from "DSA Placement Preparation - Very Important Question Bank for Coding Interviews"
 */

const DP_PROBLEMS = [
  {
    "id": "dp_1",
    "section": "dynamic-programming",
    "order": 1,
    "title": "Fibonacci Number (Memoization & Tabulation)",
    "difficulty": "Easy",
    "priority": "★★★",
    "patterns": [
      "1D DP",
      "Memoization",
      "Space Optimization"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "TCS",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/fibonacci-number/",
    "videoUrl": "https://www.youtube.com/watch?v=tyB0ztf0DNY",
    "visualizationType": "tree",
    "description": "The Fibonacci numbers, commonly denoted `F(n)` form a sequence such that each number is the sum of the two preceding ones, starting from 0 and 1. Compute `F(n)` using Memoization (Top-down), Tabulation (Bottom-up), and Space-Optimized O(1) state variables.",
    "examples": [
      {
        "input": "n = 4",
        "output": "3",
        "explanation": "F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3."
      },
      {
        "input": "n = 2",
        "output": "1",
        "explanation": "F(2) = F(1) + F(0) = 1 + 0 = 1."
      }
    ],
    "bruteForce": {
      "approach": "Naive recursion: F(n) = F(n - 1) + F(n - 2). Overlapping subproblems cause exponential branching.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(N) call stack"
    },
    "optimized": {
      "approach": "Keep only the previous two computed values `prev2` and `prev1`. Update `curr = prev1 + prev2` at each step.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "solutions": {
      "cpp": "int fib(int n) {\n    if (n <= 1) return n;\n    int prev2 = 0, prev1 = 1;\n    for (int i = 2; i <= n; i++) {\n        int curr = prev1 + prev2;\n        prev2 = prev1;\n        prev1 = curr;\n    }\n    return prev1;\n}",
      "java": "public int fib(int n) {\n    if (n <= 1) return n;\n    int prev2 = 0, prev1 = 1;\n    for (int i = 2; i <= n; i++) {\n        int curr = prev1 + prev2;\n        prev2 = prev1;\n        prev1 = curr;\n    }\n    return prev1;\n}",
      "python": "def fib(n):\n    if n <= 1: return n\n    prev2, prev1 = 0, 1\n    for _ in range(2, n + 1):\n        prev2, prev1 = prev1, prev1 + prev2\n    return prev1",
      "javascript": "function fib(n) {\n    if (n <= 1) return n;\n    let prev2 = 0, prev1 = 1;\n    for (let i = 2; i <= n; i++) {\n        const curr = prev1 + prev2;\n        prev2 = prev1;\n        prev1 = curr;\n    }\n    return prev1;\n}"
    },
    "notes": "Matrix exponentiation can calculate F(n) in O(log N) time using [[1, 1], [1, 0]]^(n - 1)."
  },
  {
    "id": "dp_2",
    "section": "dynamic-programming",
    "order": 2,
    "title": "Climbing Stairs",
    "difficulty": "Easy",
    "priority": "★★★",
    "patterns": [
      "1D DP",
      "Counting Paths",
      "Fibonacci Recurrence"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/climbing-stairs/",
    "videoUrl": "https://www.youtube.com/watch?v=Y0lT9Fck7qI",
    "visualizationType": "tree",
    "description": "You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    "examples": [
      {
        "input": "n = 3",
        "output": "3",
        "explanation": "1. 1+1+1 step\\n2. 1+2 steps\\n3. 2+1 steps."
      },
      {
        "input": "n = 2",
        "output": "2",
        "explanation": "1. 1+1 step\\n2. 2 steps."
      }
    ],
    "bruteForce": {
      "approach": "Recursive branches: ways(n) = ways(n - 1) + ways(n - 2).",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "State definition: `dp[i]` = number of distinct ways to reach step `i`. Recurrence: `dp[i] = dp[i - 1] + dp[i - 2]`. Space optimized to two variables.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "solutions": {
      "cpp": "int climbStairs(int n) {\n    if (n <= 2) return n;\n    int a = 1, b = 2;\n    for (int i = 3; i <= n; i++) {\n        int c = a + b;\n        a = b;\n        b = c;\n    }\n    return b;\n}",
      "java": "public int climbStairs(int n) {\n    if (n <= 2) return n;\n    int a = 1, b = 2;\n    for (int i = 3; i <= n; i++) {\n        int c = a + b;\n        a = b;\n        b = c;\n    }\n    return b;\n}",
      "python": "def climbStairs(n):\n    if n <= 2: return n\n    a, b = 1, 2\n    for _ in range(3, n + 1):\n        a, b = b, a + b\n    return b",
      "javascript": "function climbStairs(n) {\n    if (n <= 2) return n;\n    let a = 1, b = 2;\n    for (let i = 3; i <= n; i++) {\n        const c = a + b;\n        a = b;\n        b = c;\n    }\n    return b;\n}"
    },
    "notes": "If you could climb up to k steps instead of 2, the recurrence becomes dp[i] = sum_{j=1}^k dp[i - j], solvable in O(N*k) or O(N) using sliding window sum."
  },
  {
    "id": "dp_3",
    "section": "dynamic-programming",
    "order": 3,
    "title": "House Robber Problem",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "1D DP",
      "Non-Adjacent Elements",
      "Decision State"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Meta",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/house-robber/",
    "videoUrl": "https://www.youtube.com/watch?v=73r3KWiEvyk",
    "visualizationType": "array",
    "description": "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. Adjacent houses have security systems connected, and it will automatically contact the police if two adjacent houses were broken into on the same night. Return the maximum amount of money you can rob tonight without alerting the police.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "4",
        "explanation": "Rob house 1 (money = 1) and house 3 (money = 3). Total = 1 + 3 = 4."
      },
      {
        "input": "nums = [2,7,9,3,1]",
        "output": "12",
        "explanation": "Rob house 1 (2), house 3 (9), and house 5 (1). Total = 2 + 9 + 1 = 12."
      }
    ],
    "bruteForce": {
      "approach": "Try all 2^N subsets of non-adjacent indices.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "State: `dp[i]` is max loot robbing houses up to index `i`. Recurrence: `dp[i] = max(dp[i - 1], nums[i] + dp[i - 2])` (skip current house vs rob current house + loot up to house i - 2). Maintain only two variables.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "solutions": {
      "cpp": "int rob(vector<int>& nums) {\n    int rob1 = 0, rob2 = 0;\n    for (int n : nums) {\n        int temp = max(n + rob1, rob2);\n        rob1 = rob2;\n        rob2 = temp;\n    }\n    return rob2;\n}",
      "java": "public int rob(int[] nums) {\n    int rob1 = 0, rob2 = 0;\n    for (int n : nums) {\n        int temp = Math.max(n + rob1, rob2);\n        rob1 = rob2;\n        rob2 = temp;\n    }\n    return rob2;\n}",
      "python": "def rob(nums):\n    rob1 = rob2 = 0\n    for n in nums:\n        rob1, rob2 = rob2, max(n + rob1, rob2)\n    return rob2",
      "javascript": "function rob(nums) {\n    let rob1 = 0, rob2 = 0;\n    for (const n of nums) {\n        const temp = Math.max(n + rob1, rob2);\n        rob1 = rob2;\n        rob2 = temp;\n    }\n    return rob2;\n}"
    },
    "notes": "For House Robber II (houses arranged in a circle), take max(rob(nums[0...n-2]), rob(nums[1...n-1]))."
  },
  {
    "id": "dp_4",
    "section": "dynamic-programming",
    "order": 4,
    "title": "0/1 Knapsack Problem",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "0/1 Knapsack",
      "Bounded Choice",
      "2D to 1D DP"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Flipkart",
      "Directi"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
    "videoUrl": "https://www.youtube.com/watch?v=GqOmJHQvEbA",
    "visualizationType": "grid",
    "description": "Given weights `wt` and values `val` of `N` items, put these items in a knapsack of capacity `W` to get the maximum total value in the knapsack. Note that each item can either be picked once or not picked at all (0-1 property).",
    "examples": [
      {
        "input": "W = 4, val = [1, 2, 3], wt = [4, 5, 1]",
        "output": "3",
        "explanation": "Pick item 3 of weight 1 and value 3."
      },
      {
        "input": "W = 3, val = [1, 2, 3], wt = [4, 5, 6]",
        "output": "0",
        "explanation": "All item weights exceed knapsack capacity W = 3."
      }
    ],
    "bruteForce": {
      "approach": "Test all 2^N subsets of items.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "State: `dp[w]` is max value achievable with capacity `w`. Outer loop over items. Inner loop over capacity `w` backwards from `W` down to `wt[i]` (running backwards prevents reusing the same item in the same step).",
      "timeComplexity": "O(N * W)",
      "spaceComplexity": "O(W) 1D array"
    },
    "solutions": {
      "cpp": "int knapSack(int W, int wt[], int val[], int n) {\n    vector<int> dp(W + 1, 0);\n    for (int i = 0; i < n; i++) {\n        for (int w = W; w >= wt[i]; w--) {\n            dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);\n        }\n    }\n    return dp[W];\n}",
      "java": "public static int knapSack(int W, int wt[], int val[], int n) {\n    int[] dp = new int[W + 1];\n    for (int i = 0; i < n; i++) {\n        for (int w = W; w >= wt[i]; w--) {\n            dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);\n        }\n    }\n    return dp[W];\n}",
      "python": "def knapSack(W, wt, val, n):\n    dp = [0] * (W + 1)\n    for i in range(n):\n        for w in range(W, wt[i] - 1, -1):\n            dp[w] = max(dp[w], val[i] + dp[w - wt[i]])\n    return dp[W]",
      "javascript": "function knapSack(W, wt, val, n) {\n    const dp = new Array(W + 1).fill(0);\n    for (let i = 0; i < n; i++) {\n        for (let w = W; w >= wt[i]; w--) {\n            dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);\n        }\n    }\n    return dp[W];\n}"
    },
    "notes": "Why iterate backwards from W to wt[i]? Because dp[w - wt[i]] refers to states from the previous item iteration. Forward iteration would allow an item to be taken multiple times (unbounded knapsack)!"
  },
  {
    "id": "dp_5",
    "section": "dynamic-programming",
    "order": 5,
    "title": "Unbounded Knapsack Problem",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Unbounded Knapsack",
      "Infinite Supply",
      "Forward Iteration"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/knapsack-with-duplicate-items4201/1",
    "videoUrl": "https://www.youtube.com/watch?v=jgps7MXtKRQ",
    "visualizationType": "grid",
    "description": "Given a set of `N` items, each with a weight and a value, represented by the array `wt` and `val` respectively, and a knapsack with weight limit `W`. Find the maximum value we can obtain. Unlike 0/1 Knapsack, you can take any item an unlimited number of times.",
    "examples": [
      {
        "input": "N = 2, W = 3, val = [1, 1], wt = [2, 1]",
        "output": "3",
        "explanation": "Pick item 2 three times: total weight = 3, total value = 3."
      },
      {
        "input": "N = 4, W = 8, val = [1, 4, 5, 7], wt = [1, 3, 4, 5]",
        "output": "11",
        "explanation": "Pick items greedily with replacement to maximize value."
      }
    ],
    "bruteForce": {
      "approach": "Recursive branches allowing unlimited reuse.",
      "timeComplexity": "Exponential",
      "spaceComplexity": "O(W)"
    },
    "optimized": {
      "approach": "State: `dp[w]` is max value with weight `w`. Iterate capacity `w` forward from `wt[i]` to `W`. Forward iteration naturally reuses current item multiple times!",
      "timeComplexity": "O(N * W)",
      "spaceComplexity": "O(W)"
    },
    "solutions": {
      "cpp": "int knapSack(int N, int W, int val[], int wt[]) {\n    vector<int> dp(W + 1, 0);\n    for (int i = 0; i < N; i++) {\n        for (int w = wt[i]; w <= W; w++) {\n            dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);\n        }\n    }\n    return dp[W];\n}",
      "java": "public static int knapSack(int N, int W, int val[], int wt[]) {\n    int[] dp = new int[W + 1];\n    for (int i = 0; i < N; i++) {\n        for (int w = wt[i]; w <= W; w++) {\n            dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);\n        }\n    }\n    return dp[W];\n}",
      "python": "def knapSack(N, W, val, wt):\n    dp = [0] * (W + 1)\n    for i in range(N):\n        for w in range(wt[i], W + 1):\n            dp[w] = max(dp[w], val[i] + dp[w - wt[i]])\n    return dp[W]",
      "javascript": "function knapSack(N, W, val, wt) {\n    const dp = new Array(W + 1).fill(0);\n    for (let i = 0; i < N; i++) {\n        for (let w = wt[i]; w <= W; w++) {\n            dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);\n        }\n    }\n    return dp[W];\n}"
    },
    "notes": "Notice the only syntactic difference between 0/1 Knapsack and Unbounded Knapsack in 1D DP is the direction of the inner loop (backward vs forward)!"
  },
  {
    "id": "dp_6",
    "section": "dynamic-programming",
    "order": 6,
    "title": "Coin Change Problem (Minimum coins required)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Unbounded Knapsack",
      "Min-Cost Path",
      "1D DP"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Meta",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/coin-change/",
    "videoUrl": "https://www.youtube.com/watch?v=H9bfqozjoqs",
    "visualizationType": "array",
    "description": "You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1. You may assume that you have an infinite number of each kind of coin.",
    "examples": [
      {
        "input": "coins = [1,2,5], amount = 11",
        "output": "3",
        "explanation": "11 = 5 + 5 + 1 (3 coins)."
      },
      {
        "input": "coins = [2], amount = 3",
        "output": "-1",
        "explanation": "Amount 3 cannot be formed using coin of denomination 2."
      }
    ],
    "bruteForce": {
      "approach": "Try all combinations of coin counts.",
      "timeComplexity": "O(S^n) where S is amount",
      "spaceComplexity": "O(n)"
    },
    "optimized": {
      "approach": "State: `dp[a]` = min coins to form amount `a`. Initialize `dp` array of size `amount + 1` with infinity (amount + 1), and `dp[0] = 0`. For each amount `a` from 1 to `amount`, `dp[a] = min(dp[a], 1 + dp[a - coin])` for each coin `<= a`.",
      "timeComplexity": "O(amount * coins.length)",
      "spaceComplexity": "O(amount)"
    },
    "solutions": {
      "cpp": "int coinChange(vector<int>& coins, int amount) {\n    vector<int> dp(amount + 1, amount + 1);\n    dp[0] = 0;\n    for (int a = 1; a <= amount; a++) {\n        for (int c : coins) {\n            if (a - c >= 0) {\n                dp[a] = min(dp[a], 1 + dp[a - c]);\n            }\n        }\n    }\n    return dp[amount] > amount ? -1 : dp[amount];\n}",
      "java": "public int coinChange(int[] coins, int amount) {\n    int[] dp = new int[amount + 1];\n    Arrays.fill(dp, amount + 1);\n    dp[0] = 0;\n    for (int a = 1; a <= amount; a++) {\n        for (int c : coins) {\n            if (a - c >= 0) {\n                dp[a] = Math.min(dp[a], 1 + dp[a - c]);\n            }\n        }\n    }\n    return dp[amount] > amount ? -1 : dp[amount];\n}",
      "python": "def coinChange(coins, amount):\n    dp = [amount + 1] * (amount + 1)\n    dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if a - c >= 0:\n                dp[a] = min(dp[a], 1 + dp[a - c])\n    return dp[amount] if dp[amount] <= amount else -1",
      "javascript": "function coinChange(coins, amount) {\n    const dp = new Array(amount + 1).fill(amount + 1);\n    dp[0] = 0;\n    for (let a = 1; a <= amount; a++) {\n        for (const c of coins) {\n            if (a - c >= 0) {\n                dp[a] = Math.min(dp[a], 1 + dp[a - c]);\n            }\n        }\n    }\n    return dp[amount] > amount ? -1 : dp[amount];\n}"
    },
    "notes": "Coin Change II asks for the number of distinct ways to make change. In that variant, coins must be the outer loop to avoid counting permutations."
  },
  {
    "id": "dp_7",
    "section": "dynamic-programming",
    "order": 7,
    "title": "Subset Sum Problem",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Subset Sum",
      "0/1 Knapsack Variation",
      "Boolean DP"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Paytm"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1",
    "videoUrl": "https://www.youtube.com/watch?v=s6FhG--P7z0",
    "visualizationType": "grid",
    "description": "Given an array of non-negative integers `arr`, and a value `sum`, determine if there is a subset of the given set with sum equal to given `sum`.",
    "examples": [
      {
        "input": "arr = [3, 34, 4, 12, 5, 2], sum = 9",
        "output": "true",
        "explanation": "Subset (4, 5) or (3, 4, 2) sums to 9."
      },
      {
        "input": "arr = [3, 34, 4, 12, 5, 2], sum = 30",
        "output": "false",
        "explanation": "No subset sums to 30."
      }
    ],
    "bruteForce": {
      "approach": "Check all 2^N subsets.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Boolean array `dp[s]` of size `sum + 1`. `dp[0] = true`. For each number `x` in `arr`, iterate `s` backwards from `sum` down to `x`: `dp[s] = dp[s] || dp[s - x]`.",
      "timeComplexity": "O(N * sum)",
      "spaceComplexity": "O(sum)"
    },
    "solutions": {
      "cpp": "bool isSubsetSum(vector<int> arr, int sum) {\n    vector<bool> dp(sum + 1, false);\n    dp[0] = true;\n    for (int x : arr) {\n        for (int s = sum; s >= x; s--) {\n            dp[s] = dp[s] || dp[s - x];\n        }\n    }\n    return dp[sum];\n}",
      "java": "public static boolean isSubsetSum(int N, int arr[], int sum) {\n    boolean[] dp = new boolean[sum + 1];\n    dp[0] = true;\n    for (int x : arr) {\n        for (int s = sum; s >= x; s--) {\n            dp[s] = dp[s] || dp[s - x];\n        }\n    }\n    return dp[sum];\n}",
      "python": "def isSubsetSum(arr, sum):\n    dp = [False] * (sum + 1)\n    dp[0] = True\n    for x in arr:\n        for s in range(sum, x - 1, -1):\n            dp[s] = dp[s] or dp[s - x]\n    return dp[sum]",
      "javascript": "function isSubsetSum(arr, sum) {\n    const dp = new Array(sum + 1).fill(false);\n    dp[0] = true;\n    for (const x of arr) {\n        for (let s = sum; s >= x; s--) {\n            dp[s] = dp[s] || dp[s - x];\n        }\n    }\n    return dp[sum];\n}"
    },
    "notes": "Subset sum is the mathematical base for Partition Equal Subset, Target Sum, and Minimum Subset Sum Difference."
  },
  {
    "id": "dp_8",
    "section": "dynamic-programming",
    "order": 8,
    "title": "Partition Equal Subset Sum",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Subset Sum",
      "Even Sum Property",
      "0/1 Knapsack"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Meta",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/partition-equal-subset-sum/",
    "videoUrl": "https://www.youtube.com/watch?v=obhWqGm8574",
    "visualizationType": "grid",
    "description": "Given an integer array `nums`, return `true` if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or `false` otherwise.",
    "examples": [
      {
        "input": "nums = [1,5,11,5]",
        "output": "true",
        "explanation": "The array can be partitioned as [1, 5, 5] and [11]."
      },
      {
        "input": "nums = [1,2,3,5]",
        "output": "false",
        "explanation": "Sum is 11 (odd). Cannot partition odd integer sum into two equal integer halves."
      }
    ],
    "bruteForce": {
      "approach": "Exhaustive subset generation.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Calculate `totalSum = sum(nums)`. If `totalSum % 2 != 0`, return `false`. Set `target = totalSum / 2`. Problem reduces directly to Subset Sum for `target`.",
      "timeComplexity": "O(N * target)",
      "spaceComplexity": "O(target)"
    },
    "solutions": {
      "cpp": "bool canPartition(vector<int>& nums) {\n    int total = 0;\n    for (int x : nums) total += x;\n    if (total % 2 != 0) return false;\n    int target = total / 2;\n    vector<bool> dp(target + 1, false);\n    dp[0] = true;\n    for (int x : nums) {\n        for (int s = target; s >= x; s--) {\n            dp[s] = dp[s] || dp[s - x];\n        }\n    }\n    return dp[target];\n}",
      "java": "public boolean canPartition(int[] nums) {\n    int total = 0;\n    for (int x : nums) total += x;\n    if (total % 2 != 0) return false;\n    int target = total / 2;\n    boolean[] dp = new boolean[target + 1];\n    dp[0] = true;\n    for (int x : nums) {\n        for (int s = target; s >= x; s--) {\n            dp[s] = dp[s] || dp[s - x];\n        }\n    }\n    return dp[target];\n}",
      "python": "def canPartition(nums):\n    total = sum(nums)\n    if total % 2 != 0: return False\n    target = total // 2\n    dp = [False] * (target + 1)\n    dp[0] = True\n    for x in nums:\n        for s in range(target, x - 1, -1):\n            dp[s] = dp[s] or dp[s - x]\n    return dp[target]",
      "javascript": "function canPartition(nums) {\n    const total = nums.reduce((a, b) => a + b, 0);\n    if (total % 2 !== 0) return false;\n    const target = total / 2;\n    const dp = new Array(target + 1).fill(false);\n    dp[0] = true;\n    for (const x of nums) {\n        for (let s = target; s >= x; s--) {\n            dp[s] = dp[s] || dp[s - x];\n        }\n    }\n    return dp[target];\n}"
    },
    "notes": "Can also be solved using a Bitset in C++: `bitset<10001> bits(1); for (int n : nums) bits |= bits << n; return bits[target];` - runs at hardware bit-parallel speed!"
  },
  {
    "id": "dp_9",
    "section": "dynamic-programming",
    "order": 9,
    "title": "Longest Common Subsequence (LCS)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "2D DP",
      "String DP",
      "Subsequence"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Meta"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/longest-common-subsequence/",
    "videoUrl": "https://www.youtube.com/watch?v=Ua0GhsJSlWM",
    "visualizationType": "grid",
    "description": "Given two strings `text1` and `text2`, return the length of their longest common subsequence. A subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.",
    "examples": [
      {
        "input": "text1 = \"abcde\", text2 = \"ace\"",
        "output": "3",
        "explanation": "The longest common subsequence is \"ace\" and its length is 3."
      },
      {
        "input": "text1 = \"abc\", text2 = \"abc\"",
        "output": "3",
        "explanation": "Identical strings."
      }
    ],
    "bruteForce": {
      "approach": "Generate all 2^M subsequences of text1 and check if present in text2.",
      "timeComplexity": "O(2^M * N)",
      "spaceComplexity": "O(M)"
    },
    "optimized": {
      "approach": "State: `dp[i][j]` is LCS length of `text1[0...i-1]` and `text2[0...j-1]`. If characters match (`text1[i - 1] == text2[j - 1]`), `dp[i][j] = 1 + dp[i - 1][j - 1]`. Else `dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])`.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N) or O(min(M, N)) with space optimization"
    },
    "solutions": {
      "cpp": "int longestCommonSubsequence(string text1, string text2) {\n    int m = text1.size(), n = text2.size();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (text1[i - 1] == text2[j - 1]) {\n                dp[i][j] = 1 + dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    return dp[m][n];\n}",
      "java": "public int longestCommonSubsequence(String text1, String text2) {\n    int m = text1.length(), n = text2.length();\n    int[][] dp = new int[m + 1][n + 1];\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {\n                dp[i][j] = 1 + dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    return dp[m][n];\n}",
      "python": "def longestCommonSubsequence(text1, text2):\n    m, n = len(text1), len(text2)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if text1[i - 1] == text2[j - 1]:\n                dp[i][j] = 1 + dp[i - 1][j - 1]\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp[m][n]",
      "javascript": "function longestCommonSubsequence(text1, text2) {\n    const m = text1.length, n = text2.length;\n    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));\n    for (let i = 1; i <= m; i++) {\n        for (let j = 1; j <= n; j++) {\n            if (text1[i - 1] === text2[j - 1]) {\n                dp[i][j] = 1 + dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    return dp[m][n];\n}"
    },
    "notes": "LCS is used to compute git diff, file differences, and DNA sequence alignments."
  },
  {
    "id": "dp_10",
    "section": "dynamic-programming",
    "order": 10,
    "title": "Longest Increasing Subsequence (LIS)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "1D DP",
      "Binary Search (Patience Sort)",
      "O(N log N)"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Meta"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/longest-increasing-subsequence/",
    "videoUrl": "https://www.youtube.com/watch?v=cjWnW0hdF1Y",
    "visualizationType": "array",
    "description": "Given an integer array `nums`, return the length of the longest strictly increasing subsequence. Implement both the O(N^2) Dynamic Programming solution and the optimal O(N log N) Binary Search (Patience Sorting) solution.",
    "examples": [
      {
        "input": "nums = [10,9,2,5,3,7,101,18]",
        "output": "4",
        "explanation": "The longest increasing subsequence is [2, 3, 7, 101], therefore the length is 4."
      },
      {
        "input": "nums = [0,1,0,3,2,3]",
        "output": "4",
        "explanation": "[0, 1, 2, 3]."
      }
    ],
    "bruteForce": {
      "approach": "Recursion checking all 2^N subsequences.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Patience Sorting / Binary Search: Maintain an array `tails` where `tails[i]` stores the smallest tail element of all increasing subsequences of length `i + 1`. For each `x` in `nums`, binary search for the first element in `tails >= x`. If found, replace it; else append `x` to `tails`. Result is `tails.length`.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)"
    },
    "solutions": {
      "cpp": "int lengthOfLIS(vector<int>& nums) {\n    vector<int> tails;\n    for (int x : nums) {\n        auto it = lower_bound(tails.begin(), tails.end(), x);\n        if (it == tails.end()) {\n            tails.push_back(x);\n        } else {\n            *it = x;\n        }\n    }\n    return tails.size();\n}",
      "java": "public int lengthOfLIS(int[] nums) {\n    List<Integer> tails = new ArrayList<>();\n    for (int x : nums) {\n        int l = 0, r = tails.size();\n        while (l < r) {\n            int mid = (l + r) / 2;\n            if (tails.get(mid) < x) l = mid + 1;\n            else r = mid;\n        }\n        if (l == tails.size()) tails.add(x);\n        else tails.set(l, x);\n    }\n    return tails.size();\n}",
      "python": "import bisect\n\ndef lengthOfLIS(nums):\n    tails = []\n    for x in nums:\n        idx = bisect.bisect_left(tails, x)\n        if idx == len(tails):\n            tails.append(x)\n        else:\n            tails[idx] = x\n    return len(tails)",
      "javascript": "function lengthOfLIS(nums) {\n    const tails = [];\n    for (const x of nums) {\n        let l = 0, r = tails.length;\n        while (l < r) {\n            const mid = (l + r) >> 1;\n            if (tails[mid] < x) l = mid + 1;\n            else r = mid;\n        }\n        if (l === tails.length) tails.push(x);\n        else tails[l] = x;\n    }\n    return tails.length;\n}"
    },
    "notes": "Note: `tails` does NOT necessarily store the actual LIS itself, but its length is strictly guaranteed to be equal to the length of the LIS."
  },
  {
    "id": "dp_11",
    "section": "dynamic-programming",
    "order": 11,
    "title": "Edit Distance (Levenshtein distance)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "2D DP",
      "String Transformation",
      "Levenshtein Distance"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/edit-distance/",
    "videoUrl": "https://www.youtube.com/watch?v=XYi2-LPrwm4",
    "visualizationType": "grid",
    "description": "Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` to `word2`. You have the following three operations permitted on a word: Insert a character, Delete a character, Replace a character.",
    "examples": [
      {
        "input": "word1 = \"horse\", word2 = \"ros\"",
        "output": "3",
        "explanation": "horse -> rorse (replace 'h' with 'r') -> rose (remove 'r') -> ros (remove 'e')."
      },
      {
        "input": "word1 = \"intention\", word2 = \"execution\"",
        "output": "5",
        "explanation": "5 edit operations."
      }
    ],
    "bruteForce": {
      "approach": "Exhaustively branch on 3 operations at each differing character.",
      "timeComplexity": "O(3^(max(M, N)))",
      "spaceComplexity": "O(M + N)"
    },
    "optimized": {
      "approach": "State: `dp[i][j]` is min edit operations to transform `word1[0...i-1]` into `word2[0...j-1]`. If chars match, `dp[i][j] = dp[i - 1][j - 1]`. Else `dp[i][j] = 1 + min(dp[i - 1][j] (delete), dp[i][j - 1] (insert), dp[i - 1][j - 1] (replace))`.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N)"
    },
    "solutions": {
      "cpp": "int minDistance(string word1, string word2) {\n    int m = word1.size(), n = word2.size();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n    for (int i = 0; i <= m; i++) dp[i][0] = i;\n    for (int j = 0; j <= n; j++) dp[0][j] = j;\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (word1[i - 1] == word2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});\n            }\n        }\n    }\n    return dp[m][n];\n}",
      "java": "public int minDistance(String word1, String word2) {\n    int m = word1.length(), n = word2.length();\n    int[][] dp = new int[m + 1][n + 1];\n    for (int i = 0; i <= m; i++) dp[i][0] = i;\n    for (int j = 0; j <= n; j++) dp[0][j] = j;\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (word1.charAt(i - 1) == word2.charAt(j - 1)) {\n                dp[i][j] = dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n            }\n        }\n    }\n    return dp[m][n];\n}",
      "python": "def minDistance(word1, word2):\n    m, n = len(word1), len(word2)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1): dp[i][0] = i\n    for j in range(n + 1): dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if word1[i - 1] == word2[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\n    return dp[m][n]",
      "javascript": "function minDistance(word1, word2) {\n    const m = word1.length, n = word2.length;\n    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));\n    for (let i = 0; i <= m; i++) dp[i][0] = i;\n    for (let j = 0; j <= n; j++) dp[0][j] = j;\n    for (let i = 1; i <= m; i++) {\n        for (let j = 1; j <= n; j++) {\n            if (word1[i - 1] === word2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);\n            }\n        }\n    }\n    return dp[m][n];\n}"
    },
    "notes": "Base cases: dp[i][0] = i (requires i deletions), dp[0][j] = j (requires j insertions)."
  },
  {
    "id": "dp_12",
    "section": "dynamic-programming",
    "order": 12,
    "title": "Longest Palindromic Subsequence",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "2D DP",
      "Interval DP",
      "LCS on Reverse"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Uber"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/longest-palindromic-subsequence/",
    "videoUrl": "https://www.youtube.com/watch?v=bUr83nptqgM",
    "visualizationType": "grid",
    "description": "Given a string `s`, find the longest palindromic subsequence's length in `s`. A subsequence is a sequence that can be derived from another sequence by deleting some or no elements without changing the order of the remaining elements.",
    "examples": [
      {
        "input": "s = \"bbbab\"",
        "output": "4",
        "explanation": "One possible longest palindromic subsequence is \"bbbb\"."
      },
      {
        "input": "s = \"cbbd\"",
        "output": "2",
        "explanation": "Longest palindromic subsequence is \"bb\"."
      }
    ],
    "bruteForce": {
      "approach": "Generate all 2^N subsequences and check if palindrome.",
      "timeComplexity": "O(2^N * N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Brilliant equivalence: The Longest Palindromic Subsequence of string `s` is simply the Longest Common Subsequence (LCS) between `s` and its reverse `rev(s)`!",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(N^2)"
    },
    "solutions": {
      "cpp": "int longestPalindromeSubseq(string s) {\n    string rev = s;\n    reverse(rev.begin(), rev.end());\n    int n = s.size();\n    vector<vector<int>> dp(n + 1, vector<int>(n + 1, 0));\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (s[i - 1] == rev[j - 1]) {\n                dp[i][j] = 1 + dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    return dp[n][n];\n}",
      "java": "public int longestPalindromeSubseq(String s) {\n    String rev = new StringBuilder(s).reverse().toString();\n    int n = s.length();\n    int[][] dp = new int[n + 1][n + 1];\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (s.charAt(i - 1) == rev.charAt(j - 1)) {\n                dp[i][j] = 1 + dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    return dp[n][n];\n}",
      "python": "def longestPalindromeSubseq(s):\n    rev = s[::-1]\n    n = len(s)\n    dp = [[0] * (n + 1) for _ in range(n + 1)]\n    for i in range(1, n + 1):\n        for j in range(1, n + 1):\n            if s[i - 1] == rev[j - 1]:\n                dp[i][j] = 1 + dp[i - 1][j - 1]\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp[n][n]",
      "javascript": "function longestPalindromeSubseq(s) {\n    const rev = s.split('').reverse().join('');\n    const n = s.length;\n    const dp = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));\n    for (let i = 1; i <= n; i++) {\n        for (let j = 1; j <= n; j++) {\n            if (s[i - 1] === rev[j - 1]) {\n                dp[i][j] = 1 + dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    return dp[n][n];\n}"
    },
    "notes": "Connecting LPS to LCS(s, reverse(s)) saves memorizing an entire new DP recurrence!"
  },
  {
    "id": "dp_13",
    "section": "dynamic-programming",
    "order": 13,
    "title": "Matrix Chain Multiplication (MCM)",
    "difficulty": "Hard",
    "priority": "★★★",
    "patterns": [
      "Matrix Chain Multiplication",
      "Partition DP",
      "Interval DP"
    ],
    "companies": [
      "Microsoft",
      "Amazon",
      "Google",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1",
    "videoUrl": "https://www.youtube.com/watch?v=vRVfmbCFW7Y",
    "visualizationType": "grid",
    "description": "Given a sequence of matrices, find the most efficient way to multiply these matrices together. The problem is not actually to perform the multiplications, but merely to decide in which order to perform the multiplications (parenthesization). Given array `p[]` of dimensions where matrix `i` has dimensions `p[i - 1] x p[i]`.",
    "examples": [
      {
        "input": "p = [40, 20, 30, 10, 30]",
        "output": "26000",
        "explanation": "Optimal parenthesization: (A(BC))D requires 26,000 scalar multiplications."
      },
      {
        "input": "p = [10, 20, 30, 40, 30]",
        "output": "30000",
        "explanation": "Optimal multiplication order computed via interval DP."
      }
    ],
    "bruteForce": {
      "approach": "Parenthesize in all Catalan number C_{n-1} ways.",
      "timeComplexity": "O(4^N / N^(3/2))",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "State: `dp[i][j]` is minimum scalar multiplications to multiply matrices from `i` to `j`. Base case: `dp[i][i] = 0`. For interval length `L` from 2 to `N - 1`: `dp[i][j] = min_{k=i}^{j-1} (dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j])`.",
      "timeComplexity": "O(N^3)",
      "spaceComplexity": "O(N^2)"
    },
    "solutions": {
      "cpp": "int matrixMultiplication(int N, int arr[]) {\n    vector<vector<int>> dp(N, vector<int>(N, 0));\n    for (int len = 2; len < N; len++) {\n        for (int i = 1; i < N - len + 1; i++) {\n            int j = i + len - 1;\n            dp[i][j] = 1e9;\n            for (int k = i; k < j; k++) {\n                int cost = dp[i][k] + dp[k + 1][j] + arr[i - 1] * arr[k] * arr[j];\n                dp[i][j] = min(dp[i][j], cost);\n            }\n        }\n    }\n    return dp[1][N - 1];\n}",
      "java": "public static int matrixMultiplication(int N, int arr[]) {\n    int[][] dp = new int[N][N];\n    for (int len = 2; len < N; len++) {\n        for (int i = 1; i < N - len + 1; i++) {\n            int j = i + len - 1;\n            dp[i][j] = Integer.MAX_VALUE;\n            for (int k = i; k < j; k++) {\n                int cost = dp[i][k] + dp[k + 1][j] + arr[i - 1] * arr[k] * arr[j];\n                dp[i][j] = Math.min(dp[i][j], cost);\n            }\n        }\n    }\n    return dp[1][N - 1];\n}",
      "python": "def matrixMultiplication(N, arr):\n    dp = [[0] * N for _ in range(N)]\n    for length in range(2, N):\n        for i in range(1, N - length + 1):\n            j = i + length - 1\n            dp[i][j] = float('inf')\n            for k in range(i, j):\n                cost = dp[i][k] + dp[k + 1][j] + arr[i - 1] * arr[k] * arr[j]\n                dp[i][j] = min(dp[i][j], cost)\n    return dp[1][N - 1]",
      "javascript": "function matrixMultiplication(N, arr) {\n    const dp = Array.from({ length: N }, () => new Array(N).fill(0));\n    for (let len = 2; len < N; len++) {\n        for (let i = 1; i < N - len + 1; i++) {\n            const j = i + len - 1;\n            dp[i][j] = Infinity;\n            for (let k = i; k < j; k++) {\n                const cost = dp[i][k] + dp[k + 1][j] + arr[i - 1] * arr[k] * arr[j];\n                dp[i][j] = Math.min(dp[i][j], cost);\n            }\n        }\n    }\n    return dp[1][N - 1];\n}"
    },
    "notes": "MCM is the classic archetype for Partition DP (Burst Balloons, Palindrome Partitioning II, Boolean Parenthesization)."
  },
  {
    "id": "dp_14",
    "section": "dynamic-programming",
    "order": 14,
    "title": "Word Break Problem",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "1D DP",
      "String Partitioning",
      "Hash Set"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Meta",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/word-break/",
    "videoUrl": "https://www.youtube.com/watch?v=Sx9NNgInc3A",
    "visualizationType": "array",
    "description": "Given a string `s` and a dictionary of strings `wordDict`, return `true` if `s` can be segmented into a space-separated sequence of one or more dictionary words. Note that the same word in the dictionary may be reused multiple times in the segmentation.",
    "examples": [
      {
        "input": "s = \"leetcode\", wordDict = [\"leet\",\"code\"]",
        "output": "true",
        "explanation": "Return true because \"leetcode\" can be segmented as \"leet code\"."
      },
      {
        "input": "s = \"applepenapple\", wordDict = [\"apple\",\"pen\"]",
        "output": "true",
        "explanation": "\"apple pen apple\"."
      }
    ],
    "bruteForce": {
      "approach": "Recursive prefix matching.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "State: `dp[i]` is true if `s[0...i-1]` can be segmented. Base case: `dp[0] = true`. For `i` from 1 to `N`: for each `j` from 0 to `i - 1`: if `dp[j]` is true and `s[j...i-1]` is in `wordDict`, mark `dp[i] = true` and break.",
      "timeComplexity": "O(N^2 * L) where L is max word length",
      "spaceComplexity": "O(N)"
    },
    "solutions": {
      "cpp": "bool wordBreak(string s, vector<string>& wordDict) {\n    unordered_set<string> dict(wordDict.begin(), wordDict.end());\n    int n = s.size();\n    vector<bool> dp(n + 1, false);\n    dp[0] = true;\n    for (int i = 1; i <= n; i++) {\n        for (int j = 0; j < i; j++) {\n            if (dp[j] && dict.count(s.substr(j, i - j))) {\n                dp[i] = true;\n                break;\n            }\n        }\n    }\n    return dp[n];\n}",
      "java": "public boolean wordBreak(String s, List<String> wordDict) {\n    Set<String> dict = new HashSet<>(wordDict);\n    int n = s.length();\n    boolean[] dp = new boolean[n + 1];\n    dp[0] = true;\n    for (int i = 1; i <= n; i++) {\n        for (int j = 0; j < i; j++) {\n            if (dp[j] && dict.contains(s.substring(j, i))) {\n                dp[i] = true;\n                break;\n            }\n        }\n    }\n    return dp[n];\n}",
      "python": "def wordBreak(s, wordDict):\n    word_set = set(wordDict)\n    dp = [False] * (len(s) + 1)\n    dp[0] = True\n    for i in range(1, len(s) + 1):\n        for j in range(i):\n            if dp[j] and s[j:i] in word_set:\n                dp[i] = True\n                break\n    return dp[len(s)]",
      "javascript": "function wordBreak(s, wordDict) {\n    const dict = new Set(wordDict);\n    const n = s.length;\n    const dp = new Array(n + 1).fill(false);\n    dp[0] = true;\n    for (let i = 1; i <= n; i++) {\n        for (let j = 0; j < i; j++) {\n            if (dp[j] && dict.has(s.substring(j, i))) {\n                dp[i] = true;\n                break;\n            }\n        }\n    }\n    return dp[n];\n}"
    },
    "notes": "A Trie can speed up dictionary lookups when dictionary size is very large."
  },
  {
    "id": "dp_15",
    "section": "dynamic-programming",
    "order": 15,
    "title": "Maximum Product Subarray",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Kadane Variation",
      "Min/Max Tracking",
      "Negative Number Sign Flip"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "LinkedIn"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/maximum-product-subarray/",
    "videoUrl": "https://www.youtube.com/watch?v=lXVy6YWFcRM",
    "visualizationType": "array",
    "description": "Given an integer array `nums`, find a subarray that has the largest product, and return the product. Notice that multiplying a negative number by another negative number produces a positive number, so we must maintain both maximum and minimum running products.",
    "examples": [
      {
        "input": "nums = [2,3,-2,4]",
        "output": "6",
        "explanation": "[2, 3] has the largest product 6."
      },
      {
        "input": "nums = [-2,0,-1]",
        "output": "0",
        "explanation": "Result cannot be 2, because [-2,-1] is not a contiguous subarray."
      }
    ],
    "bruteForce": {
      "approach": "Calculate product of all O(N^2) subarrays.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "approach": "Kadane variation: Maintain `currMax` and `currMin`. When encountering a negative number, swap `currMax` and `currMin`. Then `currMax = max(nums[i], currMax * nums[i])` and `currMin = min(nums[i], currMin * nums[i])`. Update `globalMax`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "solutions": {
      "cpp": "int maxProduct(vector<int>& nums) {\n    int res = nums[0];\n    int currMax = 1, currMin = 1;\n    for (int n : nums) {\n        if (n < 0) swap(currMax, currMin);\n        currMax = max(n, currMax * n);\n        currMin = min(n, currMin * n);\n        res = max(res, currMax);\n    }\n    return res;\n}",
      "java": "public int maxProduct(int[] nums) {\n    int res = nums[0];\n    int currMax = 1, currMin = 1;\n    for (int n : nums) {\n        if (n < 0) {\n            int t = currMax; currMax = currMin; currMin = t;\n        }\n        currMax = Math.max(n, currMax * n);\n        currMin = Math.min(n, currMin * n);\n        res = Math.max(res, currMax);\n    }\n    return res;\n}",
      "python": "def maxProduct(nums):\n    res = max(nums)\n    cur_min, cur_max = 1, 1\n    for n in nums:\n        if n < 0:\n            cur_max, cur_min = cur_min, cur_max\n        cur_max = max(n, cur_max * n)\n        cur_min = min(n, cur_min * n)\n        res = max(res, cur_max)\n    return res",
      "javascript": "function maxProduct(nums) {\n    let res = nums[0];\n    let currMax = 1, currMin = 1;\n    for (const n of nums) {\n        if (n < 0) {\n            const t = currMax; currMax = currMin; currMin = t;\n        }\n        currMax = Math.max(n, currMax * n);\n        currMin = Math.min(n, currMin * n);\n        res = Math.max(res, currMax);\n    }\n    return res;\n}"
    },
    "notes": "Multiplying by a negative flips minimum to maximum and vice versa, which is why tracking `currMin` is mandatory!"
  }
];

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.DP_PROBLEMS = DP_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.DP_PROBLEMS = DP_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DP_PROBLEMS };
}
