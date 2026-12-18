// ==========================================================================
// Generator: js/data-arrays.js (20 Arrays & Strings Questions from PDF)
// ==========================================================================

const fs = require('fs');
const path = require('path');

const ARRAY_PROBLEMS = [
  {
    id: "arr_1",
    section: "arrays-strings",
    order: 1,
    title: "Find largest and second largest element",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Array Traversal", "Single Pass Tracking"],
    companies: ["Amazon", "TCS", "Infosys", "Wipro", "Cognizant"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/second-largest3735/1",
    videoUrl: "https://www.youtube.com/embed/37E9ckMDdTk",
    visualizationType: "two-pointer",
    description: "Given an array of integers `nums`, find the largest and second distinct largest elements in the array. If the second largest element does not exist (all elements identical or length < 2), return -1 for the second largest.",
    examples: [
      { input: "nums = [12, 35, 1, 10, 34, 1]", output: "[35, 34]" },
      { input: "nums = [10, 10, 10]", output: "[10, -1]" }
    ],
    bruteForce: {
      intuition: "Sort the array in descending order and pick the first element, then scan for the first element smaller than the largest.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      explanation: "Sorting takes O(N log N). Finding distinct second largest takes at most O(N) additional steps."
    },
    optimized: {
      intuition: "Maintain two variables (largest, secondLargest) in a single linear scan.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "Initialize largest = -INF, secondLargest = -INF. For each x: if x > largest: secondLargest = largest, largest = x. Else if x > secondLargest and x != largest: secondLargest = x."
    },
    solutions: {
      cpp: `vector<int> getLargestAndSecond(vector<int>& nums) {
    int first = -1, second = -1;
    for (int x : nums) {
        if (x > first) {
            second = first;
            first = x;
        } else if (x > second && x != first) {
            second = x;
        }
    }
    return {first, second};
}`,
      java: `public class Solution {
    public int[] getLargestAndSecond(int[] nums) {
        int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int x : nums) {
            if (x > first) {
                second = first;
                first = x;
            } else if (x > second && x != first) {
                second = x;
            }
        }
        return new int[]{first, second == Integer.MIN_VALUE ? -1 : second};
    }
}`,
      python: `def getLargestAndSecond(nums: list[int]) -> list[int]:
    first, second = -float('inf'), -float('inf')
    for x in nums:
        if x > first:
            second, first = first, x
        elif x > second and x != first:
            second = x
    return [first, -1 if second == -float('inf') else second]`,
      javascript: `function getLargestAndSecond(nums) {
    let first = -Infinity, second = -Infinity;
    for (const x of nums) {
        if (x > first) {
            second = first;
            first = x;
        } else if (x > second && x !== first) {
            second = x;
        }
    }
    return [first, second === -Infinity ? -1 : second];
}`
    },
    notes: "Watch out for arrays containing all equal elements or negative values; ensure strict inequality x != first to find distinct elements."
  },
  {
    id: "arr_2",
    section: "arrays-strings",
    order: 2,
    title: "Reverse an array in-place",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Two Pointers", "In-Place Swap"],
    companies: ["Amazon", "Microsoft", "Adobe", "Accenture"],
    leetcodeUrl: "https://leetcode.com/problems/reverse-string/",
    videoUrl: "https://www.youtube.com/embed/D3CUvwabafc",
    visualizationType: "two-pointer",
    description: "Write a function that reverses an array in-place with O(1) extra memory.",
    examples: [
      { input: "nums = [1, 2, 3, 4, 5]", output: "[5, 4, 3, 2, 1]" },
      { input: "nums = [4, 2]", output: "[2, 4]" }
    ],
    bruteForce: {
      intuition: "Create a new array and copy elements backwards.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Requires allocating an auxiliary array of size N."
    },
    optimized: {
      intuition: "Use two pointers converging from both ends, swapping elements until they meet in the middle.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "left = 0, right = N - 1. While left < right: swap(nums[left], nums[right]); left++; right--."
    },
    solutions: {
      cpp: `void reverseArray(vector<int>& nums) {
    int left = 0, right = nums.size() - 1;
    while (left < right) {
        swap(nums[left++], nums[right--]);
    }
}`,
      java: `public class Solution {
    public void reverseArray(int[] nums) {
        int left = 0, right = nums.length - 1;
        while (left < right) {
            int t = nums[left];
            nums[left++] = nums[right];
            nums[right--] = t;
        }
    }
}`,
      python: `def reverseArray(nums: list[int]) -> None:
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1`,
      javascript: `function reverseArray(nums) {
    let left = 0, right = nums.length - 1;
    while (left < right) {
        const t = nums[left];
        nums[left++] = nums[right];
        nums[right--] = t;
    }
    return nums;
}`
    },
    notes: "Foundation for string reversal, palindrome checks, and rotating arrays."
  },
  {
    id: "arr_3",
    section: "arrays-strings",
    order: 3,
    title: "Move all zeros to the end",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Two Pointers", "Partition"],
    companies: ["Facebook", "Microsoft", "Bloomberg", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/move-zeroes/",
    videoUrl: "https://www.youtube.com/embed/aayNRwUN3Do",
    visualizationType: "two-pointer",
    description: "Given an integer array `nums`, move all `0`s to the end of it while maintaining the relative order of the non-zero elements in-place.",
    examples: [
      { input: "nums = [0, 1, 0, 3, 12]", output: "[1, 3, 12, 0, 0]" },
      { input: "nums = [0]", output: "[0]" }
    ],
    bruteForce: {
      intuition: "Copy all non-zero elements to a temp array, then fill the remainder with zeros.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Uses auxiliary memory violating in-place requirement."
    },
    optimized: {
      intuition: "Maintain a pointer `insertPos` for the next non-zero element; swap with current element whenever a non-zero is found.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "Single pass: if nums[i] != 0, swap nums[i] and nums[insertPos++] in O(1) space."
    },
    solutions: {
      cpp: `void moveZeroes(vector<int>& nums) {
    int insertPos = 0;
    for (int i = 0; i < nums.size(); i++) {
        if (nums[i] != 0) {
            swap(nums[insertPos++], nums[i]);
        }
    }
}`,
      java: `public class Solution {
    public void moveZeroes(int[] nums) {
        int insertPos = 0;
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] != 0) {
                int temp = nums[insertPos];
                nums[insertPos++] = nums[i];
                nums[i] = temp;
            }
        }
    }
}`,
      python: `def moveZeroes(nums: list[int]) -> None:
    insertPos = 0
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[insertPos], nums[i] = nums[i], nums[insertPos]
            insertPos += 1`,
      javascript: `function moveZeroes(nums) {
    let insertPos = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            const temp = nums[insertPos];
            nums[insertPos++] = nums[i];
            nums[i] = temp;
        }
    }
    return nums;
}`
    },
    notes: "Avoid unnecessary self-swaps by adding condition `if (i != insertPos)`."
  },
  {
    id: "arr_4",
    section: "arrays-strings",
    order: 4,
    title: "Remove duplicates from a sorted array",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Two Pointers", "Slow & Fast"],
    companies: ["Facebook", "Microsoft", "Amazon", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    videoUrl: "https://www.youtube.com/embed/DEJAZBq0FDA",
    visualizationType: "two-pointer",
    description: "Given an integer array `nums` sorted in non-decreasing order, remove duplicates in-place such that each unique element appears only once. Return the number of unique elements `k`.",
    examples: [
      { input: "nums = [1, 1, 2]", output: "k = 2, nums = [1, 2, ...]" },
      { input: "nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]", output: "k = 5, nums = [0, 1, 2, 3, 4, ...]" }
    ],
    bruteForce: {
      intuition: "Insert elements into a LinkedHashSet and copy back.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Uses extra memory."
    },
    optimized: {
      intuition: "Slow pointer `i` points to the last placed unique element; fast pointer `j` scans ahead.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "Whenever nums[j] != nums[i], increment i and assign nums[i] = nums[j]. Returns i + 1."
    },
    solutions: {
      cpp: `int removeDuplicates(vector<int>& nums) {
    if (nums.empty()) return 0;
    int i = 0;
    for (int j = 1; j < nums.size(); j++) {
        if (nums[j] != nums[i]) {
            nums[++i] = nums[j];
        }
    }
    return i + 1;
}`,
      java: `public class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        int i = 0;
        for (int j = 1; j < nums.length; j++) {
            if (nums[j] != nums[i]) {
                nums[++i] = nums[j];
            }
        }
        return i + 1;
    }
}`,
      python: `def removeDuplicates(nums: list[int]) -> int:
    if not nums: return 0
    i = 0
    for j in range(1, len(nums)):
        if nums[j] != nums[i]:
            i += 1
            nums[i] = nums[j]
    return i + 1`,
      javascript: `function removeDuplicates(nums) {
    if (nums.length === 0) return 0;
    let i = 0;
    for (let j = 1; j < nums.length; j++) {
        if (nums[j] !== nums[i]) {
            nums[++i] = nums[j];
        }
    }
    return i + 1;
}`
    },
    notes: "Since array is already sorted, all duplicates are adjacent."
  },
  {
    id: "arr_5",
    section: "arrays-strings",
    order: 5,
    title: "Find the missing number from 1 to N",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Math (Gauss Sum)", "Bitwise XOR"],
    companies: ["Amazon", "Microsoft", "Apple", "Oracle"],
    leetcodeUrl: "https://leetcode.com/problems/missing-number/",
    videoUrl: "https://www.youtube.com/embed/WnPLSRLSANE",
    visualizationType: "two-pointer",
    description: "Given an array `nums` containing `n` distinct numbers taken from `0` to `n` (or `1` to `N`), find the one number in the range that is missing from the array.",
    examples: [
      { input: "nums = [3, 0, 1]", output: "2" },
      { input: "nums = [9, 6, 4, 2, 3, 5, 7, 0, 1]", output: "8" }
    ],
    bruteForce: {
      intuition: "Sort array and verify if nums[i] == i, or use a boolean visited array.",
      timeComplexity: "O(N log N) / O(N)",
      spaceComplexity: "O(1) / O(N)",
      explanation: "Sorting takes O(N log N); boolean array takes O(N) memory."
    },
    optimized: {
      intuition: "Use XOR property (x ^ x = 0 and x ^ 0 = x) or mathematical formula N * (N + 1) / 2.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "XOR all numbers from 0 to n with all numbers present in nums; the remaining value is the missing number with zero integer overflow risk."
    },
    solutions: {
      cpp: `int missingNumber(vector<int>& nums) {
    int res = nums.size();
    for (int i = 0; i < nums.size(); i++) {
        res ^= i ^ nums[i];
    }
    return res;
}`,
      java: `public class Solution {
    public int missingNumber(int[] nums) {
        int xor = nums.length;
        for (int i = 0; i < nums.length; i++) {
            xor ^= i ^ nums[i];
        }
        return xor;
    }
}`,
      python: `def missingNumber(nums: list[int]) -> int:
    xor = len(nums)
    for i, x in enumerate(nums):
        xor ^= i ^ x
    return xor`,
      javascript: `function missingNumber(nums) {
    let xor = nums.length;
    for (let i = 0; i < nums.length; i++) {
        xor ^= i ^ nums[i];
    }
    return xor;
}`
    },
    notes: "Bitwise XOR is preferred over mathematical sum in languages without arbitrary precision to avoid 32-bit integer overflow."
  },
  {
    id: "arr_6",
    section: "arrays-strings",
    order: 6,
    title: "Find duplicate/repeating elements",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Floyd's Tortoise & Hare", "Array Index Negation"],
    companies: ["Amazon", "Microsoft", "Google", "Qualcomm"],
    leetcodeUrl: "https://leetcode.com/problems/find-the-duplicate-number/",
    videoUrl: "https://www.youtube.com/embed/wjYnzkAhcNk",
    visualizationType: "fast-slow",
    description: "Given an array of integers `nums` containing `n + 1` integers where each integer is in the range `[1, n]` inclusive. Prove that at least one duplicate number must exist, and find that duplicate without modifying the array in O(1) space.",
    examples: [
      { input: "nums = [1, 3, 4, 2, 2]", output: "2" },
      { input: "nums = [3, 1, 3, 4, 2]", output: "3" }
    ],
    bruteForce: {
      intuition: "Use a HashSet to detect previously seen numbers, or sort the array.",
      timeComplexity: "O(N) / O(N log N)",
      spaceComplexity: "O(N) / O(1)",
      explanation: "Violates either the O(1) space or read-only array constraint."
    },
    optimized: {
      intuition: "Treat array indices as linked list pointers (i -> nums[i]). The duplicate number forms the entrance of a cycle. Apply Floyd's Cycle Detection.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "Phase 1: slow = nums[slow], fast = nums[nums[fast]] until meeting. Phase 2: slow = 0; advance both by 1 step until they collide at the duplicate."
    },
    solutions: {
      cpp: `int findDuplicate(vector<int>& nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);

    slow = nums[0];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
      java: `public class Solution {
    public int findDuplicate(int[] nums) {
        int slow = nums[0], fast = nums[0];
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);

        slow = nums[0];
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
}`,
      python: `def findDuplicate(nums: list[int]) -> int:
    slow = fast = nums[0]
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast: break
    slow = nums[0]
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow`,
      javascript: `function findDuplicate(nums) {
    let slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow !== fast);

    slow = nums[0];
    while (slow !== fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`
    },
    notes: "Pigeonhole principle guarantees at least one duplicate when n + 1 numbers range between 1 and n."
  },
  {
    id: "arr_7",
    section: "arrays-strings",
    order: 7,
    title: "Two Sum",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Hash Map", "Complement Search"],
    companies: ["Amazon", "Google", "Apple", "Meta", "Bloomberg"],
    leetcodeUrl: "https://leetcode.com/problems/two-sum/",
    videoUrl: "https://www.youtube.com/embed/KLlXCFG5TnA",
    visualizationType: "two-pointer",
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
    examples: [
      { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]" },
      { input: "nums = [3, 2, 4], target = 6", output: "[1, 2]" }
    ],
    bruteForce: {
      intuition: "Check every pair (i, j) with two nested loops.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Iterates through N*(N-1)/2 pairs."
    },
    optimized: {
      intuition: "Store seen numbers in a Hash Map mapping `value -> index` to look up the complement in O(1).",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "For each x at index i: if (target - x) in map, return [map[target - x], i]. Else map[x] = i."
    },
    solutions: {
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); i++) {
        int comp = target - nums[i];
        if (seen.count(comp)) return {seen[comp], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
      java: `public class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int comp = target - nums[i];
            if (map.containsKey(comp)) return new int[]{map.get(comp), i};
            map.put(nums[i], i);
        }
        return new int[]{-1, -1};
    }
}`,
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        comp = target - x
        if comp in seen: return [seen[comp], i]
        seen[x] = i
    return []`,
      javascript: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const comp = target - nums[i];
        if (map.has(comp)) return [map.get(comp), i];
        map.set(nums[i], i);
    }
    return [];
}`
    },
    notes: "The benchmark question for hash map complement lookups."
  },
  {
    id: "arr_8",
    section: "arrays-strings",
    order: 8,
    title: "Maximum subarray sum (Kadane's Algorithm)",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Kadane's Algorithm", "Dynamic Programming"],
    companies: ["Amazon", "Microsoft", "LinkedIn", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/maximum-subarray/",
    videoUrl: "https://www.youtube.com/embed/5WZl3MMT0Eg",
    visualizationType: "dp-grid",
    description: "Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    examples: [
      { input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]", output: "6 (subarray [4, -1, 2, 1])" },
      { input: "nums = [1]", output: "1" }
    ],
    bruteForce: {
      intuition: "Calculate the sum of all possible subarrays starting at i and ending at j.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Evaluates all N*(N+1)/2 subarrays."
    },
    optimized: {
      intuition: "Kadane's Algorithm: At each index, decide whether to append current element to existing subarray or start a fresh subarray.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "currSum = max(nums[i], currSum + nums[i]); maxSum = max(maxSum, currSum)."
    },
    solutions: {
      cpp: `int maxSubArray(vector<int>& nums) {
    int curr = nums[0], maxS = nums[0];
    for (int i = 1; i < nums.size(); i++) {
        curr = max(nums[i], curr + nums[i]);
        maxS = max(maxS, curr);
    }
    return maxS;
}`,
      java: `public class Solution {
    public int maxSubArray(int[] nums) {
        int curr = nums[0], maxS = nums[0];
        for (int i = 1; i < nums.length; i++) {
            curr = Math.max(nums[i], curr + nums[i]);
            maxS = Math.max(maxS, curr);
        }
        return maxS;
    }
}`,
      python: `def maxSubArray(nums: list[int]) -> int:
    curr = maxS = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        maxS = max(maxS, curr)
    return maxS`,
      javascript: `function maxSubArray(nums) {
    let curr = nums[0], maxS = nums[0];
    for (let i = 1; i < nums.length; i++) {
        curr = Math.max(nums[i], curr + nums[i]);
        maxS = Math.max(maxS, curr);
    }
    return maxS;
}`
    },
    notes: "Works even if all numbers are negative because curr and maxS are initialized to nums[0]."
  },
  {
    id: "arr_9",
    section: "arrays-strings",
    order: 9,
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Greedy", "Single Pass Minimum Tracking"],
    companies: ["Amazon", "Google", "Apple", "Microsoft", "Goldman Sachs"],
    leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    videoUrl: "https://www.youtube.com/embed/1pkOGcDnx56",
    visualizationType: "two-pointer",
    description: "You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`-th day. Return the maximum profit you can achieve from buying on one day and selling on a future day.",
    examples: [
      { input: "prices = [7, 1, 5, 3, 6, 4]", output: "5 (Buy day 2 at 1, sell day 5 at 6)" },
      { input: "prices = [7, 6, 4, 3, 1]", output: "0" }
    ],
    bruteForce: {
      intuition: "Compare all pairs of buy day i and sell day j > i.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Iterates through all possible transaction combinations."
    },
    optimized: {
      intuition: "Track the minimum price seen so far as you iterate, and calculate profit if sold today.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "minPrice = min(minPrice, price); maxProfit = max(maxProfit, price - minPrice)."
    },
    solutions: {
      cpp: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, maxProfit = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        maxProfit = max(maxProfit, p - minPrice);
    }
    return maxProfit;
}`,
      java: `public class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE, maxProfit = 0;
        for (int p : prices) {
            minPrice = Math.min(minPrice, p);
            maxProfit = Math.max(maxProfit, p - minPrice);
        }
        return maxProfit;
    }
}`,
      python: `def maxProfit(prices: list[int]) -> int:
    minPrice, maxProfit = float('inf'), 0
    for p in prices:
        minPrice = min(minPrice, p)
        maxProfit = max(maxProfit, p - minPrice)
    return maxProfit`,
      javascript: `function maxProfit(prices) {
    let minPrice = Infinity, maxProfit = 0;
    for (const p of prices) {
        minPrice = Math.min(minPrice, p);
        maxProfit = Math.max(maxProfit, p - minPrice);
    }
    return maxProfit;
}`
    },
    notes: "Cannot sell before buying; greedy tracking of lowest price guarantees global optimal single trade."
  },
  {
    id: "arr_10",
    section: "arrays-strings",
    order: 10,
    title: "Merge two sorted arrays",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Two Pointers", "Merge from Back"],
    companies: ["Facebook", "Microsoft", "Amazon", "Bloomberg"],
    leetcodeUrl: "https://leetcode.com/problems/merge-sorted-array/",
    videoUrl: "https://www.youtube.com/embed/P1Ic85RarKY",
    visualizationType: "two-pointer",
    description: "Given two sorted integer arrays `nums1` and `nums2`, merge `nums2` into `nums1` as one sorted array. `nums1` has a size of `m + n`, where the first `m` elements denote valid entries and the last `n` elements are set to 0.",
    examples: [
      { input: "nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3", output: "[1, 2, 2, 3, 5, 6]" },
      { input: "nums1 = [1], m = 1, nums2 = [], n = 0", output: "[1]" }
    ],
    bruteForce: {
      intuition: "Copy nums2 into nums1 and call sort.",
      timeComplexity: "O((M + N) log(M + N))",
      spaceComplexity: "O(1)",
      explanation: "Does not exploit the pre-sorted property."
    },
    optimized: {
      intuition: "Fill from the back (index m + n - 1) using two pointers comparing the largest elements of nums1 and nums2.",
      timeComplexity: "O(M + N)",
      spaceComplexity: "O(1)",
      explanation: "Overwriting unused slots at the end of nums1 eliminates the need for auxiliary space or element shifting."
    },
    solutions: {
      cpp: `void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
    int p1 = m - 1, p2 = n - 1, k = m + n - 1;
    while (p2 >= 0) {
        if (p1 >= 0 && nums1[p1] > nums2[p2]) {
            nums1[k--] = nums1[p1--];
        } else {
            nums1[k--] = nums2[p2--];
        }
    }
}`,
      java: `public class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        int p1 = m - 1, p2 = n - 1, k = m + n - 1;
        while (p2 >= 0) {
            if (p1 >= 0 && nums1[p1] > nums2[p2]) {
                nums1[k--] = nums1[p1--];
            } else {
                nums1[k--] = nums2[p2--];
            }
        }
    }
}`,
      python: `def merge(nums1: list[int], m: int, nums2: list[int], n: int) -> None:
    p1, p2, k = m - 1, n - 1, m + n - 1
    while p2 >= 0:
        if p1 >= 0 and nums1[p1] > nums2[p2]:
            nums1[k] = nums1[p1]
            p1 -= 1
        else:
            nums1[k] = nums2[p2]
            p2 -= 1
        k -= 1`,
      javascript: `function merge(nums1, m, nums2, n) {
    let p1 = m - 1, p2 = n - 1, k = m + n - 1;
    while (p2 >= 0) {
        if (p1 >= 0 && nums1[p1] > nums2[p2]) {
            nums1[k--] = nums1[p1--];
        } else {
            nums1[k--] = nums2[p2--];
        }
    }
    return nums1;
}`
    },
    notes: "Loop condition is while (p2 >= 0); if nums1 runs out of elements first, remaining nums2 elements are placed directly."
  },
  {
    id: "arr_11",
    section: "arrays-strings",
    order: 11,
    title: "Rotate an array by K positions",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Array Reversal", "In-Place Rotation"],
    companies: ["Amazon", "Microsoft", "Cisco", "Paypal"],
    leetcodeUrl: "https://leetcode.com/problems/rotate-array/",
    videoUrl: "https://www.youtube.com/embed/BHr380Ghf30",
    visualizationType: "two-pointer",
    description: "Given an integer array `nums`, rotate the array to the right by `k` steps, where `k` is non-negative.",
    examples: [
      { input: "nums = [1, 2, 3, 4, 5, 6, 7], k = 3", output: "[5, 6, 7, 1, 2, 3, 4]" },
      { input: "nums = [-1, -100, 3, 99], k = 2", output: "[3, 99, -1, -100]" }
    ],
    bruteForce: {
      intuition: "Rotate 1 step to right K times, or copy to auxiliary array using (i + k) % n.",
      timeComplexity: "O(N * K) / O(N)",
      spaceComplexity: "O(1) / O(N)",
      explanation: "Repeated shift is O(N*K); auxiliary array requires O(N) memory."
    },
    optimized: {
      intuition: "Three reversals: 1) Reverse entire array. 2) Reverse first k elements. 3) Reverse remaining n - k elements.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "k = k % n. reverse(0, n-1) -> reverse(0, k-1) -> reverse(k, n-1). Exactly 3*N operations."
    },
    solutions: {
      cpp: `void rotate(vector<int>& nums, int k) {
    k %= nums.size();
    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
}`,
      java: `public class Solution {
    public void rotate(int[] nums, int k) {
        k %= nums.length;
        reverse(nums, 0, nums.length - 1);
        reverse(nums, 0, k - 1);
        reverse(nums, k, nums.length - 1);
    }
    private void reverse(int[] nums, int l, int r) {
        while (l < r) {
            int t = nums[l]; nums[l++] = nums[r]; nums[r--] = t;
        }
    }
}`,
      python: `def rotate(nums: list[int], k: int) -> None:
    k %= len(nums)
    def rev(l, r):
        while l < r:
            nums[l], nums[r] = nums[r], nums[l]
            l += 1; r -= 1
    rev(0, len(nums) - 1)
    rev(0, k - 1)
    rev(k, len(nums) - 1)`,
      javascript: `function rotate(nums, k) {
    k %= nums.length;
    function rev(l, r) {
        while (l < r) {
            const t = nums[l]; nums[l++] = nums[r]; nums[r--] = t;
        }
    }
    rev(0, nums.length - 1);
    rev(0, k - 1);
    rev(k, nums.length - 1);
    return nums;
}`
    },
    notes: "Always compute `k = k % n` first to handle cases where k >= array length."
  },
  {
    id: "arr_12",
    section: "arrays-strings",
    order: 12,
    title: "Find intersection and union",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Two Pointers", "Hash Set"],
    companies: ["Google", "Amazon", "Facebook", "LinkedIn"],
    leetcodeUrl: "https://leetcode.com/problems/intersection-of-two-arrays/",
    videoUrl: "https://www.youtube.com/embed/wKmV3uWvTNo",
    visualizationType: "two-pointer",
    description: "Given two integer arrays `nums1` and `nums2`, return an array of their intersection. Each element in the result must be unique and returned in any order.",
    examples: [
      { input: "nums1 = [1, 2, 2, 1], nums2 = [2, 2]", output: "[2]" },
      { input: "nums1 = [4, 9, 5], nums2 = [9, 4, 9, 8, 4]", output: "[4, 9]" }
    ],
    bruteForce: {
      intuition: "For every element in nums1, scan nums2 to see if it exists.",
      timeComplexity: "O(M * N)",
      spaceComplexity: "O(1)",
      explanation: "Nested loop checking."
    },
    optimized: {
      intuition: "Put elements of nums1 into a HashSet. Iterate over nums2: if element is present in set, add to result and remove from set to guarantee uniqueness.",
      timeComplexity: "O(M + N)",
      spaceComplexity: "O(M)",
      explanation: "Set lookups and insertions are O(1) expected."
    },
    solutions: {
      cpp: `vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {
    unordered_set<int> s(nums1.begin(), nums1.end());
    vector<int> res;
    for (int x : nums2) {
        if (s.erase(x)) res.push_back(x);
    }
    return res;
}`,
      java: `public class Solution {
    public int[] intersection(int[] nums1, int[] nums2) {
        Set<Integer> set1 = new HashSet<>();
        for (int n : nums1) set1.add(n);
        Set<Integer> res = new HashSet<>();
        for (int n : nums2) {
            if (set1.contains(n)) res.add(n);
        }
        int[] out = new int[res.size()];
        int idx = 0;
        for (int n : res) out[idx++] = n;
        return out;
    }
}`,
      python: `def intersection(nums1: list[int], nums2: list[int]) -> list[int]:
    return list(set(nums1) & set(nums2))`,
      javascript: `function intersection(nums1, nums2) {
    const s1 = new Set(nums1);
    const res = new Set();
    for (const x of nums2) {
        if (s1.has(x)) res.add(x);
    }
    return Array.from(res);
}`
    },
    notes: "If arrays are sorted, two pointers can find intersection in O(M + N) time and O(1) extra space."
  },
  {
    id: "arr_13",
    section: "arrays-strings",
    order: 13,
    title: "Product of array except self",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Prefix & Suffix Products", "Array Accumulation"],
    companies: ["Amazon", "Apple", "Facebook", "Microsoft", "Asana"],
    leetcodeUrl: "https://leetcode.com/problems/product-of-array-except-self/",
    videoUrl: "https://www.youtube.com/embed/bNvIQI2wAjk",
    visualizationType: "two-pointer",
    description: "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`. You must write an algorithm that runs in O(N) time and without using division.",
    examples: [
      { input: "nums = [1, 2, 3, 4]", output: "[24, 12, 8, 6]" },
      { input: "nums = [-1, 1, 0, -3, 3]", output: "[0, 0, 9, 0, 0]" }
    ],
    bruteForce: {
      intuition: "For each index i, multiply all numbers where j != i.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Computes prefix products repeatedly."
    },
    optimized: {
      intuition: "First pass: store prefix products in result. Second pass: maintain a running suffix product and multiply with prefix product.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) Aux Space (output array does not count)",
      explanation: "res[i] = prefix[i-1] * suffix[i+1]."
    },
    solutions: {
      cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> res(n, 1);
    for (int i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];
    int suff = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= suff;
        suff *= nums[i];
    }
    return res;
}`,
      java: `public class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        res[0] = 1;
        for (int i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];
        int suff = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= suff;
            suff *= nums[i];
        }
        return res;
    }
}`,
      python: `def productExceptSelf(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [1] * n
    for i in range(1, n):
        res[i] = res[i - 1] * nums[i - 1]
    suff = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suff
        suff *= nums[i]
    return res`,
      javascript: `function productExceptSelf(nums) {
    const n = nums.length;
    const res = new Array(n).fill(1);
    for (let i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];
    let suff = 1;
    for (let i = n - 1; i >= 0; i--) {
        res[i] *= suff;
        suff *= nums[i];
    }
    return res;
}`
    },
    notes: "Division is strictly prohibited due to division-by-zero edge cases with multiple zeros."
  },
  {
    id: "arr_14",
    section: "arrays-strings",
    order: 14,
    title: "Longest consecutive sequence",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Hash Set", "Sequence Boundary Tracking"],
    companies: ["Google", "Amazon", "Spotify", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/longest-consecutive-sequence/",
    videoUrl: "https://www.youtube.com/embed/P6RZZMu_maU",
    visualizationType: "two-pointer",
    description: "Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(N) time.",
    examples: [
      { input: "nums = [100, 4, 200, 1, 3, 2]", output: "4 (Sequence [1, 2, 3, 4])" },
      { input: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]", output: "9" }
    ],
    bruteForce: {
      intuition: "Sort the array and count adjacent elements with difference 1.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      explanation: "Sorting dominates runtime, violating the O(N) constraint."
    },
    optimized: {
      intuition: "Insert all numbers into a HashSet. Only start counting sequence length if `(x - 1)` is NOT in the set (indicating `x` is the sequence origin).",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Each number is visited at most twice (once in outer loop, once during streak expansion), achieving linear amortized O(N) time."
    },
    solutions: {
      cpp: `int longestConsecutive(vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    int maxLen = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int curr = x, len = 1;
            while (s.count(curr + 1)) {
                curr++; len++;
            }
            maxLen = max(maxLen, len);
        }
    }
    return maxLen;
}`,
      java: `public class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int x : nums) set.add(x);
        int maxLen = 0;
        for (int x : set) {
            if (!set.contains(x - 1)) {
                int curr = x, len = 1;
                while (set.contains(curr + 1)) {
                    curr++; len++;
                }
                maxLen = Math.max(maxLen, len);
            }
        }
        return maxLen;
    }
}`,
      python: `def longestConsecutive(nums: list[int]) -> int:
    s = set(nums)
    maxLen = 0
    for x in s:
        if x - 1 not in s:
            curr, count = x, 1
            while curr + 1 in s:
                curr += 1
                count += 1
            maxLen = max(maxLen, count)
    return maxLen`,
      javascript: `function longestConsecutive(nums) {
    const set = new Set(nums);
    let maxLen = 0;
    for (const x of set) {
        if (!set.has(x - 1)) {
            let curr = x, len = 1;
            while (set.has(curr + 1)) {
                curr++; len++;
            }
            maxLen = Math.max(maxLen, len);
        }
    }
    return maxLen;
}`
    },
    notes: "Checking `!set.contains(x - 1)` prevents redundant O(N²) scanning of internal sequence elements."
  },
  {
    id: "arr_15",
    section: "arrays-strings",
    order: 15,
    title: "Majority element (Boyer–Moore)",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Boyer-Moore Voting", "Counter Cancellation"],
    companies: ["Amazon", "Microsoft", "Google", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/majority-element/",
    videoUrl: "https://www.youtube.com/embed/7pnhv842keE",
    visualizationType: "two-pointer",
    description: "Given an array `nums` of size `n`, return the majority element. The majority element is the element that appears more than `⌊n / 2⌋` times. You may assume that the majority element always exists in the array.",
    examples: [
      { input: "nums = [3, 2, 3]", output: "3" },
      { input: "nums = [2, 2, 1, 1, 1, 2, 2]", output: "2" }
    ],
    bruteForce: {
      intuition: "Count frequency of each element using a HashMap.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Requires auxiliary hash table storage."
    },
    optimized: {
      intuition: "Boyer-Moore Voting Algorithm: maintain a candidate and a counter. Pair off distinct elements; the majority element will survive.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "If count == 0, candidate = num. If num == candidate, count++; else count--."
    },
    solutions: {
      cpp: `int majorityElement(vector<int>& nums) {
    int candidate = 0, count = 0;
    for (int x : nums) {
        if (count == 0) candidate = x;
        count += (x == candidate) ? 1 : -1;
    }
    return candidate;
}`,
      java: `public class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0, count = 0;
        for (int x : nums) {
            if (count == 0) candidate = x;
            count += (x == candidate) ? 1 : -1;
        }
        return candidate;
    }
}`,
      python: `def majorityElement(nums: list[int]) -> int:
    candidate, count = 0, 0
    for x in nums:
        if count == 0: candidate = x
        count += 1 if x == candidate else -1
    return candidate`,
      javascript: `function majorityElement(nums) {
    let candidate = 0, count = 0;
    for (const x of nums) {
        if (count === 0) candidate = x;
        count += (x === candidate) ? 1 : -1;
    }
    return candidate;
}`
    },
    notes: "Requires > N/2 occurrences to guarantee candidate validity without a second verification pass."
  },
  {
    id: "arr_16",
    section: "arrays-strings",
    order: 16,
    title: "Valid palindrome",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Two Pointers", "String Normalization"],
    companies: ["Facebook", "Microsoft", "Apple", "Spotify"],
    leetcodeUrl: "https://leetcode.com/problems/valid-palindrome/",
    videoUrl: "https://www.youtube.com/embed/0qacb07ftvw",
    visualizationType: "two-pointer",
    description: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.",
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: "true" },
      { input: 's = "race a car"', output: "false" }
    ],
    bruteForce: {
      intuition: "Filter out non-alphanumeric characters into a new string, reverse it, and compare.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Creates new strings in memory."
    },
    optimized: {
      intuition: "Two pointers converging inward, skipping non-alphanumeric characters in-place.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "left = 0, right = s.length() - 1. Advance past non-alphanumeric chars; check lowercased character match."
    },
    solutions: {
      cpp: `bool isPalindrome(string s) {
    int l = 0, r = s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum(s[l])) l++;
        while (l < r && !isalnum(s[r])) r--;
        if (tolower(s[l++]) != tolower(s[r--])) return false;
    }
    return true;
}`,
      java: `public class Solution {
    public boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l++)) != Character.toLowerCase(s.charAt(r--))) return false;
        }
        return true;
    }
}`,
      python: `def isPalindrome(s: str) -> bool:
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum(): l += 1
        while l < r and not s[r].isalnum(): r -= 1
        if s[l].lower() != s[r].lower(): return False
        l += 1; r -= 1
    return True`,
      javascript: `function isPalindrome(s) {
    let l = 0, r = s.length - 1;
    const isAlnum = ch => /[a-z0-9]/i.test(ch);
    while (l < r) {
        while (l < r && !isAlnum(s[l])) l++;
        while (l < r && !isAlnum(s[r])) r--;
        if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
        l++; r--;
    }
    return true;
}`
    },
    notes: "Always guard internal skips with `while (l < r && !isalnum(s[l]))` to prevent index out of bounds."
  },
  {
    id: "arr_17",
    section: "arrays-strings",
    order: 17,
    title: "Check whether two strings are anagrams",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Frequency Bucket Array", "Hash Map"],
    companies: ["Amazon", "Uber", "Facebook", "Bloomberg"],
    leetcodeUrl: "https://leetcode.com/problems/valid-anagram/",
    videoUrl: "https://www.youtube.com/embed/9UtInBqnCgA",
    visualizationType: "two-pointer",
    description: "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise. An Anagram is a word formed by rearranging the letters of a different word using all the original letters exactly once.",
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: "true" },
      { input: 's = "rat", t = "car"', output: "false" }
    ],
    bruteForce: {
      intuition: "Sort both strings and compare if sorted strings are identical.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      explanation: "Sorting requires string conversions and O(N log N) comparisons."
    },
    optimized: {
      intuition: "Use an integer frequency array of size 26. Increment for chars in s and decrement for chars in t.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) (fixed 26-size array)",
      explanation: "If lengths differ, return false immediately. Single pass updates count; verify all values return 0."
    },
    solutions: {
      cpp: `bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int count[26] = {0};
    for (int i = 0; i < s.size(); i++) {
        count[s[i] - 'a']++;
        count[t[i] - 'a']--;
    }
    for (int x : count) if (x != 0) return false;
    return true;
}`,
      java: `public class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
            count[t.charAt(i) - 'a']--;
        }
        for (int x : count) if (x != 0) return false;
        return true;
    }
}`,
      python: `def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t): return False
    count = [0] * 26
    for c1, c2 in zip(s, t):
        count[ord(c1) - 97] += 1
        count[ord(c2) - 97] -= 1
    return all(x == 0 for x in count)`,
      javascript: `function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    const count = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
        count[s.charCodeAt(i) - 97]++;
        count[t.charCodeAt(i) - 97]--;
    }
    return count.every(x => x === 0);
}`
    },
    notes: "For Unicode support, swap the fixed array with a HashMap<Character, Integer>."
  },
  {
    id: "arr_18",
    section: "arrays-strings",
    order: 18,
    title: "Longest substring without repeating characters",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Sliding Window", "Last Seen Index Map"],
    companies: ["Amazon", "Microsoft", "Bloomberg", "Google", "Adobe"],
    leetcodeUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    videoUrl: "https://www.youtube.com/embed/wiGpQwVHdE0",
    visualizationType: "sliding-window",
    description: "Given a string `s`, find the length of the longest substring without repeating characters.",
    examples: [
      { input: 's = "abcabcbb"', output: "3 (Substring 'abc')" },
      { input: 's = "bbbbb"', output: "1 (Substring 'b')" },
      { input: 's = "pwwkew"', output: "3 (Substring 'wke')" }
    ],
    bruteForce: {
      intuition: "Check every substring s[i..j] to verify if all characters are unique.",
      timeComplexity: "O(N³)",
      spaceComplexity: "O(min(N, M))",
      explanation: "N^2 substrings multiplied by O(N) uniqueness verification."
    },
    optimized: {
      intuition: "Variable Sliding Window: maintain an array `lastSeen[128]` storing the most recent index of each character. Jump `left` forward whenever a duplicate is encountered.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) (fixed 128 ASCII array)",
      explanation: "left = max(left, lastSeen[c] + 1); maxLen = max(maxLen, right - left + 1); lastSeen[c] = right."
    },
    solutions: {
      cpp: `int lengthOfLongestSubstring(string s) {
    vector<int> last(128, -1);
    int maxLen = 0, l = 0;
    for (int r = 0; r < s.size(); r++) {
        if (last[s[r]] >= l) l = last[s[r]] + 1;
        last[s[r]] = r;
        maxLen = max(maxLen, r - l + 1);
    }
    return maxLen;
}`,
      java: `public class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] last = new int[128];
        Arrays.fill(last, -1);
        int maxLen = 0, l = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (last[c] >= l) l = last[c] + 1;
            last[c] = r;
            maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}`,
      python: `def lengthOfLongestSubstring(s: str) -> int:
    last = {}
    maxLen = l = 0
    for r, c in enumerate(s):
        if c in last and last[c] >= l:
            l = last[c] + 1
        last[c] = r
        maxLen = max(maxLen, r - l + 1)
    return maxLen`,
      javascript: `function lengthOfLongestSubstring(s) {
    const last = new Map();
    let maxLen = 0, l = 0;
    for (let r = 0; r < s.length; r++) {
        const c = s[r];
        if (last.has(c) && last.get(c) >= l) {
            l = last.get(c) + 1;
        }
        last.set(c, r);
        maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}`
    },
    notes: "Crucial trick: update `l = max(l, last[c] + 1)` so that the left pointer never moves backwards."
  },
  {
    id: "arr_19",
    section: "arrays-strings",
    order: 19,
    title: "Group anagrams",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Hash Map", "Canonical Key Hashing"],
    companies: ["Amazon", "Microsoft", "Apple", "Uber"],
    leetcodeUrl: "https://leetcode.com/problems/group-anagrams/",
    videoUrl: "https://www.youtube.com/embed/vzdNOK2oB2E",
    visualizationType: "two-pointer",
    description: "Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.",
    examples: [
      { input: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]', output: '[["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]' },
      { input: 'strs = [""]', output: '[[""]]' }
    ],
    bruteForce: {
      intuition: "Compare every string with every other string by checking isAnagram.",
      timeComplexity: "O(N² * K)",
      spaceComplexity: "O(N * K)",
      explanation: "N^2 pairwise anagram checks."
    },
    optimized: {
      intuition: "Use a HashMap mapping a canonical sorted string (or frequency tuple) to a list of strings: Map<String, List<String>>.",
      timeComplexity: "O(N * K log K)",
      spaceComplexity: "O(N * K)",
      explanation: "For each word of length K: sort characters to form canonical key; append word to map[key]."
    },
    solutions: {
      cpp: `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> map;
    for (string& s : strs) {
        string key = s;
        sort(key.begin(), key.end());
        map[key].push_back(s);
    }
    vector<vector<string>> res;
    for (auto& p : map) res.push_back(p.second);
    return res;
}`,
      java: `public class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        for (String s : strs) {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(map.values());
    }
}`,
      python: `def groupAnagrams(strs: list[str]) -> list[list[str]]:
    groups = collections.defaultdict(list)
    for s in strs:
        key = ''.join(sorted(s))
        groups[key].append(s)
    return list(groups.values())`,
      javascript: `function groupAnagrams(strs) {
    const map = new Map();
    for (const s of strs) {
        const key = s.split('').sort().join('');
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(s);
    }
    return Array.from(map.values());
}`
    },
    notes: "For O(N * K) linear performance, build the key as a frequency string: `#1#0#2...` rather than sorting."
  },
  {
    id: "arr_20",
    section: "arrays-strings",
    order: 20,
    title: "Minimum window substring",
    difficulty: "Hard",
    priority: "★★★ Must Do",
    patterns: ["Sliding Window", "Frequency Matching"],
    companies: ["Facebook", "Amazon", "LinkedIn", "Microsoft", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/minimum-window-substring/",
    videoUrl: "https://www.youtube.com/embed/jSto0O4AJbM",
    visualizationType: "sliding-window",
    description: "Given two strings `s` and `t` of lengths `m` and `n` respectively, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window. If there is no such substring, return the empty string `\"\"`.",
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
      { input: 's = "a", t = "a"', output: '"a"' },
      { input: 's = "a", t = "aa"', output: '""' }
    ],
    bruteForce: {
      intuition: "Check all substrings s[i..j] and test whether each contains all characters of t with sufficient frequencies.",
      timeComplexity: "O(M² * N)",
      spaceComplexity: "O(M + N)",
      explanation: "Evaluates M^2 substrings against character frequency table."
    },
    optimized: {
      intuition: "Sliding window with two pointers: expand `right` until all required characters are satisfied (`matched == required`). Then contract `left` to minimize window length.",
      timeComplexity: "O(M + N)",
      spaceComplexity: "O(1) (fixed 128 character table)",
      explanation: "Both left and right pointers advance at most M times, yielding optimal O(M) processing."
    },
    solutions: {
      cpp: `string minWindow(string s, string t) {
    vector<int> map(128, 0);
    for (char c : t) map[c]++;
    int count = t.size(), start = 0, minLen = INT_MAX, minStart = 0;
    for (int end = 0; end < s.size(); end++) {
        if (map[s[end]]-- > 0) count--;
        while (count == 0) {
            if (end - start + 1 < minLen) {
                minLen = end - start + 1;
                minStart = start;
            }
            if (++map[s[start++]] > 0) count++;
        }
    }
    return minLen == INT_MAX ? "" : s.substr(minStart, minLen);
}`,
      java: `public class Solution {
    public String minWindow(String s, String t) {
        int[] map = new int[128];
        for (char c : t.toCharArray()) map[c]++;
        int count = t.length(), start = 0, minLen = Integer.MAX_VALUE, minStart = 0;

        for (int end = 0; end < s.length(); end++) {
            if (map[s.charAt(end)]-- > 0) count--;
            while (count == 0) {
                if (end - start + 1 < minLen) {
                    minLen = end - start + 1;
                    minStart = start;
                }
                if (++map[s.charAt(start++)] > 0) count++;
            }
        }
        return minLen == Integer.MAX_VALUE ? "" : s.substring(minStart, minStart + minLen);
    }
}`,
      python: `def minWindow(s: str, t: str) -> str:
    need = collections.Counter(t)
    missing = len(t)
    start = minStart = 0
    minLen = float('inf')

    for end, c in enumerate(s):
        if need[c] > 0: missing -= 1
        need[c] -= 1
        while missing == 0:
            if end - start + 1 < minLen:
                minLen = end - start + 1
                minStart = start
            need[s[start]] += 1
            if need[s[start]] > 0: missing += 1
            start += 1
    return "" if minLen == float('inf') else s[minStart:minStart + minLen]`,
      javascript: `function minWindow(s, t) {
    const map = new Array(128).fill(0);
    for (let i = 0; i < t.length; i++) map[t.charCodeAt(i)]++;
    let count = t.length, start = 0, minLen = Infinity, minStart = 0;

    for (let end = 0; end < s.length; end++) {
        if (map[s.charCodeAt(end)]-- > 0) count--;
        while (count === 0) {
            if (end - start + 1 < minLen) {
                minLen = end - start + 1;
                minStart = start;
            }
            if (++map[s.charCodeAt(start++)] > 0) count++;
        }
    }
    return minLen === Infinity ? "" : s.substring(minStart, minStart + minLen);
}`
    },
    notes: "Classic template for complex sliding window problems requiring character inventory satisfaction."
  }
];

const targetPath = path.join(__dirname, '..', 'js', 'data-arrays.js');
const fileContent = `// Section 1: Arrays & Strings (20 Questions - From Placement Preparation PDF)\nconst ARRAY_PROBLEMS = ${JSON.stringify(ARRAY_PROBLEMS, null, 2)};\n\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = { ARRAY_PROBLEMS };\n}\n`;

fs.writeFileSync(targetPath, fileContent, 'utf8');
console.log('Successfully wrote js/data-arrays.js with 20 questions!');
