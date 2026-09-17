// Section 1: Arrays & Strings (20 Questions - From Placement Preparation PDF)
const ARRAY_PROBLEMS = [
  {
    "id": "arr_1",
    "section": "arrays-strings",
    "order": 1,
    "title": "Find largest and second largest element",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Array Traversal",
      "Single Pass Tracking"
    ],
    "companies": [
      "Amazon",
      "TCS",
      "Infosys",
      "Wipro",
      "Cognizant"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/second-largest3735/1",
    "videoUrl": "https://www.youtube.com/embed/37E9ckMDdTk",
    "visualizationType": "two-pointer",
    "description": "Given an array of integers `nums`, find the largest and second distinct largest elements in the array. If the second largest element does not exist (all elements identical or length < 2), return -1 for the second largest.",
    "examples": [
      {
        "input": "nums = [12, 35, 1, 10, 34, 1]",
        "output": "[35, 34]"
      },
      {
        "input": "nums = [10, 10, 10]",
        "output": "[10, -1]"
      }
    ],
    "bruteForce": {
      "intuition": "Sort the array in descending order and pick the first element, then scan for the first element smaller than the largest.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)",
      "explanation": "Sorting takes O(N log N). Finding distinct second largest takes at most O(N) additional steps."
    },
    "optimized": {
      "intuition": "Maintain two variables (largest, secondLargest) in a single linear scan.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Initialize largest = -INF, secondLargest = -INF. For each x: if x > largest: secondLargest = largest, largest = x. Else if x > secondLargest and x != largest: secondLargest = x."
    },
    "solutions": {
      "cpp": "vector<int> getLargestAndSecond(vector<int>& nums) {\n    int first = -1, second = -1;\n    for (int x : nums) {\n        if (x > first) {\n            second = first;\n            first = x;\n        } else if (x > second && x != first) {\n            second = x;\n        }\n    }\n    return {first, second};\n}",
      "java": "public class Solution {\n    public int[] getLargestAndSecond(int[] nums) {\n        int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;\n        for (int x : nums) {\n            if (x > first) {\n                second = first;\n                first = x;\n            } else if (x > second && x != first) {\n                second = x;\n            }\n        }\n        return new int[]{first, second == Integer.MIN_VALUE ? -1 : second};\n    }\n}",
      "python": "def getLargestAndSecond(nums: list[int]) -> list[int]:\n    first, second = -float('inf'), -float('inf')\n    for x in nums:\n        if x > first:\n            second, first = first, x\n        elif x > second and x != first:\n            second = x\n    return [first, -1 if second == -float('inf') else second]",
      "javascript": "function getLargestAndSecond(nums) {\n    let first = -Infinity, second = -Infinity;\n    for (const x of nums) {\n        if (x > first) {\n            second = first;\n            first = x;\n        } else if (x > second && x !== first) {\n            second = x;\n        }\n    }\n    return [first, second === -Infinity ? -1 : second];\n}"
    },
    "notes": "Watch out for arrays containing all equal elements or negative values; ensure strict inequality x != first to find distinct elements."
  },
  {
    "id": "arr_2",
    "section": "arrays-strings",
    "order": 2,
    "title": "Reverse an array in-place",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers",
      "In-Place Swap"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Adobe",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/reverse-string/",
    "videoUrl": "https://www.youtube.com/embed/D3CUvwabafc",
    "visualizationType": "two-pointer",
    "description": "Write a function that reverses an array in-place with O(1) extra memory.",
    "examples": [
      {
        "input": "nums = [1, 2, 3, 4, 5]",
        "output": "[5, 4, 3, 2, 1]"
      },
      {
        "input": "nums = [4, 2]",
        "output": "[2, 4]"
      }
    ],
    "bruteForce": {
      "intuition": "Create a new array and copy elements backwards.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Requires allocating an auxiliary array of size N."
    },
    "optimized": {
      "intuition": "Use two pointers converging from both ends, swapping elements until they meet in the middle.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "left = 0, right = N - 1. While left < right: swap(nums[left], nums[right]); left++; right--."
    },
    "solutions": {
      "cpp": "void reverseArray(vector<int>& nums) {\n    int left = 0, right = nums.size() - 1;\n    while (left < right) {\n        swap(nums[left++], nums[right--]);\n    }\n}",
      "java": "public class Solution {\n    public void reverseArray(int[] nums) {\n        int left = 0, right = nums.length - 1;\n        while (left < right) {\n            int t = nums[left];\n            nums[left++] = nums[right];\n            nums[right--] = t;\n        }\n    }\n}",
      "python": "def reverseArray(nums: list[int]) -> None:\n    left, right = 0, len(nums) - 1\n    while left < right:\n        nums[left], nums[right] = nums[right], nums[left]\n        left += 1\n        right -= 1",
      "javascript": "function reverseArray(nums) {\n    let left = 0, right = nums.length - 1;\n    while (left < right) {\n        const t = nums[left];\n        nums[left++] = nums[right];\n        nums[right--] = t;\n    }\n    return nums;\n}"
    },
    "notes": "Foundation for string reversal, palindrome checks, and rotating arrays."
  },
  {
    "id": "arr_3",
    "section": "arrays-strings",
    "order": 3,
    "title": "Move all zeros to the end",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers",
      "Partition"
    ],
    "companies": [
      "Facebook",
      "Microsoft",
      "Bloomberg",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/move-zeroes/",
    "videoUrl": "https://www.youtube.com/embed/aayNRwUN3Do",
    "visualizationType": "two-pointer",
    "description": "Given an integer array `nums`, move all `0`s to the end of it while maintaining the relative order of the non-zero elements in-place.",
    "examples": [
      {
        "input": "nums = [0, 1, 0, 3, 12]",
        "output": "[1, 3, 12, 0, 0]"
      },
      {
        "input": "nums = [0]",
        "output": "[0]"
      }
    ],
    "bruteForce": {
      "intuition": "Copy all non-zero elements to a temp array, then fill the remainder with zeros.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Uses auxiliary memory violating in-place requirement."
    },
    "optimized": {
      "intuition": "Maintain a pointer `insertPos` for the next non-zero element; swap with current element whenever a non-zero is found.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Single pass: if nums[i] != 0, swap nums[i] and nums[insertPos++] in O(1) space."
    },
    "solutions": {
      "cpp": "void moveZeroes(vector<int>& nums) {\n    int insertPos = 0;\n    for (int i = 0; i < nums.size(); i++) {\n        if (nums[i] != 0) {\n            swap(nums[insertPos++], nums[i]);\n        }\n    }\n}",
      "java": "public class Solution {\n    public void moveZeroes(int[] nums) {\n        int insertPos = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (nums[i] != 0) {\n                int temp = nums[insertPos];\n                nums[insertPos++] = nums[i];\n                nums[i] = temp;\n            }\n        }\n    }\n}",
      "python": "def moveZeroes(nums: list[int]) -> None:\n    insertPos = 0\n    for i in range(len(nums)):\n        if nums[i] != 0:\n            nums[insertPos], nums[i] = nums[i], nums[insertPos]\n            insertPos += 1",
      "javascript": "function moveZeroes(nums) {\n    let insertPos = 0;\n    for (let i = 0; i < nums.length; i++) {\n        if (nums[i] !== 0) {\n            const temp = nums[insertPos];\n            nums[insertPos++] = nums[i];\n            nums[i] = temp;\n        }\n    }\n    return nums;\n}"
    },
    "notes": "Avoid unnecessary self-swaps by adding condition `if (i != insertPos)`."
  },
  {
    "id": "arr_4",
    "section": "arrays-strings",
    "order": 4,
    "title": "Remove duplicates from a sorted array",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers",
      "Slow & Fast"
    ],
    "companies": [
      "Facebook",
      "Microsoft",
      "Amazon",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "videoUrl": "https://www.youtube.com/embed/DEJAZBq0FDA",
    "visualizationType": "two-pointer",
    "description": "Given an integer array `nums` sorted in non-decreasing order, remove duplicates in-place such that each unique element appears only once. Return the number of unique elements `k`.",
    "examples": [
      {
        "input": "nums = [1, 1, 2]",
        "output": "k = 2, nums = [1, 2, ...]"
      },
      {
        "input": "nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]",
        "output": "k = 5, nums = [0, 1, 2, 3, 4, ...]"
      }
    ],
    "bruteForce": {
      "intuition": "Insert elements into a LinkedHashSet and copy back.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Uses extra memory."
    },
    "optimized": {
      "intuition": "Slow pointer `i` points to the last placed unique element; fast pointer `j` scans ahead.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Whenever nums[j] != nums[i], increment i and assign nums[i] = nums[j]. Returns i + 1."
    },
    "solutions": {
      "cpp": "int removeDuplicates(vector<int>& nums) {\n    if (nums.empty()) return 0;\n    int i = 0;\n    for (int j = 1; j < nums.size(); j++) {\n        if (nums[j] != nums[i]) {\n            nums[++i] = nums[j];\n        }\n    }\n    return i + 1;\n}",
      "java": "public class Solution {\n    public int removeDuplicates(int[] nums) {\n        if (nums.length == 0) return 0;\n        int i = 0;\n        for (int j = 1; j < nums.length; j++) {\n            if (nums[j] != nums[i]) {\n                nums[++i] = nums[j];\n            }\n        }\n        return i + 1;\n    }\n}",
      "python": "def removeDuplicates(nums: list[int]) -> int:\n    if not nums: return 0\n    i = 0\n    for j in range(1, len(nums)):\n        if nums[j] != nums[i]:\n            i += 1\n            nums[i] = nums[j]\n    return i + 1",
      "javascript": "function removeDuplicates(nums) {\n    if (nums.length === 0) return 0;\n    let i = 0;\n    for (let j = 1; j < nums.length; j++) {\n        if (nums[j] !== nums[i]) {\n            nums[++i] = nums[j];\n        }\n    }\n    return i + 1;\n}"
    },
    "notes": "Since array is already sorted, all duplicates are adjacent."
  },
  {
    "id": "arr_5",
    "section": "arrays-strings",
    "order": 5,
    "title": "Find the missing number from 1 to N",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Math (Gauss Sum)",
      "Bitwise XOR"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Apple",
      "Oracle"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/missing-number/",
    "videoUrl": "https://www.youtube.com/embed/WnPLSRLSANE",
    "visualizationType": "two-pointer",
    "description": "Given an array `nums` containing `n` distinct numbers taken from `0` to `n` (or `1` to `N`), find the one number in the range that is missing from the array.",
    "examples": [
      {
        "input": "nums = [3, 0, 1]",
        "output": "2"
      },
      {
        "input": "nums = [9, 6, 4, 2, 3, 5, 7, 0, 1]",
        "output": "8"
      }
    ],
    "bruteForce": {
      "intuition": "Sort array and verify if nums[i] == i, or use a boolean visited array.",
      "timeComplexity": "O(N log N) / O(N)",
      "spaceComplexity": "O(1) / O(N)",
      "explanation": "Sorting takes O(N log N); boolean array takes O(N) memory."
    },
    "optimized": {
      "intuition": "Use XOR property (x ^ x = 0 and x ^ 0 = x) or mathematical formula N * (N + 1) / 2.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "XOR all numbers from 0 to n with all numbers present in nums; the remaining value is the missing number with zero integer overflow risk."
    },
    "solutions": {
      "cpp": "int missingNumber(vector<int>& nums) {\n    int res = nums.size();\n    for (int i = 0; i < nums.size(); i++) {\n        res ^= i ^ nums[i];\n    }\n    return res;\n}",
      "java": "public class Solution {\n    public int missingNumber(int[] nums) {\n        int xor = nums.length;\n        for (int i = 0; i < nums.length; i++) {\n            xor ^= i ^ nums[i];\n        }\n        return xor;\n    }\n}",
      "python": "def missingNumber(nums: list[int]) -> int:\n    xor = len(nums)\n    for i, x in enumerate(nums):\n        xor ^= i ^ x\n    return xor",
      "javascript": "function missingNumber(nums) {\n    let xor = nums.length;\n    for (let i = 0; i < nums.length; i++) {\n        xor ^= i ^ nums[i];\n    }\n    return xor;\n}"
    },
    "notes": "Bitwise XOR is preferred over mathematical sum in languages without arbitrary precision to avoid 32-bit integer overflow."
  },
  {
    "id": "arr_6",
    "section": "arrays-strings",
    "order": 6,
    "title": "Find duplicate/repeating elements",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Floyd's Tortoise & Hare",
      "Array Index Negation"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Qualcomm"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/find-the-duplicate-number/",
    "videoUrl": "https://www.youtube.com/embed/wjYnzkAhcNk",
    "visualizationType": "fast-slow",
    "description": "Given an array of integers `nums` containing `n + 1` integers where each integer is in the range `[1, n]` inclusive. Prove that at least one duplicate number must exist, and find that duplicate without modifying the array in O(1) space.",
    "examples": [
      {
        "input": "nums = [1, 3, 4, 2, 2]",
        "output": "2"
      },
      {
        "input": "nums = [3, 1, 3, 4, 2]",
        "output": "3"
      }
    ],
    "bruteForce": {
      "intuition": "Use a HashSet to detect previously seen numbers, or sort the array.",
      "timeComplexity": "O(N) / O(N log N)",
      "spaceComplexity": "O(N) / O(1)",
      "explanation": "Violates either the O(1) space or read-only array constraint."
    },
    "optimized": {
      "intuition": "Treat array indices as linked list pointers (i -> nums[i]). The duplicate number forms the entrance of a cycle. Apply Floyd's Cycle Detection.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Phase 1: slow = nums[slow], fast = nums[nums[fast]] until meeting. Phase 2: slow = 0; advance both by 1 step until they collide at the duplicate."
    },
    "solutions": {
      "cpp": "int findDuplicate(vector<int>& nums) {\n    int slow = nums[0], fast = nums[0];\n    do {\n        slow = nums[slow];\n        fast = nums[nums[fast]];\n    } while (slow != fast);\n\n    slow = nums[0];\n    while (slow != fast) {\n        slow = nums[slow];\n        fast = nums[fast];\n    }\n    return slow;\n}",
      "java": "public class Solution {\n    public int findDuplicate(int[] nums) {\n        int slow = nums[0], fast = nums[0];\n        do {\n            slow = nums[slow];\n            fast = nums[nums[fast]];\n        } while (slow != fast);\n\n        slow = nums[0];\n        while (slow != fast) {\n            slow = nums[slow];\n            fast = nums[fast];\n        }\n        return slow;\n    }\n}",
      "python": "def findDuplicate(nums: list[int]) -> int:\n    slow = fast = nums[0]\n    while True:\n        slow = nums[slow]\n        fast = nums[nums[fast]]\n        if slow == fast: break\n    slow = nums[0]\n    while slow != fast:\n        slow = nums[slow]\n        fast = nums[fast]\n    return slow",
      "javascript": "function findDuplicate(nums) {\n    let slow = nums[0], fast = nums[0];\n    do {\n        slow = nums[slow];\n        fast = nums[nums[fast]];\n    } while (slow !== fast);\n\n    slow = nums[0];\n    while (slow !== fast) {\n        slow = nums[slow];\n        fast = nums[fast];\n    }\n    return slow;\n}"
    },
    "notes": "Pigeonhole principle guarantees at least one duplicate when n + 1 numbers range between 1 and n."
  },
  {
    "id": "arr_7",
    "section": "arrays-strings",
    "order": 7,
    "title": "Two Sum",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Hash Map",
      "Complement Search"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Apple",
      "Meta",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/two-sum/",
    "videoUrl": "https://www.youtube.com/embed/KLlXCFG5TnA",
    "visualizationType": "two-pointer",
    "description": "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
    "examples": [
      {
        "input": "nums = [2, 7, 11, 15], target = 9",
        "output": "[0, 1]"
      },
      {
        "input": "nums = [3, 2, 4], target = 6",
        "output": "[1, 2]"
      }
    ],
    "bruteForce": {
      "intuition": "Check every pair (i, j) with two nested loops.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Iterates through N*(N-1)/2 pairs."
    },
    "optimized": {
      "intuition": "Store seen numbers in a Hash Map mapping `value -> index` to look up the complement in O(1).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "For each x at index i: if (target - x) in map, return [map[target - x], i]. Else map[x] = i."
    },
    "solutions": {
      "cpp": "vector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int, int> seen;\n    for (int i = 0; i < nums.size(); i++) {\n        int comp = target - nums[i];\n        if (seen.count(comp)) return {seen[comp], i};\n        seen[nums[i]] = i;\n    }\n    return {};\n}",
      "java": "public class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int comp = target - nums[i];\n            if (map.containsKey(comp)) return new int[]{map.get(comp), i};\n            map.put(nums[i], i);\n        }\n        return new int[]{-1, -1};\n    }\n}",
      "python": "def twoSum(nums: list[int], target: int) -> list[int]:\n    seen = {}\n    for i, x in enumerate(nums):\n        comp = target - x\n        if comp in seen: return [seen[comp], i]\n        seen[x] = i\n    return []",
      "javascript": "function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const comp = target - nums[i];\n        if (map.has(comp)) return [map.get(comp), i];\n        map.set(nums[i], i);\n    }\n    return [];\n}"
    },
    "notes": "The benchmark question for hash map complement lookups."
  },
  {
    "id": "arr_8",
    "section": "arrays-strings",
    "order": 8,
    "title": "Maximum subarray sum (Kadane's Algorithm)",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Kadane's Algorithm",
      "Dynamic Programming"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "LinkedIn",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/maximum-subarray/",
    "videoUrl": "https://www.youtube.com/embed/5WZl3MMT0Eg",
    "visualizationType": "dp-grid",
    "description": "Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    "examples": [
      {
        "input": "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        "output": "6 (subarray [4, -1, 2, 1])"
      },
      {
        "input": "nums = [1]",
        "output": "1"
      }
    ],
    "bruteForce": {
      "intuition": "Calculate the sum of all possible subarrays starting at i and ending at j.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Evaluates all N*(N+1)/2 subarrays."
    },
    "optimized": {
      "intuition": "Kadane's Algorithm: At each index, decide whether to append current element to existing subarray or start a fresh subarray.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "currSum = max(nums[i], currSum + nums[i]); maxSum = max(maxSum, currSum)."
    },
    "solutions": {
      "cpp": "int maxSubArray(vector<int>& nums) {\n    int curr = nums[0], maxS = nums[0];\n    for (int i = 1; i < nums.size(); i++) {\n        curr = max(nums[i], curr + nums[i]);\n        maxS = max(maxS, curr);\n    }\n    return maxS;\n}",
      "java": "public class Solution {\n    public int maxSubArray(int[] nums) {\n        int curr = nums[0], maxS = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            curr = Math.max(nums[i], curr + nums[i]);\n            maxS = Math.max(maxS, curr);\n        }\n        return maxS;\n    }\n}",
      "python": "def maxSubArray(nums: list[int]) -> int:\n    curr = maxS = nums[0]\n    for x in nums[1:]:\n        curr = max(x, curr + x)\n        maxS = max(maxS, curr)\n    return maxS",
      "javascript": "function maxSubArray(nums) {\n    let curr = nums[0], maxS = nums[0];\n    for (let i = 1; i < nums.length; i++) {\n        curr = Math.max(nums[i], curr + nums[i]);\n        maxS = Math.max(maxS, curr);\n    }\n    return maxS;\n}"
    },
    "notes": "Works even if all numbers are negative because curr and maxS are initialized to nums[0]."
  },
  {
    "id": "arr_9",
    "section": "arrays-strings",
    "order": 9,
    "title": "Best Time to Buy and Sell Stock",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Greedy",
      "Single Pass Minimum Tracking"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Apple",
      "Microsoft",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "videoUrl": "https://www.youtube.com/embed/1pkOGcDnx56",
    "visualizationType": "two-pointer",
    "description": "You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`-th day. Return the maximum profit you can achieve from buying on one day and selling on a future day.",
    "examples": [
      {
        "input": "prices = [7, 1, 5, 3, 6, 4]",
        "output": "5 (Buy day 2 at 1, sell day 5 at 6)"
      },
      {
        "input": "prices = [7, 6, 4, 3, 1]",
        "output": "0"
      }
    ],
    "bruteForce": {
      "intuition": "Compare all pairs of buy day i and sell day j > i.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Iterates through all possible transaction combinations."
    },
    "optimized": {
      "intuition": "Track the minimum price seen so far as you iterate, and calculate profit if sold today.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "minPrice = min(minPrice, price); maxProfit = max(maxProfit, price - minPrice)."
    },
    "solutions": {
      "cpp": "int maxProfit(vector<int>& prices) {\n    int minPrice = INT_MAX, maxProfit = 0;\n    for (int p : prices) {\n        minPrice = min(minPrice, p);\n        maxProfit = max(maxProfit, p - minPrice);\n    }\n    return maxProfit;\n}",
      "java": "public class Solution {\n    public int maxProfit(int[] prices) {\n        int minPrice = Integer.MAX_VALUE, maxProfit = 0;\n        for (int p : prices) {\n            minPrice = Math.min(minPrice, p);\n            maxProfit = Math.max(maxProfit, p - minPrice);\n        }\n        return maxProfit;\n    }\n}",
      "python": "def maxProfit(prices: list[int]) -> int:\n    minPrice, maxProfit = float('inf'), 0\n    for p in prices:\n        minPrice = min(minPrice, p)\n        maxProfit = max(maxProfit, p - minPrice)\n    return maxProfit",
      "javascript": "function maxProfit(prices) {\n    let minPrice = Infinity, maxProfit = 0;\n    for (const p of prices) {\n        minPrice = Math.min(minPrice, p);\n        maxProfit = Math.max(maxProfit, p - minPrice);\n    }\n    return maxProfit;\n}"
    },
    "notes": "Cannot sell before buying; greedy tracking of lowest price guarantees global optimal single trade."
  },
  {
    "id": "arr_10",
    "section": "arrays-strings",
    "order": 10,
    "title": "Merge two sorted arrays",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers",
      "Merge from Back"
    ],
    "companies": [
      "Facebook",
      "Microsoft",
      "Amazon",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/merge-sorted-array/",
    "videoUrl": "https://www.youtube.com/embed/P1Ic85RarKY",
    "visualizationType": "two-pointer",
    "description": "Given two sorted integer arrays `nums1` and `nums2`, merge `nums2` into `nums1` as one sorted array. `nums1` has a size of `m + n`, where the first `m` elements denote valid entries and the last `n` elements are set to 0.",
    "examples": [
      {
        "input": "nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3",
        "output": "[1, 2, 2, 3, 5, 6]"
      },
      {
        "input": "nums1 = [1], m = 1, nums2 = [], n = 0",
        "output": "[1]"
      }
    ],
    "bruteForce": {
      "intuition": "Copy nums2 into nums1 and call sort.",
      "timeComplexity": "O((M + N) log(M + N))",
      "spaceComplexity": "O(1)",
      "explanation": "Does not exploit the pre-sorted property."
    },
    "optimized": {
      "intuition": "Fill from the back (index m + n - 1) using two pointers comparing the largest elements of nums1 and nums2.",
      "timeComplexity": "O(M + N)",
      "spaceComplexity": "O(1)",
      "explanation": "Overwriting unused slots at the end of nums1 eliminates the need for auxiliary space or element shifting."
    },
    "solutions": {
      "cpp": "void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n    int p1 = m - 1, p2 = n - 1, k = m + n - 1;\n    while (p2 >= 0) {\n        if (p1 >= 0 && nums1[p1] > nums2[p2]) {\n            nums1[k--] = nums1[p1--];\n        } else {\n            nums1[k--] = nums2[p2--];\n        }\n    }\n}",
      "java": "public class Solution {\n    public void merge(int[] nums1, int m, int[] nums2, int n) {\n        int p1 = m - 1, p2 = n - 1, k = m + n - 1;\n        while (p2 >= 0) {\n            if (p1 >= 0 && nums1[p1] > nums2[p2]) {\n                nums1[k--] = nums1[p1--];\n            } else {\n                nums1[k--] = nums2[p2--];\n            }\n        }\n    }\n}",
      "python": "def merge(nums1: list[int], m: int, nums2: list[int], n: int) -> None:\n    p1, p2, k = m - 1, n - 1, m + n - 1\n    while p2 >= 0:\n        if p1 >= 0 and nums1[p1] > nums2[p2]:\n            nums1[k] = nums1[p1]\n            p1 -= 1\n        else:\n            nums1[k] = nums2[p2]\n            p2 -= 1\n        k -= 1",
      "javascript": "function merge(nums1, m, nums2, n) {\n    let p1 = m - 1, p2 = n - 1, k = m + n - 1;\n    while (p2 >= 0) {\n        if (p1 >= 0 && nums1[p1] > nums2[p2]) {\n            nums1[k--] = nums1[p1--];\n        } else {\n            nums1[k--] = nums2[p2--];\n        }\n    }\n    return nums1;\n}"
    },
    "notes": "Loop condition is while (p2 >= 0); if nums1 runs out of elements first, remaining nums2 elements are placed directly."
  },
  {
    "id": "arr_11",
    "section": "arrays-strings",
    "order": 11,
    "title": "Rotate an array by K positions",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Array Reversal",
      "In-Place Rotation"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Cisco",
      "Paypal"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/rotate-array/",
    "videoUrl": "https://www.youtube.com/embed/BHr380Ghf30",
    "visualizationType": "two-pointer",
    "description": "Given an integer array `nums`, rotate the array to the right by `k` steps, where `k` is non-negative.",
    "examples": [
      {
        "input": "nums = [1, 2, 3, 4, 5, 6, 7], k = 3",
        "output": "[5, 6, 7, 1, 2, 3, 4]"
      },
      {
        "input": "nums = [-1, -100, 3, 99], k = 2",
        "output": "[3, 99, -1, -100]"
      }
    ],
    "bruteForce": {
      "intuition": "Rotate 1 step to right K times, or copy to auxiliary array using (i + k) % n.",
      "timeComplexity": "O(N * K) / O(N)",
      "spaceComplexity": "O(1) / O(N)",
      "explanation": "Repeated shift is O(N*K); auxiliary array requires O(N) memory."
    },
    "optimized": {
      "intuition": "Three reversals: 1) Reverse entire array. 2) Reverse first k elements. 3) Reverse remaining n - k elements.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "k = k % n. reverse(0, n-1) -> reverse(0, k-1) -> reverse(k, n-1). Exactly 3*N operations."
    },
    "solutions": {
      "cpp": "void rotate(vector<int>& nums, int k) {\n    k %= nums.size();\n    reverse(nums.begin(), nums.end());\n    reverse(nums.begin(), nums.begin() + k);\n    reverse(nums.begin() + k, nums.end());\n}",
      "java": "public class Solution {\n    public void rotate(int[] nums, int k) {\n        k %= nums.length;\n        reverse(nums, 0, nums.length - 1);\n        reverse(nums, 0, k - 1);\n        reverse(nums, k, nums.length - 1);\n    }\n    private void reverse(int[] nums, int l, int r) {\n        while (l < r) {\n            int t = nums[l]; nums[l++] = nums[r]; nums[r--] = t;\n        }\n    }\n}",
      "python": "def rotate(nums: list[int], k: int) -> None:\n    k %= len(nums)\n    def rev(l, r):\n        while l < r:\n            nums[l], nums[r] = nums[r], nums[l]\n            l += 1; r -= 1\n    rev(0, len(nums) - 1)\n    rev(0, k - 1)\n    rev(k, len(nums) - 1)",
      "javascript": "function rotate(nums, k) {\n    k %= nums.length;\n    function rev(l, r) {\n        while (l < r) {\n            const t = nums[l]; nums[l++] = nums[r]; nums[r--] = t;\n        }\n    }\n    rev(0, nums.length - 1);\n    rev(0, k - 1);\n    rev(k, nums.length - 1);\n    return nums;\n}"
    },
    "notes": "Always compute `k = k % n` first to handle cases where k >= array length."
  },
  {
    "id": "arr_12",
    "section": "arrays-strings",
    "order": 12,
    "title": "Find intersection and union",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers",
      "Hash Set"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Facebook",
      "LinkedIn"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-arrays/",
    "videoUrl": "https://www.youtube.com/embed/wKmV3uWvTNo",
    "visualizationType": "two-pointer",
    "description": "Given two integer arrays `nums1` and `nums2`, return an array of their intersection. Each element in the result must be unique and returned in any order.",
    "examples": [
      {
        "input": "nums1 = [1, 2, 2, 1], nums2 = [2, 2]",
        "output": "[2]"
      },
      {
        "input": "nums1 = [4, 9, 5], nums2 = [9, 4, 9, 8, 4]",
        "output": "[4, 9]"
      }
    ],
    "bruteForce": {
      "intuition": "For every element in nums1, scan nums2 to see if it exists.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(1)",
      "explanation": "Nested loop checking."
    },
    "optimized": {
      "intuition": "Put elements of nums1 into a HashSet. Iterate over nums2: if element is present in set, add to result and remove from set to guarantee uniqueness.",
      "timeComplexity": "O(M + N)",
      "spaceComplexity": "O(M)",
      "explanation": "Set lookups and insertions are O(1) expected."
    },
    "solutions": {
      "cpp": "vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {\n    unordered_set<int> s(nums1.begin(), nums1.end());\n    vector<int> res;\n    for (int x : nums2) {\n        if (s.erase(x)) res.push_back(x);\n    }\n    return res;\n}",
      "java": "public class Solution {\n    public int[] intersection(int[] nums1, int[] nums2) {\n        Set<Integer> set1 = new HashSet<>();\n        for (int n : nums1) set1.add(n);\n        Set<Integer> res = new HashSet<>();\n        for (int n : nums2) {\n            if (set1.contains(n)) res.add(n);\n        }\n        int[] out = new int[res.size()];\n        int idx = 0;\n        for (int n : res) out[idx++] = n;\n        return out;\n    }\n}",
      "python": "def intersection(nums1: list[int], nums2: list[int]) -> list[int]:\n    return list(set(nums1) & set(nums2))",
      "javascript": "function intersection(nums1, nums2) {\n    const s1 = new Set(nums1);\n    const res = new Set();\n    for (const x of nums2) {\n        if (s1.has(x)) res.add(x);\n    }\n    return Array.from(res);\n}"
    },
    "notes": "If arrays are sorted, two pointers can find intersection in O(M + N) time and O(1) extra space."
  },
  {
    "id": "arr_13",
    "section": "arrays-strings",
    "order": 13,
    "title": "Product of array except self",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Prefix & Suffix Products",
      "Array Accumulation"
    ],
    "companies": [
      "Amazon",
      "Apple",
      "Facebook",
      "Microsoft",
      "Asana"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/product-of-array-except-self/",
    "videoUrl": "https://www.youtube.com/embed/bNvIQI2wAjk",
    "visualizationType": "two-pointer",
    "description": "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`. You must write an algorithm that runs in O(N) time and without using division.",
    "examples": [
      {
        "input": "nums = [1, 2, 3, 4]",
        "output": "[24, 12, 8, 6]"
      },
      {
        "input": "nums = [-1, 1, 0, -3, 3]",
        "output": "[0, 0, 9, 0, 0]"
      }
    ],
    "bruteForce": {
      "intuition": "For each index i, multiply all numbers where j != i.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Computes prefix products repeatedly."
    },
    "optimized": {
      "intuition": "First pass: store prefix products in result. Second pass: maintain a running suffix product and multiply with prefix product.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1) Aux Space (output array does not count)",
      "explanation": "res[i] = prefix[i-1] * suffix[i+1]."
    },
    "solutions": {
      "cpp": "vector<int> productExceptSelf(vector<int>& nums) {\n    int n = nums.size();\n    vector<int> res(n, 1);\n    for (int i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];\n    int suff = 1;\n    for (int i = n - 1; i >= 0; i--) {\n        res[i] *= suff;\n        suff *= nums[i];\n    }\n    return res;\n}",
      "java": "public class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        int n = nums.length;\n        int[] res = new int[n];\n        res[0] = 1;\n        for (int i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];\n        int suff = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            res[i] *= suff;\n            suff *= nums[i];\n        }\n        return res;\n    }\n}",
      "python": "def productExceptSelf(nums: list[int]) -> list[int]:\n    n = len(nums)\n    res = [1] * n\n    for i in range(1, n):\n        res[i] = res[i - 1] * nums[i - 1]\n    suff = 1\n    for i in range(n - 1, -1, -1):\n        res[i] *= suff\n        suff *= nums[i]\n    return res",
      "javascript": "function productExceptSelf(nums) {\n    const n = nums.length;\n    const res = new Array(n).fill(1);\n    for (let i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];\n    let suff = 1;\n    for (let i = n - 1; i >= 0; i--) {\n        res[i] *= suff;\n        suff *= nums[i];\n    }\n    return res;\n}"
    },
    "notes": "Division is strictly prohibited due to division-by-zero edge cases with multiple zeros."
  },
  {
    "id": "arr_14",
    "section": "arrays-strings",
    "order": 14,
    "title": "Longest consecutive sequence",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Hash Set",
      "Sequence Boundary Tracking"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Spotify",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/longest-consecutive-sequence/",
    "videoUrl": "https://www.youtube.com/embed/P6RZZMu_maU",
    "visualizationType": "two-pointer",
    "description": "Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(N) time.",
    "examples": [
      {
        "input": "nums = [100, 4, 200, 1, 3, 2]",
        "output": "4 (Sequence [1, 2, 3, 4])"
      },
      {
        "input": "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]",
        "output": "9"
      }
    ],
    "bruteForce": {
      "intuition": "Sort the array and count adjacent elements with difference 1.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)",
      "explanation": "Sorting dominates runtime, violating the O(N) constraint."
    },
    "optimized": {
      "intuition": "Insert all numbers into a HashSet. Only start counting sequence length if `(x - 1)` is NOT in the set (indicating `x` is the sequence origin).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Each number is visited at most twice (once in outer loop, once during streak expansion), achieving linear amortized O(N) time."
    },
    "solutions": {
      "cpp": "int longestConsecutive(vector<int>& nums) {\n    unordered_set<int> s(nums.begin(), nums.end());\n    int maxLen = 0;\n    for (int x : s) {\n        if (!s.count(x - 1)) {\n            int curr = x, len = 1;\n            while (s.count(curr + 1)) {\n                curr++; len++;\n            }\n            maxLen = max(maxLen, len);\n        }\n    }\n    return maxLen;\n}",
      "java": "public class Solution {\n    public int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int maxLen = 0;\n        for (int x : set) {\n            if (!set.contains(x - 1)) {\n                int curr = x, len = 1;\n                while (set.contains(curr + 1)) {\n                    curr++; len++;\n                }\n                maxLen = Math.max(maxLen, len);\n            }\n        }\n        return maxLen;\n    }\n}",
      "python": "def longestConsecutive(nums: list[int]) -> int:\n    s = set(nums)\n    maxLen = 0\n    for x in s:\n        if x - 1 not in s:\n            curr, count = x, 1\n            while curr + 1 in s:\n                curr += 1\n                count += 1\n            maxLen = max(maxLen, count)\n    return maxLen",
      "javascript": "function longestConsecutive(nums) {\n    const set = new Set(nums);\n    let maxLen = 0;\n    for (const x of set) {\n        if (!set.has(x - 1)) {\n            let curr = x, len = 1;\n            while (set.has(curr + 1)) {\n                curr++; len++;\n            }\n            maxLen = Math.max(maxLen, len);\n        }\n    }\n    return maxLen;\n}"
    },
    "notes": "Checking `!set.contains(x - 1)` prevents redundant O(N²) scanning of internal sequence elements."
  },
  {
    "id": "arr_15",
    "section": "arrays-strings",
    "order": 15,
    "title": "Majority element (Boyer–Moore)",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Boyer-Moore Voting",
      "Counter Cancellation"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/majority-element/",
    "videoUrl": "https://www.youtube.com/embed/7pnhv842keE",
    "visualizationType": "two-pointer",
    "description": "Given an array `nums` of size `n`, return the majority element. The majority element is the element that appears more than `⌊n / 2⌋` times. You may assume that the majority element always exists in the array.",
    "examples": [
      {
        "input": "nums = [3, 2, 3]",
        "output": "3"
      },
      {
        "input": "nums = [2, 2, 1, 1, 1, 2, 2]",
        "output": "2"
      }
    ],
    "bruteForce": {
      "intuition": "Count frequency of each element using a HashMap.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Requires auxiliary hash table storage."
    },
    "optimized": {
      "intuition": "Boyer-Moore Voting Algorithm: maintain a candidate and a counter. Pair off distinct elements; the majority element will survive.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "If count == 0, candidate = num. If num == candidate, count++; else count--."
    },
    "solutions": {
      "cpp": "int majorityElement(vector<int>& nums) {\n    int candidate = 0, count = 0;\n    for (int x : nums) {\n        if (count == 0) candidate = x;\n        count += (x == candidate) ? 1 : -1;\n    }\n    return candidate;\n}",
      "java": "public class Solution {\n    public int majorityElement(int[] nums) {\n        int candidate = 0, count = 0;\n        for (int x : nums) {\n            if (count == 0) candidate = x;\n            count += (x == candidate) ? 1 : -1;\n        }\n        return candidate;\n    }\n}",
      "python": "def majorityElement(nums: list[int]) -> int:\n    candidate, count = 0, 0\n    for x in nums:\n        if count == 0: candidate = x\n        count += 1 if x == candidate else -1\n    return candidate",
      "javascript": "function majorityElement(nums) {\n    let candidate = 0, count = 0;\n    for (const x of nums) {\n        if (count === 0) candidate = x;\n        count += (x === candidate) ? 1 : -1;\n    }\n    return candidate;\n}"
    },
    "notes": "Requires > N/2 occurrences to guarantee candidate validity without a second verification pass."
  },
  {
    "id": "arr_16",
    "section": "arrays-strings",
    "order": 16,
    "title": "Valid palindrome",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers",
      "String Normalization"
    ],
    "companies": [
      "Facebook",
      "Microsoft",
      "Apple",
      "Spotify"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/valid-palindrome/",
    "videoUrl": "https://www.youtube.com/embed/0qacb07ftvw",
    "visualizationType": "two-pointer",
    "description": "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.",
    "examples": [
      {
        "input": "s = \"A man, a plan, a canal: Panama\"",
        "output": "true"
      },
      {
        "input": "s = \"race a car\"",
        "output": "false"
      }
    ],
    "bruteForce": {
      "intuition": "Filter out non-alphanumeric characters into a new string, reverse it, and compare.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Creates new strings in memory."
    },
    "optimized": {
      "intuition": "Two pointers converging inward, skipping non-alphanumeric characters in-place.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "left = 0, right = s.length() - 1. Advance past non-alphanumeric chars; check lowercased character match."
    },
    "solutions": {
      "cpp": "bool isPalindrome(string s) {\n    int l = 0, r = s.size() - 1;\n    while (l < r) {\n        while (l < r && !isalnum(s[l])) l++;\n        while (l < r && !isalnum(s[r])) r--;\n        if (tolower(s[l++]) != tolower(s[r--])) return false;\n    }\n    return true;\n}",
      "java": "public class Solution {\n    public boolean isPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (Character.toLowerCase(s.charAt(l++)) != Character.toLowerCase(s.charAt(r--))) return false;\n        }\n        return true;\n    }\n}",
      "python": "def isPalindrome(s: str) -> bool:\n    l, r = 0, len(s) - 1\n    while l < r:\n        while l < r and not s[l].isalnum(): l += 1\n        while l < r and not s[r].isalnum(): r -= 1\n        if s[l].lower() != s[r].lower(): return False\n        l += 1; r -= 1\n    return True",
      "javascript": "function isPalindrome(s) {\n    let l = 0, r = s.length - 1;\n    const isAlnum = ch => /[a-z0-9]/i.test(ch);\n    while (l < r) {\n        while (l < r && !isAlnum(s[l])) l++;\n        while (l < r && !isAlnum(s[r])) r--;\n        if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;\n        l++; r--;\n    }\n    return true;\n}"
    },
    "notes": "Always guard internal skips with `while (l < r && !isalnum(s[l]))` to prevent index out of bounds."
  },
  {
    "id": "arr_17",
    "section": "arrays-strings",
    "order": 17,
    "title": "Check whether two strings are anagrams",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Frequency Bucket Array",
      "Hash Map"
    ],
    "companies": [
      "Amazon",
      "Uber",
      "Facebook",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/valid-anagram/",
    "videoUrl": "https://www.youtube.com/embed/9UtInBqnCgA",
    "visualizationType": "two-pointer",
    "description": "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise. An Anagram is a word formed by rearranging the letters of a different word using all the original letters exactly once.",
    "examples": [
      {
        "input": "s = \"anagram\", t = \"nagaram\"",
        "output": "true"
      },
      {
        "input": "s = \"rat\", t = \"car\"",
        "output": "false"
      }
    ],
    "bruteForce": {
      "intuition": "Sort both strings and compare if sorted strings are identical.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)",
      "explanation": "Sorting requires string conversions and O(N log N) comparisons."
    },
    "optimized": {
      "intuition": "Use an integer frequency array of size 26. Increment for chars in s and decrement for chars in t.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1) (fixed 26-size array)",
      "explanation": "If lengths differ, return false immediately. Single pass updates count; verify all values return 0."
    },
    "solutions": {
      "cpp": "bool isAnagram(string s, string t) {\n    if (s.size() != t.size()) return false;\n    int count[26] = {0};\n    for (int i = 0; i < s.size(); i++) {\n        count[s[i] - 'a']++;\n        count[t[i] - 'a']--;\n    }\n    for (int x : count) if (x != 0) return false;\n    return true;\n}",
      "java": "public class Solution {\n    public boolean isAnagram(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) {\n            count[s.charAt(i) - 'a']++;\n            count[t.charAt(i) - 'a']--;\n        }\n        for (int x : count) if (x != 0) return false;\n        return true;\n    }\n}",
      "python": "def isAnagram(s: str, t: str) -> bool:\n    if len(s) != len(t): return False\n    count = [0] * 26\n    for c1, c2 in zip(s, t):\n        count[ord(c1) - 97] += 1\n        count[ord(c2) - 97] -= 1\n    return all(x == 0 for x in count)",
      "javascript": "function isAnagram(s, t) {\n    if (s.length !== t.length) return false;\n    const count = new Array(26).fill(0);\n    for (let i = 0; i < s.length; i++) {\n        count[s.charCodeAt(i) - 97]++;\n        count[t.charCodeAt(i) - 97]--;\n    }\n    return count.every(x => x === 0);\n}"
    },
    "notes": "For Unicode support, swap the fixed array with a HashMap<Character, Integer>."
  },
  {
    "id": "arr_18",
    "section": "arrays-strings",
    "order": 18,
    "title": "Longest substring without repeating characters",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Sliding Window",
      "Last Seen Index Map"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Bloomberg",
      "Google",
      "Adobe"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "videoUrl": "https://www.youtube.com/embed/wiGpQwVHdE0",
    "visualizationType": "sliding-window",
    "description": "Given a string `s`, find the length of the longest substring without repeating characters.",
    "examples": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3 (Substring 'abc')"
      },
      {
        "input": "s = \"bbbbb\"",
        "output": "1 (Substring 'b')"
      },
      {
        "input": "s = \"pwwkew\"",
        "output": "3 (Substring 'wke')"
      }
    ],
    "bruteForce": {
      "intuition": "Check every substring s[i..j] to verify if all characters are unique.",
      "timeComplexity": "O(N³)",
      "spaceComplexity": "O(min(N, M))",
      "explanation": "N^2 substrings multiplied by O(N) uniqueness verification."
    },
    "optimized": {
      "intuition": "Variable Sliding Window: maintain an array `lastSeen[128]` storing the most recent index of each character. Jump `left` forward whenever a duplicate is encountered.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1) (fixed 128 ASCII array)",
      "explanation": "left = max(left, lastSeen[c] + 1); maxLen = max(maxLen, right - left + 1); lastSeen[c] = right."
    },
    "solutions": {
      "cpp": "int lengthOfLongestSubstring(string s) {\n    vector<int> last(128, -1);\n    int maxLen = 0, l = 0;\n    for (int r = 0; r < s.size(); r++) {\n        if (last[s[r]] >= l) l = last[s[r]] + 1;\n        last[s[r]] = r;\n        maxLen = max(maxLen, r - l + 1);\n    }\n    return maxLen;\n}",
      "java": "public class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        int[] last = new int[128];\n        Arrays.fill(last, -1);\n        int maxLen = 0, l = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (last[c] >= l) l = last[c] + 1;\n            last[c] = r;\n            maxLen = Math.max(maxLen, r - l + 1);\n        }\n        return maxLen;\n    }\n}",
      "python": "def lengthOfLongestSubstring(s: str) -> int:\n    last = {}\n    maxLen = l = 0\n    for r, c in enumerate(s):\n        if c in last and last[c] >= l:\n            l = last[c] + 1\n        last[c] = r\n        maxLen = max(maxLen, r - l + 1)\n    return maxLen",
      "javascript": "function lengthOfLongestSubstring(s) {\n    const last = new Map();\n    let maxLen = 0, l = 0;\n    for (let r = 0; r < s.length; r++) {\n        const c = s[r];\n        if (last.has(c) && last.get(c) >= l) {\n            l = last.get(c) + 1;\n        }\n        last.set(c, r);\n        maxLen = Math.max(maxLen, r - l + 1);\n    }\n    return maxLen;\n}"
    },
    "notes": "Crucial trick: update `l = max(l, last[c] + 1)` so that the left pointer never moves backwards."
  },
  {
    "id": "arr_19",
    "section": "arrays-strings",
    "order": 19,
    "title": "Group anagrams",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Hash Map",
      "Canonical Key Hashing"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Apple",
      "Uber"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/group-anagrams/",
    "videoUrl": "https://www.youtube.com/embed/vzdNOK2oB2E",
    "visualizationType": "two-pointer",
    "description": "Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.",
    "examples": [
      {
        "input": "strs = [\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"]",
        "output": "[[\"bat\"], [\"nat\", \"tan\"], [\"ate\", \"eat\", \"tea\"]]"
      },
      {
        "input": "strs = [\"\"]",
        "output": "[[\"\"]]"
      }
    ],
    "bruteForce": {
      "intuition": "Compare every string with every other string by checking isAnagram.",
      "timeComplexity": "O(N² * K)",
      "spaceComplexity": "O(N * K)",
      "explanation": "N^2 pairwise anagram checks."
    },
    "optimized": {
      "intuition": "Use a HashMap mapping a canonical sorted string (or frequency tuple) to a list of strings: Map<String, List<String>>.",
      "timeComplexity": "O(N * K log K)",
      "spaceComplexity": "O(N * K)",
      "explanation": "For each word of length K: sort characters to form canonical key; append word to map[key]."
    },
    "solutions": {
      "cpp": "vector<vector<string>> groupAnagrams(vector<string>& strs) {\n    unordered_map<string, vector<string>> map;\n    for (string& s : strs) {\n        string key = s;\n        sort(key.begin(), key.end());\n        map[key].push_back(s);\n    }\n    vector<vector<string>> res;\n    for (auto& p : map) res.push_back(p.second);\n    return res;\n}",
      "java": "public class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        Map<String, List<String>> map = new HashMap<>();\n        for (String s : strs) {\n            char[] chars = s.toCharArray();\n            Arrays.sort(chars);\n            String key = new String(chars);\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);\n        }\n        return new ArrayList<>(map.values());\n    }\n}",
      "python": "def groupAnagrams(strs: list[str]) -> list[list[str]]:\n    groups = collections.defaultdict(list)\n    for s in strs:\n        key = ''.join(sorted(s))\n        groups[key].append(s)\n    return list(groups.values())",
      "javascript": "function groupAnagrams(strs) {\n    const map = new Map();\n    for (const s of strs) {\n        const key = s.split('').sort().join('');\n        if (!map.has(key)) map.set(key, []);\n        map.get(key).push(s);\n    }\n    return Array.from(map.values());\n}"
    },
    "notes": "For O(N * K) linear performance, build the key as a frequency string: `#1#0#2...` rather than sorting."
  },
  {
    "id": "arr_20",
    "section": "arrays-strings",
    "order": 20,
    "title": "Minimum window substring",
    "difficulty": "Hard",
    "priority": "★★★ Must Do",
    "patterns": [
      "Sliding Window",
      "Frequency Matching"
    ],
    "companies": [
      "Facebook",
      "Amazon",
      "LinkedIn",
      "Microsoft",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/minimum-window-substring/",
    "videoUrl": "https://www.youtube.com/embed/jSto0O4AJbM",
    "visualizationType": "sliding-window",
    "description": "Given two strings `s` and `t` of lengths `m` and `n` respectively, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window. If there is no such substring, return the empty string `\"\"`.",
    "examples": [
      {
        "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
        "output": "\"BANC\""
      },
      {
        "input": "s = \"a\", t = \"a\"",
        "output": "\"a\""
      },
      {
        "input": "s = \"a\", t = \"aa\"",
        "output": "\"\""
      }
    ],
    "bruteForce": {
      "intuition": "Check all substrings s[i..j] and test whether each contains all characters of t with sufficient frequencies.",
      "timeComplexity": "O(M² * N)",
      "spaceComplexity": "O(M + N)",
      "explanation": "Evaluates M^2 substrings against character frequency table."
    },
    "optimized": {
      "intuition": "Sliding window with two pointers: expand `right` until all required characters are satisfied (`matched == required`). Then contract `left` to minimize window length.",
      "timeComplexity": "O(M + N)",
      "spaceComplexity": "O(1) (fixed 128 character table)",
      "explanation": "Both left and right pointers advance at most M times, yielding optimal O(M) processing."
    },
    "solutions": {
      "cpp": "string minWindow(string s, string t) {\n    vector<int> map(128, 0);\n    for (char c : t) map[c]++;\n    int count = t.size(), start = 0, minLen = INT_MAX, minStart = 0;\n    for (int end = 0; end < s.size(); end++) {\n        if (map[s[end]]-- > 0) count--;\n        while (count == 0) {\n            if (end - start + 1 < minLen) {\n                minLen = end - start + 1;\n                minStart = start;\n            }\n            if (++map[s[start++]] > 0) count++;\n        }\n    }\n    return minLen == INT_MAX ? \"\" : s.substr(minStart, minLen);\n}",
      "java": "public class Solution {\n    public String minWindow(String s, String t) {\n        int[] map = new int[128];\n        for (char c : t.toCharArray()) map[c]++;\n        int count = t.length(), start = 0, minLen = Integer.MAX_VALUE, minStart = 0;\n\n        for (int end = 0; end < s.length(); end++) {\n            if (map[s.charAt(end)]-- > 0) count--;\n            while (count == 0) {\n                if (end - start + 1 < minLen) {\n                    minLen = end - start + 1;\n                    minStart = start;\n                }\n                if (++map[s.charAt(start++)] > 0) count++;\n            }\n        }\n        return minLen == Integer.MAX_VALUE ? \"\" : s.substring(minStart, minStart + minLen);\n    }\n}",
      "python": "def minWindow(s: str, t: str) -> str:\n    need = collections.Counter(t)\n    missing = len(t)\n    start = minStart = 0\n    minLen = float('inf')\n\n    for end, c in enumerate(s):\n        if need[c] > 0: missing -= 1\n        need[c] -= 1\n        while missing == 0:\n            if end - start + 1 < minLen:\n                minLen = end - start + 1\n                minStart = start\n            need[s[start]] += 1\n            if need[s[start]] > 0: missing += 1\n            start += 1\n    return \"\" if minLen == float('inf') else s[minStart:minStart + minLen]",
      "javascript": "function minWindow(s, t) {\n    const map = new Array(128).fill(0);\n    for (let i = 0; i < t.length; i++) map[t.charCodeAt(i)]++;\n    let count = t.length, start = 0, minLen = Infinity, minStart = 0;\n\n    for (let end = 0; end < s.length; end++) {\n        if (map[s.charCodeAt(end)]-- > 0) count--;\n        while (count === 0) {\n            if (end - start + 1 < minLen) {\n                minLen = end - start + 1;\n                minStart = start;\n            }\n            if (++map[s.charCodeAt(start++)] > 0) count++;\n        }\n    }\n    return minLen === Infinity ? \"\" : s.substring(minStart, minStart + minLen);\n}"
    },
    "notes": "Classic template for complex sliding window problems requiring character inventory satisfaction."
  }
];

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.ARRAY_PROBLEMS = ARRAY_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.ARRAY_PROBLEMS = ARRAY_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ARRAY_PROBLEMS };
}
