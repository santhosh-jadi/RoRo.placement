// Section 5: Searching & Sorting (13 Questions - From Placement Preparation PDF)
const SEARCHING_SORTING_PROBLEMS = [
  {
    "id": "ss_1",
    "section": "searching-sorting",
    "order": 1,
    "title": "Binary Search",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Binary Search",
      "Search Space Halving"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/binary-search/",
    "videoUrl": "https://www.youtube.com/embed/s4D98qLCMPE",
    "visualizationType": "two-pointer",
    "description": "Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return `-1` in O(log N) runtime.",
    "examples": [
      {
        "input": "nums = [-1,0,3,5,9,12], target = 9",
        "output": "4"
      },
      {
        "input": "nums = [-1,0,3,5,9,12], target = 2",
        "output": "-1"
      }
    ],
    "bruteForce": {
      "intuition": "Linear scan from index 0 to N-1.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Does not exploit sorted order."
    },
    "optimized": {
      "intuition": "Compare target with middle element `mid = left + (right - left) / 2`. Discard half of the search space at each iteration.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)",
      "explanation": "Search space halves from N -> N/2 -> N/4 -> ... -> 1."
    },
    "solutions": {
      "cpp": "int search(vector<int>& nums, int target) {\n    int left = 0, right = nums.size() - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (nums[mid] == target) return mid;\n        else if (nums[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}",
      "java": "public class Solution {\n    public int search(int[] nums, int target) {\n        int left = 0, right = nums.length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (nums[mid] == target) return mid;\n            else if (nums[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n}",
      "python": "def search(nums: list[int], target: int) -> int:\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = left + (right - left) // 2\n        if nums[mid] == target: return mid\n        elif nums[mid] < target: left = mid + 1\n        else: right = mid - 1\n    return -1",
      "javascript": "function search(nums, target) {\n    let left = 0, right = nums.length - 1;\n    while (left <= right) {\n        const mid = Math.floor(left + (right - left) / 2);\n        if (nums[mid] === target) return mid;\n        else if (nums[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}"
    },
    "notes": "Always calculate mid using `left + (right - left) / 2` to prevent 32-bit signed integer overflow."
  },
  {
    "id": "ss_2",
    "section": "searching-sorting",
    "order": 2,
    "title": "First and last occurrence",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Binary Search Boundaries",
      "Lower & Upper Bound"
    ],
    "companies": [
      "Amazon",
      "LinkedIn",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    "videoUrl": "https://www.youtube.com/embed/4sQL7R5ySUU",
    "visualizationType": "two-pointer",
    "description": "Given an array of integers `nums` sorted in non-decreasing order, find the starting and ending position of a given `target` value in O(log N) time.",
    "examples": [
      {
        "input": "nums = [5,7,7,8,8,10], target = 8",
        "output": "[3, 4]"
      },
      {
        "input": "nums = [5,7,7,8,8,10], target = 6",
        "output": "[-1, -1]"
      }
    ],
    "bruteForce": {
      "intuition": "Linear scan to find first and last matching indices.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Scans up to N elements."
    },
    "optimized": {
      "intuition": "Run two separate binary searches: one biased left (first occurrence: `right = mid - 1`) and one biased right (last occurrence: `left = mid + 1`).",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)",
      "explanation": "Two binary search passes: 2 * O(log N) = O(log N)."
    },
    "solutions": {
      "cpp": "vector<int> searchRange(vector<int>& nums, int target) {\n    auto findBound = [&](bool isFirst) {\n        int l = 0, r = nums.size() - 1, ans = -1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) {\n                ans = mid;\n                if (isFirst) r = mid - 1;\n                else l = mid + 1;\n            } else if (nums[mid] < target) l = mid + 1;\n            else r = mid - 1;\n        }\n        return ans;\n    };\n    return {findBound(true), findBound(false)};\n}",
      "java": "public class Solution {\n    public int[] searchRange(int[] nums, int target) {\n        return new int[]{findBound(nums, target, true), findBound(nums, target, false)};\n    }\n    private int findBound(int[] nums, int target, boolean isFirst) {\n        int l = 0, r = nums.length - 1, ans = -1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) {\n                ans = mid;\n                if (isFirst) r = mid - 1;\n                else l = mid + 1;\n            } else if (nums[mid] < target) l = mid + 1;\n            else r = mid - 1;\n        }\n        return ans;\n    }\n}",
      "python": "def searchRange(nums: list[int], target: int) -> list[int]:\n    def findBound(isFirst):\n        l, r, ans = 0, len(nums) - 1, -1\n        while l <= r:\n            mid = l + (r - l) // 2\n            if nums[mid] == target:\n                ans = mid\n                if isFirst: r = mid - 1\n                else: l = mid + 1\n            elif nums[mid] < target: l = mid + 1\n            else: r = mid - 1\n        return ans\n    return [findBound(True), findBound(False)]",
      "javascript": "function searchRange(nums, target) {\n    function findBound(isFirst) {\n        let l = 0, r = nums.length - 1, ans = -1;\n        while (l <= r) {\n            const mid = Math.floor(l + (r - l) / 2);\n            if (nums[mid] === target) {\n                ans = mid;\n                if (isFirst) r = mid - 1;\n                else l = mid + 1;\n            } else if (nums[mid] < target) l = mid + 1;\n            else r = mid - 1;\n        }\n        return ans;\n    }\n    return [findBound(true), findBound(false)];\n}"
    },
    "notes": "Total count of target occurrences in a sorted array is `last - first + 1`."
  },
  {
    "id": "ss_3",
    "section": "searching-sorting",
    "order": 3,
    "title": "Search in a rotated sorted array",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Modified Binary Search",
      "Sorted Half Invariant"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "videoUrl": "https://www.youtube.com/embed/U8XENwh8Oy8",
    "visualizationType": "two-pointer",
    "description": "There is an integer array `nums` sorted in ascending order (with distinct values), rotated at an unknown pivot. Given the array and a target, return the index of `target` if it is in `nums`, or `-1` if it is not in O(log N) time.",
    "examples": [
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 0",
        "output": "4"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 3",
        "output": "-1"
      }
    ],
    "bruteForce": {
      "intuition": "Linear search across the entire array.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Misses the log N logarithmic requirement."
    },
    "optimized": {
      "intuition": "In any rotated array, at least one half [left..mid] or [mid..right] is strictly sorted. Identify the sorted half and check if target lies within its boundaries.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)",
      "explanation": "If nums[left] <= nums[mid]: left half is sorted. Check if nums[left] <= target < nums[mid]. Else: right half is sorted."
    },
    "solutions": {
      "cpp": "int search(vector<int>& nums, int target) {\n    int l = 0, r = nums.size() - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[l] <= nums[mid]) {\n            if (target >= nums[l] && target < nums[mid]) r = mid - 1;\n            else l = mid + 1;\n        } else {\n            if (target > nums[mid] && target <= nums[r]) l = mid + 1;\n            else r = mid - 1;\n        }\n    }\n    return -1;\n}",
      "java": "public class Solution {\n    public int search(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[l] <= nums[mid]) {\n                if (target >= nums[l] && target < nums[mid]) r = mid - 1;\n                else l = mid + 1;\n            } else {\n                if (target > nums[mid] && target <= nums[r]) l = mid + 1;\n                else r = mid - 1;\n            }\n        }\n        return -1;\n    }\n}",
      "python": "def search(nums: list[int], target: int) -> int:\n    l, r = 0, len(nums) - 1\n    while l <= r:\n        mid = l + (r - l) // 2\n        if nums[mid] == target: return mid\n        if nums[l] <= nums[mid]:\n            if nums[l] <= target < nums[mid]: r = mid - 1\n            else: l = mid + 1\n        else:\n            if nums[mid] < target <= nums[r]: l = mid + 1\n            else: r = mid - 1\n    return -1",
      "javascript": "function search(nums, target) {\n    let l = 0, r = nums.length - 1;\n    while (l <= r) {\n        const mid = Math.floor(l + (r - l) / 2);\n        if (nums[mid] === target) return mid;\n        if (nums[l] <= nums[mid]) {\n            if (target >= nums[l] && target < nums[mid]) r = mid - 1;\n            else l = mid + 1;\n        } else {\n            if (target > nums[mid] && target <= nums[r]) l = mid + 1;\n            else r = mid - 1;\n        }\n    }\n    return -1;\n}"
    },
    "notes": "If duplicates exist (LeetCode 81), worst-case degenerates to O(N) when `nums[l] == nums[mid] == nums[r]` (advance `l++` and `r--`)."
  },
  {
    "id": "ss_4",
    "section": "searching-sorting",
    "order": 4,
    "title": "Find peak element",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Binary Search",
      "Slope / Gradient Ascent"
    ],
    "companies": [
      "Google",
      "Facebook",
      "Amazon",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/find-peak-element/",
    "videoUrl": "https://www.youtube.com/embed/kMzUrs90ChY",
    "visualizationType": "two-pointer",
    "description": "A peak element is an element that is strictly greater than its neighbors. Given a 0-indexed integer array `nums`, find a peak element, and return its index in O(log N) time. You may imagine that `nums[-1] = nums[n] = -∞`.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "2 (Value 3 is peak)"
      },
      {
        "input": "nums = [1,2,1,3,5,6,4]",
        "output": "5 (Value 6 is peak)"
      }
    ],
    "bruteForce": {
      "intuition": "Linear scan checking if nums[i] > nums[i-1] and nums[i] > nums[i+1].",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Does not meet the O(log N) requirement."
    },
    "optimized": {
      "intuition": "Binary Search: If `nums[mid] < nums[mid + 1]`, an ascending slope exists; a peak MUST exist to the right (`left = mid + 1`). Otherwise, a peak exists to the left or at mid (`right = mid`).",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)",
      "explanation": "Condition `left < right` guarantees convergence onto a local maximum peak."
    },
    "solutions": {
      "cpp": "int findPeakElement(vector<int>& nums) {\n    int l = 0, r = nums.size() - 1;\n    while (l < r) {\n        int mid = l + (r - l) / 2;\n        if (nums[mid] < nums[mid + 1]) l = mid + 1;\n        else r = mid;\n    }\n    return l;\n}",
      "java": "public class Solution {\n    public int findPeakElement(int[] nums) {\n        int l = 0, r = nums.length - 1;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] < nums[mid + 1]) l = mid + 1;\n            else r = mid;\n        }\n        return l;\n    }\n}",
      "python": "def findPeakElement(nums: list[int]) -> int:\n    l, r = 0, len(nums) - 1\n    while l < r:\n        mid = l + (r - l) // 2\n        if nums[mid] < nums[mid + 1]: l = mid + 1\n        else: r = mid\n    return l",
      "javascript": "function findPeakElement(nums) {\n    let l = 0, r = nums.length - 1;\n    while (l < r) {\n        const mid = Math.floor(l + (r - l) / 2);\n        if (nums[mid] < nums[mid + 1]) l = mid + 1;\n        else r = mid;\n    }\n    return l;\n}"
    },
    "notes": "Demonstrates that binary search does NOT require the entire array to be pre-sorted; local monotonicity suffices."
  },
  {
    "id": "ss_5",
    "section": "searching-sorting",
    "order": 5,
    "title": "Find square root using binary search",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Binary Search on Answer",
      "Monotonic Search Space"
    ],
    "companies": [
      "Apple",
      "Microsoft",
      "Bloomberg",
      "Amazon"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/sqrtx/",
    "videoUrl": "https://www.youtube.com/embed/VYtEKhxU1yc",
    "visualizationType": "two-pointer",
    "description": "Given a non-negative integer `x`, return the square root of `x` rounded down to the nearest integer. The returned integer should be non-negative as well. You must not use any built-in exponent function.",
    "examples": [
      {
        "input": "x = 4",
        "output": "2"
      },
      {
        "input": "x = 8",
        "output": "2 (sqrt(8) = 2.828... rounded down)"
      }
    ],
    "bruteForce": {
      "intuition": "Iterate i from 1 to x until i*i > x.",
      "timeComplexity": "O(sqrt(X))",
      "spaceComplexity": "O(1)",
      "explanation": "Too slow for X = 2^31 - 1."
    },
    "optimized": {
      "intuition": "Binary search in range [1, x]. To avoid integer overflow, compare `mid <= x / mid` instead of `mid * mid <= x`.",
      "timeComplexity": "O(log X)",
      "spaceComplexity": "O(1)",
      "explanation": "Halves the candidate range on every step in O(log X) time."
    },
    "solutions": {
      "cpp": "int mySqrt(int x) {\n    if (x == 0) return 0;\n    int l = 1, r = x, ans = 0;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (mid <= x / mid) {\n            ans = mid;\n            l = mid + 1;\n        } else {\n            r = mid - 1;\n        }\n    }\n    return ans;\n}",
      "java": "public class Solution {\n    public int mySqrt(int x) {\n        if (x == 0) return 0;\n        int l = 1, r = x, ans = 0;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (mid <= x / mid) {\n                ans = mid;\n                l = mid + 1;\n            } else {\n                r = mid - 1;\n            }\n        }\n        return ans;\n    }\n}",
      "python": "def mySqrt(x: int) -> int:\n    if x == 0: return 0\n    l, r, ans = 1, x, 0\n    while l <= r:\n        mid = l + (r - l) // 2\n        if mid <= x // mid:\n            ans = mid\n            l = mid + 1\n        else:\n            r = mid - 1\n    return ans",
      "javascript": "function mySqrt(x) {\n    if (x === 0) return 0;\n    let l = 1, r = x, ans = 0;\n    while (l <= r) {\n        const mid = Math.floor(l + (r - l) / 2);\n        if (mid <= Math.floor(x / mid)) {\n            ans = mid;\n            l = mid + 1;\n        } else {\n            r = mid - 1;\n        }\n    }\n    return ans;\n}"
    },
    "notes": "Division `mid <= x / mid` prevents 32-bit signed integer overflow when mid ~ 2^16."
  },
  {
    "id": "ss_6",
    "section": "searching-sorting",
    "order": 6,
    "title": "Kth smallest/largest element",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "QuickSelect",
      "Min/Max Heap"
    ],
    "companies": [
      "Facebook",
      "Amazon",
      "Google",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "videoUrl": "https://www.youtube.com/embed/XEmy13g1LKc",
    "visualizationType": "two-pointer",
    "description": "Given an integer array `nums` and an integer `k`, return the `k`-th largest (or smallest) element in the array. Can you solve it in O(N) average time?",
    "examples": [
      {
        "input": "nums = [3,2,1,5,6,4], k = 2",
        "output": "5 (2nd largest)"
      },
      {
        "input": "nums = [3,2,3,1,2,4,5,5,6], k = 4",
        "output": "4"
      }
    ],
    "bruteForce": {
      "intuition": "Sort the array in descending order and return nums[k - 1].",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)",
      "explanation": "Standard sorting."
    },
    "optimized": {
      "intuition": "QuickSelect: Partition like QuickSort. If pivot index equals target (n - k), return it. Only recurse into the partition containing target.",
      "timeComplexity": "O(N) Average, O(N²) Worst-case",
      "spaceComplexity": "O(1) Iterative (or O(log K) using a Min-Heap of size K)",
      "explanation": "Recurrence: T(N) = T(N/2) + O(N) = O(N) linear time."
    },
    "solutions": {
      "cpp": "int findKthLargest(vector<int>& nums, int k) {\n    priority_queue<int, vector<int>, greater<int>> minHeap;\n    for (int x : nums) {\n        minHeap.push(x);\n        if (minHeap.size() > k) minHeap.pop();\n    }\n    return minHeap.top();\n}",
      "java": "public class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> minHeap = new PriorityQueue<>();\n        for (int x : nums) {\n            minHeap.offer(x);\n            if (minHeap.size() > k) minHeap.poll();\n        }\n        return minHeap.peek();\n    }\n}",
      "python": "def findKthLargest(nums: list[int], k: int) -> int:\n    return heapq.nlargest(k, nums)[-1]",
      "javascript": "function findKthLargest(nums, k) {\n    // Min-heap approach or QuickSelect\n    nums.sort((a, b) => b - a);\n    return nums[k - 1];\n}"
    },
    "notes": "A Min-Heap of size K achieves guaranteed O(N log K) time and O(K) space."
  },
  {
    "id": "ss_7",
    "section": "searching-sorting",
    "order": 7,
    "title": "Merge Sort",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Divide & Conquer",
      "Stable Sorting"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "TCS",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/sort-an-array/",
    "videoUrl": "https://www.youtube.com/embed/jlHkDBEumP0",
    "visualizationType": "two-pointer",
    "description": "Implement Merge Sort to sort an array in ascending order with guaranteed O(N log N) time complexity in all cases.",
    "examples": [
      {
        "input": "nums = [5, 2, 3, 1]",
        "output": "[1, 2, 3, 5]"
      },
      {
        "input": "nums = [5, 1, 1, 2, 0, 0]",
        "output": "[0, 0, 1, 1, 2, 5]"
      }
    ],
    "bruteForce": {
      "intuition": "Bubble Sort or Selection Sort with O(N²) comparisons.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Quadratic time limit exceeded on large arrays."
    },
    "optimized": {
      "intuition": "Divide array at `mid = left + (right - left) / 2`. Recursively sort left and right halves, then merge sorted halves using two pointers.",
      "timeComplexity": "O(N log N) in all cases (Best, Avg, Worst)",
      "spaceComplexity": "O(N) auxiliary space",
      "explanation": "T(N) = 2T(N/2) + O(N) = O(N log N)."
    },
    "solutions": {
      "cpp": "void merge(vector<int>& arr, int l, int m, int r) {\n    vector<int> left(arr.begin() + l, arr.begin() + m + 1);\n    vector<int> right(arr.begin() + m + 1, arr.begin() + r + 1);\n    int i = 0, j = 0, k = l;\n    while (i < left.size() && j < right.size()) {\n        if (left[i] <= right[j]) arr[k++] = left[i++];\n        else arr[k++] = right[j++];\n    }\n    while (i < left.size()) arr[k++] = left[i++];\n    while (j < right.size()) arr[k++] = right[j++];\n}\nvoid mergeSort(vector<int>& arr, int l, int r) {\n    if (l < r) {\n        int m = l + (r - l) / 2;\n        mergeSort(arr, l, m);\n        mergeSort(arr, m + 1, r);\n        merge(arr, l, m, r);\n    }\n}",
      "java": "public class Solution {\n    public void mergeSort(int[] arr, int l, int r) {\n        if (l < r) {\n            int m = l + (r - l) / 2;\n            mergeSort(arr, l, m);\n            mergeSort(arr, m + 1, r);\n            merge(arr, l, m, r);\n        }\n    }\n    private void merge(int[] arr, int l, int m, int r) {\n        int n1 = m - l + 1, n2 = r - m;\n        int[] L = new int[n1], R = new int[n2];\n        for (int i = 0; i < n1; i++) L[i] = arr[l + i];\n        for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];\n        int i = 0, j = 0, k = l;\n        while (i < n1 && j < n2) {\n            if (L[i] <= R[j]) arr[k++] = L[i++];\n            else arr[k++] = R[j++];\n        }\n        while (i < n1) arr[k++] = L[i++];\n        while (j < n2) arr[k++] = R[j++];\n    }\n}",
      "python": "def mergeSort(arr: list[int]) -> list[int]:\n    if len(arr) <= 1: return arr\n    mid = len(arr) // 2\n    left = mergeSort(arr[:mid])\n    right = mergeSort(arr[mid:])\n    res = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            res.append(left[i]); i += 1\n        else:\n            res.append(right[j]); j += 1\n    res.extend(left[i:])\n    res.extend(right[j:])\n    return res",
      "javascript": "function mergeSort(arr) {\n    if (arr.length <= 1) return arr;\n    const mid = Math.floor(arr.length / 2);\n    const left = mergeSort(arr.slice(0, mid));\n    const right = mergeSort(arr.slice(mid));\n    const res = [];\n    let i = 0, j = 0;\n    while (i < left.length && j < right.length) {\n        if (left[i] <= right[j]) res.push(left[i++]);\n        else res.push(right[j++]);\n    }\n    return res.concat(left.slice(i)).concat(right.slice(j));\n}"
    },
    "notes": "Merge Sort is stable because `L[i] <= R[j]` preserves the relative order of identical keys."
  },
  {
    "id": "ss_8",
    "section": "searching-sorting",
    "order": 8,
    "title": "Quick Sort",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Divide & Conquer",
      "In-Place Partitioning"
    ],
    "companies": [
      "Microsoft",
      "Amazon",
      "Qualcomm",
      "Cisco"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/sort-an-array/",
    "videoUrl": "https://www.youtube.com/embed/WIrA4YexLRQ",
    "visualizationType": "two-pointer",
    "description": "Implement Quick Sort using in-place partitioning to sort an array in ascending order.",
    "examples": [
      {
        "input": "nums = [5, 2, 3, 1]",
        "output": "[1, 2, 3, 5]"
      }
    ],
    "bruteForce": {
      "intuition": "Selection Sort in O(N²).",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Quadratic comparison overhead."
    },
    "optimized": {
      "intuition": "Partition array around a pivot element such that all smaller elements are to the left and larger elements to the right. Recursively sort sub-partitions in-place.",
      "timeComplexity": "O(N log N) Average, O(N²) Worst (mitigated by randomized pivot)",
      "spaceComplexity": "O(log N) Call Stack Space",
      "explanation": "Highly cache-friendly with zero auxiliary array allocation."
    },
    "solutions": {
      "cpp": "int partition(vector<int>& arr, int low, int high) {\n    int pivot = arr[high], i = low - 1;\n    for (int j = low; j < high; j++) {\n        if (arr[j] < pivot) swap(arr[++i], arr[j]);\n    }\n    swap(arr[i + 1], arr[high]);\n    return i + 1;\n}\nvoid quickSort(vector<int>& arr, int low, int high) {\n    if (low < high) {\n        int pi = partition(arr, low, high);\n        quickSort(arr, low, pi - 1);\n        quickSort(arr, pi + 1, high);\n    }\n}",
      "java": "public class Solution {\n    public void quickSort(int[] arr, int low, int high) {\n        if (low < high) {\n            int pi = partition(arr, low, high);\n            quickSort(arr, low, pi - 1);\n            quickSort(arr, pi + 1, high);\n        }\n    }\n    private int partition(int[] arr, int low, int high) {\n        int pivot = arr[high], i = low - 1;\n        for (int j = low; j < high; j++) {\n            if (arr[j] < pivot) {\n                i++;\n                int t = arr[i]; arr[i] = arr[j]; arr[j] = t;\n            }\n        }\n        int t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;\n        return i + 1;\n    }\n}",
      "python": "def quickSort(arr: list[int], low: int, high: int) -> None:\n    if low < high:\n        pi = partition(arr, low, high)\n        quickSort(arr, low, pi - 1)\n        quickSort(arr, pi + 1, high)\n\ndef partition(arr: list[int], low: int, high: int) -> int:\n    pivot = arr[high]\n    i = low - 1\n    for j in range(low, high):\n        if arr[j] < pivot:\n            i += 1\n            arr[i], arr[j] = arr[j], arr[i]\n    arr[i + 1], arr[high] = arr[high], arr[i + 1]\n    return i + 1",
      "javascript": "function quickSort(arr, low = 0, high = arr.length - 1) {\n    if (low < high) {\n        const pi = partition(arr, low, high);\n        quickSort(arr, low, pi - 1);\n        quickSort(arr, pi + 1, high);\n    }\n    return arr;\n}\nfunction partition(arr, low, high) {\n    const pivot = arr[high];\n    let i = low - 1;\n    for (let j = low; j < high; j++) {\n        if (arr[j] < pivot) {\n            i++;\n            [arr[i], arr[j]] = [arr[j], arr[i]];\n        }\n    }\n    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];\n    return i + 1;\n}"
    },
    "notes": "Java's `Arrays.sort(int[])` uses Dual-Pivot Quicksort for high performance on primitives."
  },
  {
    "id": "ss_9",
    "section": "searching-sorting",
    "order": 9,
    "title": "Heap Sort",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Binary Heap",
      "In-Place Sorting"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Oracle",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/heap-sort/1",
    "videoUrl": "https://www.youtube.com/embed/HqPJF2L5h9U",
    "visualizationType": "two-pointer",
    "description": "Given an array `arr`, sort it using Heap Sort in guaranteed O(N log N) time and O(1) auxiliary space.",
    "examples": [
      {
        "input": "arr = [12, 11, 13, 5, 6, 7]",
        "output": "[5, 6, 7, 11, 12, 13]"
      }
    ],
    "bruteForce": {
      "intuition": "Insert elements into a priority queue and copy back into array.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)",
      "explanation": "Uses auxiliary memory instead of sorting in-place."
    },
    "optimized": {
      "intuition": "1) Build Max-Heap in-place in O(N). 2) Repeatedly swap root with last element and heapify-down in O(log N).",
      "timeComplexity": "O(N log N) in all cases",
      "spaceComplexity": "O(1) in-place",
      "explanation": "Combines guaranteed O(N log N) runtime with zero auxiliary memory."
    },
    "solutions": {
      "cpp": "void heapify(vector<int>& arr, int n, int i) {\n    int largest = i, l = 2 * i + 1, r = 2 * i + 2;\n    if (l < n && arr[l] > arr[largest]) largest = l;\n    if (r < n && arr[r] > arr[largest]) largest = r;\n    if (largest != i) {\n        swap(arr[i], arr[largest]);\n        heapify(arr, n, largest);\n    }\n}\nvoid heapSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);\n    for (int i = n - 1; i > 0; i--) {\n        swap(arr[0], arr[i]);\n        heapify(arr, i, 0);\n    }\n}",
      "java": "public class Solution {\n    public void heapSort(int[] arr) {\n        int n = arr.length;\n        for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);\n        for (int i = n - 1; i > 0; i--) {\n            int t = arr[0]; arr[0] = arr[i]; arr[i] = t;\n            heapify(arr, i, 0);\n        }\n    }\n    private void heapify(int[] arr, int n, int i) {\n        int largest = i, l = 2 * i + 1, r = 2 * i + 2;\n        if (l < n && arr[l] > arr[largest]) largest = l;\n        if (r < n && arr[r] > arr[largest]) largest = r;\n        if (largest != i) {\n            int t = arr[i]; arr[i] = arr[largest]; arr[largest] = t;\n            heapify(arr, n, largest);\n        }\n    }\n}",
      "python": "def heapSort(arr: list[int]) -> None:\n    n = len(arr)\n    def heapify(n, i):\n        largest, l, r = i, 2 * i + 1, 2 * i + 2\n        if l < n and arr[l] > arr[largest]: largest = l\n        if r < n and arr[r] > arr[largest]: largest = r\n        if largest != i:\n            arr[i], arr[largest] = arr[largest], arr[i]\n            heapify(n, largest)\n    for i in range(n // 2 - 1, -1, -1): heapify(n, i)\n    for i in range(n - 1, 0, -1):\n        arr[0], arr[i] = arr[i], arr[0]\n        heapify(i, 0)",
      "javascript": "function heapSort(arr) {\n    const n = arr.length;\n    function heapify(size, i) {\n        let largest = i, l = 2 * i + 1, r = 2 * i + 2;\n        if (l < size && arr[l] > arr[largest]) largest = l;\n        if (r < size && arr[r] > arr[largest]) largest = r;\n        if (largest !== i) {\n            [arr[i], arr[largest]] = [arr[largest], arr[i]];\n            heapify(size, largest);\n        }\n    }\n    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);\n    for (let i = n - 1; i > 0; i--) {\n        [arr[0], arr[i]] = [arr[i], arr[0]];\n        heapify(i, 0);\n    }\n    return arr;\n}"
    },
    "notes": "Heap Sort is NOT stable due to long-distance swaps during heapification."
  },
  {
    "id": "ss_10",
    "section": "searching-sorting",
    "order": 10,
    "title": "Counting Sort",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Non-Comparison Sort",
      "Frequency Prefix Accumulation"
    ],
    "companies": [
      "Amazon",
      "TCS",
      "Infosys",
      "Wipro"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/counting-sort/1",
    "videoUrl": "https://www.youtube.com/embed/7zuGmKfUt7s",
    "visualizationType": "two-pointer",
    "description": "Given an array `arr` of integers with bounded range `[0, K]`, sort the array in linear O(N + K) time using Counting Sort.",
    "examples": [
      {
        "input": "arr = [4, 2, 2, 8, 3, 3, 1]",
        "output": "[1, 2, 2, 3, 3, 4, 8]"
      }
    ],
    "bruteForce": {
      "intuition": "Comparison-based sorting with minimum Ω(N log N) comparisons.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)",
      "explanation": "Suboptimal when K is small."
    },
    "optimized": {
      "intuition": "Count frequencies of all numbers in `count[K + 1]`. Convert to prefix sums to determine exact output positions. Place elements backwards into output array to preserve stability.",
      "timeComplexity": "O(N + K)",
      "spaceComplexity": "O(N + K)",
      "explanation": "Non-comparison sorting achieves linear time."
    },
    "solutions": {
      "cpp": "vector<int> countingSort(vector<int>& arr) {\n    if (arr.empty()) return arr;\n    int maxVal = *max_element(arr.begin(), arr.end());\n    vector<int> count(maxVal + 1, 0), output(arr.size());\n    for (int x : arr) count[x]++;\n    for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1];\n    for (int i = arr.size() - 1; i >= 0; i--) {\n        output[count[arr[i]] - 1] = arr[i];\n        count[arr[i]]--;\n    }\n    return output;\n}",
      "java": "public class Solution {\n    public int[] countingSort(int[] arr) {\n        if (arr.length == 0) return arr;\n        int max = 0;\n        for (int x : arr) max = Math.max(max, x);\n        int[] count = new int[max + 1];\n        int[] out = new int[arr.length];\n        for (int x : arr) count[x]++;\n        for (int i = 1; i <= max; i++) count[i] += count[i - 1];\n        for (int i = arr.length - 1; i >= 0; i--) {\n            out[count[arr[i]] - 1] = arr[i];\n            count[arr[i]]--;\n        }\n        return out;\n    }\n}",
      "python": "def countingSort(arr: list[int]) -> list[int]:\n    if not arr: return arr\n    max_val = max(arr)\n    count = [0] * (max_val + 1)\n    out = [0] * len(arr)\n    for x in arr: count[x] += 1\n    for i in range(1, max_val + 1): count[i] += count[i - 1]\n    for x in reversed(arr):\n        out[count[x] - 1] = x\n        count[x] -= 1\n    return out",
      "javascript": "function countingSort(arr) {\n    if (arr.length === 0) return arr;\n    const max = Math.max(...arr);\n    const count = new Array(max + 1).fill(0);\n    const out = new Array(arr.length);\n    for (const x of arr) count[x]++;\n    for (let i = 1; i <= max; i++) count[i] += count[i - 1];\n    for (let i = arr.length - 1; i >= 0; i--) {\n        out[count[arr[i]] - 1] = arr[i];\n        count[arr[i]]--;\n    }\n    return out;\n}"
    },
    "notes": "Only suitable when range K is on the order of N (K <= 10^6); fails with OutOfMemory if numbers are large."
  },
  {
    "id": "ss_11",
    "section": "searching-sorting",
    "order": 11,
    "title": "Sort 0s, 1s and 2s (Dutch National Flag)",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Dutch National Flag",
      "Three Pointers"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Adobe",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/sort-colors/",
    "videoUrl": "https://www.youtube.com/embed/tp8JIuCXBaU",
    "visualizationType": "two-pointer",
    "description": "Given an array `nums` with `n` objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red (0), white (1), and blue (2). Do this in a single pass in O(1) space.",
    "examples": [
      {
        "input": "nums = [2, 0, 2, 1, 1, 0]",
        "output": "[0, 0, 1, 1, 2, 2]"
      },
      {
        "input": "nums = [2, 0, 1]",
        "output": "[0, 1, 2]"
      }
    ],
    "bruteForce": {
      "intuition": "Count 0s, 1s, and 2s in first pass and overwrite in second pass.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Requires two passes."
    },
    "optimized": {
      "intuition": "Dijkstra's Dutch National Flag 3-pointer partition: `low` (boundary of 0s), `mid` (current scan), `high` (boundary of 2s).",
      "timeComplexity": "O(N) 1-pass",
      "spaceComplexity": "O(1)",
      "explanation": "If nums[mid]==0: swap(low++, mid++). If nums[mid]==1: mid++. If nums[mid]==2: swap(mid, high--)."
    },
    "solutions": {
      "cpp": "void sortColors(vector<int>& nums) {\n    int low = 0, mid = 0, high = nums.size() - 1;\n    while (mid <= high) {\n        if (nums[mid] == 0) swap(nums[low++], nums[mid++]);\n        else if (nums[mid] == 1) mid++;\n        else swap(nums[mid], nums[high--]);\n    }\n}",
      "java": "public class Solution {\n    public void sortColors(int[] nums) {\n        int low = 0, mid = 0, high = nums.length - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) {\n                int t = nums[low]; nums[low++] = nums[mid]; nums[mid++] = t;\n            } else if (nums[mid] == 1) {\n                mid++;\n            } else {\n                int t = nums[mid]; nums[mid] = nums[high]; nums[high--] = t;\n            }\n        }\n    }\n}",
      "python": "def sortColors(nums: list[int]) -> None:\n    low, mid, high = 0, 0, len(nums) - 1\n    while mid <= high:\n        if nums[mid] == 0:\n            nums[low], nums[mid] = nums[mid], nums[low]\n            low += 1; mid += 1\n        elif nums[mid] == 1:\n            mid += 1\n        else:\n            nums[mid], nums[high] = nums[high], nums[mid]\n            high -= 1",
      "javascript": "function sortColors(nums) {\n    let low = 0, mid = 0, high = nums.length - 1;\n    while (mid <= high) {\n        if (nums[mid] === 0) {\n            [nums[low], nums[mid]] = [nums[mid], nums[low]];\n            low++; mid++;\n        } else if (nums[mid] === 1) {\n            mid++;\n        } else {\n            [nums[mid], nums[high]] = [nums[high], nums[mid]];\n            high--;\n        }\n    }\n    return nums;\n}"
    },
    "notes": "When swapping with `high`, do NOT increment `mid` because the swapped element from `high` has not been evaluated yet."
  },
  {
    "id": "ss_12",
    "section": "searching-sorting",
    "order": 12,
    "title": "Merge overlapping intervals",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Interval Sorting",
      "Greedy Overlap Check"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Facebook",
      "Microsoft",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/merge-intervals/",
    "videoUrl": "https://www.youtube.com/embed/44H3cEC2fFM",
    "visualizationType": "two-pointer",
    "description": "Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    "examples": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "[[1,6],[8,10],[15,18]]"
      },
      {
        "input": "intervals = [[1,4],[4,5]]",
        "output": "[[1,5]]"
      }
    ],
    "bruteForce": {
      "intuition": "Compare every interval with every other interval and merge iteratively.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(N)",
      "explanation": "Quadratic without sorting."
    },
    "optimized": {
      "intuition": "Sort intervals by start time ascending. If current interval starts <= previous interval's end, merge them: `prev.end = max(prev.end, curr.end)`. Else add new interval.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)",
      "explanation": "Sorting takes O(N log N); linear merge pass takes O(N)."
    },
    "solutions": {
      "cpp": "vector<vector<int>> merge(vector<vector<int>>& intervals) {\n    if (intervals.empty()) return {};\n    sort(intervals.begin(), intervals.end());\n    vector<vector<int>> res;\n    res.push_back(intervals[0]);\n    for (int i = 1; i < intervals.size(); i++) {\n        if (intervals[i][0] <= res.back()[1]) {\n            res.back()[1] = max(res.back()[1], intervals[i][1]);\n        } else {\n            res.push_back(intervals[i]);\n        }\n    }\n    return res;\n}",
      "java": "public class Solution {\n    public int[][] merge(int[][] intervals) {\n        if (intervals.length <= 1) return intervals;\n        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));\n        List<int[]> res = new ArrayList<>();\n        int[] curr = intervals[0];\n        res.add(curr);\n        for (int[] interval : intervals) {\n            if (interval[0] <= curr[1]) {\n                curr[1] = Math.max(curr[1], interval[1]);\n            } else {\n                curr = interval;\n                res.add(curr);\n            }\n        }\n        return res.toArray(new int[res.size()][]);\n    }\n}",
      "python": "def merge(intervals: list[list[int]]) -> list[list[int]]:\n    intervals.sort(key=lambda x: x[0])\n    res = [intervals[0]]\n    for start, end in intervals[1:]:\n        if start <= res[-1][1]:\n            res[-1][1] = max(res[-1][1], end)\n        else:\n            res.append([start, end])\n    return res",
      "javascript": "function merge(intervals) {\n    if (intervals.length <= 1) return intervals;\n    intervals.sort((a, b) => a[0] - b[0]);\n    const res = [intervals[0]];\n    for (let i = 1; i < intervals.length; i++) {\n        const last = res[res.length - 1];\n        if (intervals[i][0] <= last[1]) {\n            last[1] = Math.max(last[1], intervals[i][1]);\n        } else {\n            res.push(intervals[i]);\n        }\n    }\n    return res;\n}"
    },
    "notes": "Sorting by start time ensures all potentially overlapping intervals are adjacent in the sequence."
  },
  {
    "id": "ss_13",
    "section": "searching-sorting",
    "order": 13,
    "title": "Find inversion count",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Merge Sort Inversion Counting",
      "Divide & Conquer"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Adobe"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/inversion-of-array-1587115620/1",
    "videoUrl": "https://www.youtube.com/embed/kQ1mJlwW-c0",
    "visualizationType": "two-pointer",
    "description": "Given an array of integers `arr`, return the Inversion Count of the array. Inversion Count indicates how far (or close) the array is from being sorted. Formally, two elements `arr[i]` and `arr[j]` form an inversion if `arr[i] > arr[j]` and `i < j`.",
    "examples": [
      {
        "input": "arr = [2, 4, 1, 3, 5]",
        "output": "3 (Pairs: (2, 1), (4, 1), (4, 3))"
      },
      {
        "input": "arr = [10, 10, 10]",
        "output": "0"
      }
    ],
    "bruteForce": {
      "intuition": "Check all pairs (i, j) with nested loops where i < j.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "N^2 pairwise checks."
    },
    "optimized": {
      "intuition": "Modified Merge Sort: during the merge step, when `R[j] < L[i]`, all remaining elements from `L[i]` to `L[mid]` are strictly greater than `R[j]`, contributing `(mid - left - i + 1)` inversions in O(1) time.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)",
      "explanation": "Accumulates inversions while sorting."
    },
    "solutions": {
      "cpp": "long long mergeAndCount(vector<int>& arr, int l, int m, int r) {\n    vector<int> left(arr.begin() + l, arr.begin() + m + 1);\n    vector<int> right(arr.begin() + m + 1, arr.begin() + r + 1);\n    int i = 0, j = 0, k = l;\n    long long count = 0;\n    while (i < left.size() && j < right.size()) {\n        if (left[i] <= right[j]) arr[k++] = left[i++];\n        else {\n            arr[k++] = right[j++];\n            count += (left.size() - i);\n        }\n    }\n    while (i < left.size()) arr[k++] = left[i++];\n    while (j < right.size()) arr[k++] = right[j++];\n    return count;\n}\nlong long mergeSortAndCount(vector<int>& arr, int l, int r) {\n    long long count = 0;\n    if (l < r) {\n        int m = l + (r - l) / 2;\n        count += mergeSortAndCount(arr, l, m);\n        count += mergeSortAndCount(arr, m + 1, r);\n        count += mergeAndCount(arr, l, m, r);\n    }\n    return count;\n}",
      "java": "public class Solution {\n    public long inversionCount(long[] arr) {\n        return mergeSort(arr, 0, arr.length - 1);\n    }\n    private long mergeSort(long[] arr, int l, int r) {\n        long count = 0;\n        if (l < r) {\n            int m = l + (r - l) / 2;\n            count += mergeSort(arr, l, m);\n            count += mergeSort(arr, m + 1, r);\n            count += merge(arr, l, m, r);\n        }\n        return count;\n    }\n    private long merge(long[] arr, int l, int m, int r) {\n        long[] left = Arrays.copyOfRange(arr, l, m + 1);\n        long[] right = Arrays.copyOfRange(arr, m + 1, r + 1);\n        int i = 0, j = 0, k = l;\n        long count = 0;\n        while (i < left.length && j < right.length) {\n            if (left[i] <= right[j]) arr[k++] = left[i++];\n            else {\n                arr[k++] = right[j++];\n                count += (left.length - i);\n            }\n        }\n        while (i < left.length) arr[k++] = left[i++];\n        while (j < right.length) arr[k++] = right[j++];\n        return count;\n    }\n}",
      "python": "def inversionCount(arr: list[int]) -> int:\n    def sort_count(a):\n        if len(a) <= 1: return a, 0\n        mid = len(a) // 2\n        left, c1 = sort_count(a[:mid])\n        right, c2 = sort_count(a[mid:])\n        merged, count = [], c1 + c2\n        i = j = 0\n        while i < len(left) and j < len(right):\n            if left[i] <= right[j]:\n                merged.append(left[i]); i += 1\n            else:\n                merged.append(right[j]); j += 1\n                count += len(left) - i\n        merged.extend(left[i:])\n        merged.extend(right[j:])\n        return merged, count\n    _, total = sort_count(arr)\n    return total",
      "javascript": "function inversionCount(arr) {\n    function sortAndCount(a) {\n        if (a.length <= 1) return { sorted: a, count: 0 };\n        const mid = Math.floor(a.length / 2);\n        const left = sortAndCount(a.slice(0, mid));\n        const right = sortAndCount(a.slice(mid));\n        const merged = [];\n        let count = left.count + right.count;\n        let i = 0, j = 0;\n        while (i < left.sorted.length && j < right.sorted.length) {\n            if (left.sorted[i] <= right.sorted[j]) merged.push(left.sorted[i++]);\n            else {\n                merged.push(right.sorted[j++]);\n                count += (left.sorted.length - i);\n            }\n        }\n        return { sorted: merged.concat(left.sorted.slice(i)).concat(right.sorted.slice(j)), count };\n    }\n    return sortAndCount(arr).count;\n}"
    },
    "notes": "Return type should be 64-bit integer (`long` / `long long`) because max inversions can reach N * (N - 1) / 2 ≈ 5 * 10^9 for N = 10^5."
  }
];

const SEARCHSORT_PROBLEMS = SEARCHING_SORTING_PROBLEMS;

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.SEARCHING_SORTING_PROBLEMS = SEARCHING_SORTING_PROBLEMS;
  window.SEARCHSORT_PROBLEMS = SEARCHSORT_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.SEARCHING_SORTING_PROBLEMS = SEARCHING_SORTING_PROBLEMS;
  globalThis.SEARCHSORT_PROBLEMS = SEARCHSORT_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SEARCHING_SORTING_PROBLEMS, SEARCHSORT_PROBLEMS };
}
