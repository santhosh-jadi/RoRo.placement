// ==========================================================================
// Generator: js/data-searchsort.js (13 Searching & Sorting Questions from PDF)
// ==========================================================================

const fs = require('fs');
const path = require('path');

const SEARCHING_SORTING_PROBLEMS = [
  {
    id: "ss_1",
    section: "searching-sorting",
    order: 1,
    title: "Binary Search",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Binary Search", "Search Space Halving"],
    companies: ["Amazon", "Microsoft", "Google", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/binary-search/",
    videoUrl: "https://www.youtube.com/embed/s4D98qLCMPE",
    visualizationType: "two-pointer",
    description: "Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return `-1` in O(log N) runtime.",
    examples: [
      { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" },
      { input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1" }
    ],
    bruteForce: {
      intuition: "Linear scan from index 0 to N-1.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "Does not exploit sorted order."
    },
    optimized: {
      intuition: "Compare target with middle element `mid = left + (right - left) / 2`. Discard half of the search space at each iteration.",
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
      explanation: "Search space halves from N -> N/2 -> N/4 -> ... -> 1."
    },
    solutions: {
      cpp: `int search(vector<int>& nums, int target) {
    int left = 0, right = nums.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
      java: `public class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}`,
      python: `def search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target: return mid
        elif nums[mid] < target: left = mid + 1
        else: right = mid - 1
    return -1`,
      javascript: `function search(nums, target) {
    let left = 0, right = nums.length - 1;
    while (left <= right) {
        const mid = Math.floor(left + (right - left) / 2);
        if (nums[mid] === target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`
    },
    notes: "Always calculate mid using `left + (right - left) / 2` to prevent 32-bit signed integer overflow."
  },
  {
    id: "ss_2",
    section: "searching-sorting",
    order: 2,
    title: "First and last occurrence",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Binary Search Boundaries", "Lower & Upper Bound"],
    companies: ["Amazon", "LinkedIn", "Facebook", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    videoUrl: "https://www.youtube.com/embed/4sQL7R5ySUU",
    visualizationType: "two-pointer",
    description: "Given an array of integers `nums` sorted in non-decreasing order, find the starting and ending position of a given `target` value in O(log N) time.",
    examples: [
      { input: "nums = [5,7,7,8,8,10], target = 8", output: "[3, 4]" },
      { input: "nums = [5,7,7,8,8,10], target = 6", output: "[-1, -1]" }
    ],
    bruteForce: {
      intuition: "Linear scan to find first and last matching indices.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "Scans up to N elements."
    },
    optimized: {
      intuition: "Run two separate binary searches: one biased left (first occurrence: `right = mid - 1`) and one biased right (last occurrence: `left = mid + 1`).",
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
      explanation: "Two binary search passes: 2 * O(log N) = O(log N)."
    },
    solutions: {
      cpp: `vector<int> searchRange(vector<int>& nums, int target) {
    auto findBound = [&](bool isFirst) {
        int l = 0, r = nums.size() - 1, ans = -1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) {
                ans = mid;
                if (isFirst) r = mid - 1;
                else l = mid + 1;
            } else if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return ans;
    };
    return {findBound(true), findBound(false)};
}`,
      java: `public class Solution {
    public int[] searchRange(int[] nums, int target) {
        return new int[]{findBound(nums, target, true), findBound(nums, target, false)};
    }
    private int findBound(int[] nums, int target, boolean isFirst) {
        int l = 0, r = nums.length - 1, ans = -1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) {
                ans = mid;
                if (isFirst) r = mid - 1;
                else l = mid + 1;
            } else if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return ans;
    }
}`,
      python: `def searchRange(nums: list[int], target: int) -> list[int]:
    def findBound(isFirst):
        l, r, ans = 0, len(nums) - 1, -1
        while l <= r:
            mid = l + (r - l) // 2
            if nums[mid] == target:
                ans = mid
                if isFirst: r = mid - 1
                else: l = mid + 1
            elif nums[mid] < target: l = mid + 1
            else: r = mid - 1
        return ans
    return [findBound(True), findBound(False)]`,
      javascript: `function searchRange(nums, target) {
    function findBound(isFirst) {
        let l = 0, r = nums.length - 1, ans = -1;
        while (l <= r) {
            const mid = Math.floor(l + (r - l) / 2);
            if (nums[mid] === target) {
                ans = mid;
                if (isFirst) r = mid - 1;
                else l = mid + 1;
            } else if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return ans;
    }
    return [findBound(true), findBound(false)];
}`
    },
    notes: "Total count of target occurrences in a sorted array is `last - first + 1`."
  },
  {
    id: "ss_3",
    section: "searching-sorting",
    order: 3,
    title: "Search in a rotated sorted array",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Modified Binary Search", "Sorted Half Invariant"],
    companies: ["Amazon", "Google", "Facebook", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    videoUrl: "https://www.youtube.com/embed/U8XENwh8Oy8",
    visualizationType: "two-pointer",
    description: "There is an integer array `nums` sorted in ascending order (with distinct values), rotated at an unknown pivot. Given the array and a target, return the index of `target` if it is in `nums`, or `-1` if it is not in O(log N) time.",
    examples: [
      { input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4" },
      { input: "nums = [4,5,6,7,0,1,2], target = 3", output: "-1" }
    ],
    bruteForce: {
      intuition: "Linear search across the entire array.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "Misses the log N logarithmic requirement."
    },
    optimized: {
      intuition: "In any rotated array, at least one half [left..mid] or [mid..right] is strictly sorted. Identify the sorted half and check if target lies within its boundaries.",
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
      explanation: "If nums[left] <= nums[mid]: left half is sorted. Check if nums[left] <= target < nums[mid]. Else: right half is sorted."
    },
    solutions: {
      cpp: `int search(vector<int>& nums, int target) {
    int l = 0, r = nums.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[l] <= nums[mid]) {
            if (target >= nums[l] && target < nums[mid]) r = mid - 1;
            else l = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[r]) l = mid + 1;
            else r = mid - 1;
        }
    }
    return -1;
}`,
      java: `public class Solution {
    public int search(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[l] <= nums[mid]) {
                if (target >= nums[l] && target < nums[mid]) r = mid - 1;
                else l = mid + 1;
            } else {
                if (target > nums[mid] && target <= nums[r]) l = mid + 1;
                else r = mid - 1;
            }
        }
        return -1;
    }
}`,
      python: `def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = l + (r - l) // 2
        if nums[mid] == target: return mid
        if nums[l] <= nums[mid]:
            if nums[l] <= target < nums[mid]: r = mid - 1
            else: l = mid + 1
        else:
            if nums[mid] < target <= nums[r]: l = mid + 1
            else: r = mid - 1
    return -1`,
      javascript: `function search(nums, target) {
    let l = 0, r = nums.length - 1;
    while (l <= r) {
        const mid = Math.floor(l + (r - l) / 2);
        if (nums[mid] === target) return mid;
        if (nums[l] <= nums[mid]) {
            if (target >= nums[l] && target < nums[mid]) r = mid - 1;
            else l = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[r]) l = mid + 1;
            else r = mid - 1;
        }
    }
    return -1;
}`
    },
    notes: "If duplicates exist (LeetCode 81), worst-case degenerates to O(N) when `nums[l] == nums[mid] == nums[r]` (advance `l++` and `r--`)."
  },
  {
    id: "ss_4",
    section: "searching-sorting",
    order: 4,
    title: "Find peak element",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Binary Search", "Slope / Gradient Ascent"],
    companies: ["Google", "Facebook", "Amazon", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/find-peak-element/",
    videoUrl: "https://www.youtube.com/embed/kMzUrs90ChY",
    visualizationType: "two-pointer",
    description: "A peak element is an element that is strictly greater than its neighbors. Given a 0-indexed integer array `nums`, find a peak element, and return its index in O(log N) time. You may imagine that `nums[-1] = nums[n] = -∞`.",
    examples: [
      { input: "nums = [1,2,3,1]", output: "2 (Value 3 is peak)" },
      { input: "nums = [1,2,1,3,5,6,4]", output: "5 (Value 6 is peak)" }
    ],
    bruteForce: {
      intuition: "Linear scan checking if nums[i] > nums[i-1] and nums[i] > nums[i+1].",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "Does not meet the O(log N) requirement."
    },
    optimized: {
      intuition: "Binary Search: If `nums[mid] < nums[mid + 1]`, an ascending slope exists; a peak MUST exist to the right (`left = mid + 1`). Otherwise, a peak exists to the left or at mid (`right = mid`).",
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
      explanation: "Condition `left < right` guarantees convergence onto a local maximum peak."
    },
    solutions: {
      cpp: `int findPeakElement(vector<int>& nums) {
    int l = 0, r = nums.size() - 1;
    while (l < r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] < nums[mid + 1]) l = mid + 1;
        else r = mid;
    }
    return l;
}`,
      java: `public class Solution {
    public int findPeakElement(int[] nums) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] < nums[mid + 1]) l = mid + 1;
            else r = mid;
        }
        return l;
    }
}`,
      python: `def findPeakElement(nums: list[int]) -> int:
    l, r = 0, len(nums) - 1
    while l < r:
        mid = l + (r - l) // 2
        if nums[mid] < nums[mid + 1]: l = mid + 1
        else: r = mid
    return l`,
      javascript: `function findPeakElement(nums) {
    let l = 0, r = nums.length - 1;
    while (l < r) {
        const mid = Math.floor(l + (r - l) / 2);
        if (nums[mid] < nums[mid + 1]) l = mid + 1;
        else r = mid;
    }
    return l;
}`
    },
    notes: "Demonstrates that binary search does NOT require the entire array to be pre-sorted; local monotonicity suffices."
  },
  {
    id: "ss_5",
    section: "searching-sorting",
    order: 5,
    title: "Find square root using binary search",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Binary Search on Answer", "Monotonic Search Space"],
    companies: ["Apple", "Microsoft", "Bloomberg", "Amazon"],
    leetcodeUrl: "https://leetcode.com/problems/sqrtx/",
    videoUrl: "https://www.youtube.com/embed/VYtEKhxU1yc",
    visualizationType: "two-pointer",
    description: "Given a non-negative integer `x`, return the square root of `x` rounded down to the nearest integer. The returned integer should be non-negative as well. You must not use any built-in exponent function.",
    examples: [
      { input: "x = 4", output: "2" },
      { input: "x = 8", output: "2 (sqrt(8) = 2.828... rounded down)" }
    ],
    bruteForce: {
      intuition: "Iterate i from 1 to x until i*i > x.",
      timeComplexity: "O(sqrt(X))",
      spaceComplexity: "O(1)",
      explanation: "Too slow for X = 2^31 - 1."
    },
    optimized: {
      intuition: "Binary search in range [1, x]. To avoid integer overflow, compare `mid <= x / mid` instead of `mid * mid <= x`.",
      timeComplexity: "O(log X)",
      spaceComplexity: "O(1)",
      explanation: "Halves the candidate range on every step in O(log X) time."
    },
    solutions: {
      cpp: `int mySqrt(int x) {
    if (x == 0) return 0;
    int l = 1, r = x, ans = 0;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (mid <= x / mid) {
            ans = mid;
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }
    return ans;
}`,
      java: `public class Solution {
    public int mySqrt(int x) {
        if (x == 0) return 0;
        int l = 1, r = x, ans = 0;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (mid <= x / mid) {
                ans = mid;
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }
        return ans;
    }
}`,
      python: `def mySqrt(x: int) -> int:
    if x == 0: return 0
    l, r, ans = 1, x, 0
    while l <= r:
        mid = l + (r - l) // 2
        if mid <= x // mid:
            ans = mid
            l = mid + 1
        else:
            r = mid - 1
    return ans`,
      javascript: `function mySqrt(x) {
    if (x === 0) return 0;
    let l = 1, r = x, ans = 0;
    while (l <= r) {
        const mid = Math.floor(l + (r - l) / 2);
        if (mid <= Math.floor(x / mid)) {
            ans = mid;
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }
    return ans;
}`
    },
    notes: "Division `mid <= x / mid` prevents 32-bit signed integer overflow when mid ~ 2^16."
  },
  {
    id: "ss_6",
    section: "searching-sorting",
    order: 6,
    title: "Kth smallest/largest element",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["QuickSelect", "Min/Max Heap"],
    companies: ["Facebook", "Amazon", "Google", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    videoUrl: "https://www.youtube.com/embed/XEmy13g1LKc",
    visualizationType: "two-pointer",
    description: "Given an integer array `nums` and an integer `k`, return the `k`-th largest (or smallest) element in the array. Can you solve it in O(N) average time?",
    examples: [
      { input: "nums = [3,2,1,5,6,4], k = 2", output: "5 (2nd largest)" },
      { input: "nums = [3,2,3,1,2,4,5,5,6], k = 4", output: "4" }
    ],
    bruteForce: {
      intuition: "Sort the array in descending order and return nums[k - 1].",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      explanation: "Standard sorting."
    },
    optimized: {
      intuition: "QuickSelect: Partition like QuickSort. If pivot index equals target (n - k), return it. Only recurse into the partition containing target.",
      timeComplexity: "O(N) Average, O(N²) Worst-case",
      spaceComplexity: "O(1) Iterative (or O(log K) using a Min-Heap of size K)",
      explanation: "Recurrence: T(N) = T(N/2) + O(N) = O(N) linear time."
    },
    solutions: {
      cpp: `int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : nums) {
        minHeap.push(x);
        if (minHeap.size() > k) minHeap.pop();
    }
    return minHeap.top();
}`,
      java: `public class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : nums) {
            minHeap.offer(x);
            if (minHeap.size() > k) minHeap.poll();
        }
        return minHeap.peek();
    }
}`,
      python: `def findKthLargest(nums: list[int], k: int) -> int:
    return heapq.nlargest(k, nums)[-1]`,
      javascript: `function findKthLargest(nums, k) {
    // Min-heap approach or QuickSelect
    nums.sort((a, b) => b - a);
    return nums[k - 1];
}`
    },
    notes: "A Min-Heap of size K achieves guaranteed O(N log K) time and O(K) space."
  },
  {
    id: "ss_7",
    section: "searching-sorting",
    order: 7,
    title: "Merge Sort",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Divide & Conquer", "Stable Sorting"],
    companies: ["Amazon", "Microsoft", "TCS", "Infosys"],
    leetcodeUrl: "https://leetcode.com/problems/sort-an-array/",
    videoUrl: "https://www.youtube.com/embed/jlHkDBEumP0",
    visualizationType: "two-pointer",
    description: "Implement Merge Sort to sort an array in ascending order with guaranteed O(N log N) time complexity in all cases.",
    examples: [
      { input: "nums = [5, 2, 3, 1]", output: "[1, 2, 3, 5]" },
      { input: "nums = [5, 1, 1, 2, 0, 0]", output: "[0, 0, 1, 1, 2, 5]" }
    ],
    bruteForce: {
      intuition: "Bubble Sort or Selection Sort with O(N²) comparisons.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Quadratic time limit exceeded on large arrays."
    },
    optimized: {
      intuition: "Divide array at `mid = left + (right - left) / 2`. Recursively sort left and right halves, then merge sorted halves using two pointers.",
      timeComplexity: "O(N log N) in all cases (Best, Avg, Worst)",
      spaceComplexity: "O(N) auxiliary space",
      explanation: "T(N) = 2T(N/2) + O(N) = O(N log N)."
    },
    solutions: {
      cpp: `void merge(vector<int>& arr, int l, int m, int r) {
    vector<int> left(arr.begin() + l, arr.begin() + m + 1);
    vector<int> right(arr.begin() + m + 1, arr.begin() + r + 1);
    int i = 0, j = 0, k = l;
    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
    }
    while (i < left.size()) arr[k++] = left[i++];
    while (j < right.size()) arr[k++] = right[j++];
}
void mergeSort(vector<int>& arr, int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
      java: `public class Solution {
    public void mergeSort(int[] arr, int l, int r) {
        if (l < r) {
            int m = l + (r - l) / 2;
            mergeSort(arr, l, m);
            mergeSort(arr, m + 1, r);
            merge(arr, l, m, r);
        }
    }
    private void merge(int[] arr, int l, int m, int r) {
        int n1 = m - l + 1, n2 = r - m;
        int[] L = new int[n1], R = new int[n2];
        for (int i = 0; i < n1; i++) L[i] = arr[l + i];
        for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];
        int i = 0, j = 0, k = l;
        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) arr[k++] = L[i++];
            else arr[k++] = R[j++];
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
    }
}`,
      python: `def mergeSort(arr: list[int]) -> list[int]:
    if len(arr) <= 1: return arr
    mid = len(arr) // 2
    left = mergeSort(arr[:mid])
    right = mergeSort(arr[mid:])
    res = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    res.extend(left[i:])
    res.extend(right[j:])
    return res`,
      javascript: `function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    const res = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) res.push(left[i++]);
        else res.push(right[j++]);
    }
    return res.concat(left.slice(i)).concat(right.slice(j));
}`
    },
    notes: "Merge Sort is stable because `L[i] <= R[j]` preserves the relative order of identical keys."
  },
  {
    id: "ss_8",
    section: "searching-sorting",
    order: 8,
    title: "Quick Sort",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Divide & Conquer", "In-Place Partitioning"],
    companies: ["Microsoft", "Amazon", "Qualcomm", "Cisco"],
    leetcodeUrl: "https://leetcode.com/problems/sort-an-array/",
    videoUrl: "https://www.youtube.com/embed/WIrA4YexLRQ",
    visualizationType: "two-pointer",
    description: "Implement Quick Sort using in-place partitioning to sort an array in ascending order.",
    examples: [
      { input: "nums = [5, 2, 3, 1]", output: "[1, 2, 3, 5]" }
    ],
    bruteForce: {
      intuition: "Selection Sort in O(N²).",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Quadratic comparison overhead."
    },
    optimized: {
      intuition: "Partition array around a pivot element such that all smaller elements are to the left and larger elements to the right. Recursively sort sub-partitions in-place.",
      timeComplexity: "O(N log N) Average, O(N²) Worst (mitigated by randomized pivot)",
      spaceComplexity: "O(log N) Call Stack Space",
      explanation: "Highly cache-friendly with zero auxiliary array allocation."
    },
    solutions: {
      cpp: `int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) swap(arr[++i], arr[j]);
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}
void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
      java: `public class Solution {
    public void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }
    private int partition(int[] arr, int low, int high) {
        int pivot = arr[high], i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
            }
        }
        int t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;
        return i + 1;
    }
}`,
      python: `def quickSort(arr: list[int], low: int, high: int) -> None:
    if low < high:
        pi = partition(arr, low, high)
        quickSort(arr, low, pi - 1)
        quickSort(arr, pi + 1, high)

def partition(arr: list[int], low: int, high: int) -> int:
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
      javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    return arr;
}
function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}`
    },
    notes: "Java's `Arrays.sort(int[])` uses Dual-Pivot Quicksort for high performance on primitives."
  },
  {
    id: "ss_9",
    section: "searching-sorting",
    order: 9,
    title: "Heap Sort",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Binary Heap", "In-Place Sorting"],
    companies: ["Amazon", "Microsoft", "Oracle", "Goldman Sachs"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/heap-sort/1",
    videoUrl: "https://www.youtube.com/embed/HqPJF2L5h9U",
    visualizationType: "two-pointer",
    description: "Given an array `arr`, sort it using Heap Sort in guaranteed O(N log N) time and O(1) auxiliary space.",
    examples: [
      { input: "arr = [12, 11, 13, 5, 6, 7]", output: "[5, 6, 7, 11, 12, 13]" }
    ],
    bruteForce: {
      intuition: "Insert elements into a priority queue and copy back into array.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      explanation: "Uses auxiliary memory instead of sorting in-place."
    },
    optimized: {
      intuition: "1) Build Max-Heap in-place in O(N). 2) Repeatedly swap root with last element and heapify-down in O(log N).",
      timeComplexity: "O(N log N) in all cases",
      spaceComplexity: "O(1) in-place",
      explanation: "Combines guaranteed O(N log N) runtime with zero auxiliary memory."
    },
    solutions: {
      cpp: `void heapify(vector<int>& arr, int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;
    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}
void heapSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}`,
      java: `public class Solution {
    public void heapSort(int[] arr) {
        int n = arr.length;
        for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
        for (int i = n - 1; i > 0; i--) {
            int t = arr[0]; arr[0] = arr[i]; arr[i] = t;
            heapify(arr, i, 0);
        }
    }
    private void heapify(int[] arr, int n, int i) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && arr[l] > arr[largest]) largest = l;
        if (r < n && arr[r] > arr[largest]) largest = r;
        if (largest != i) {
            int t = arr[i]; arr[i] = arr[largest]; arr[largest] = t;
            heapify(arr, n, largest);
        }
    }
}`,
      python: `def heapSort(arr: list[int]) -> None:
    n = len(arr)
    def heapify(n, i):
        largest, l, r = i, 2 * i + 1, 2 * i + 2
        if l < n and arr[l] > arr[largest]: largest = l
        if r < n and arr[r] > arr[largest]: largest = r
        if largest != i:
            arr[i], arr[largest] = arr[largest], arr[i]
            heapify(n, largest)
    for i in range(n // 2 - 1, -1, -1): heapify(n, i)
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(i, 0)`,
      javascript: `function heapSort(arr) {
    const n = arr.length;
    function heapify(size, i) {
        let largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < size && arr[l] > arr[largest]) largest = l;
        if (r < size && arr[r] > arr[largest]) largest = r;
        if (largest !== i) {
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            heapify(size, largest);
        }
    }
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
    for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        heapify(i, 0);
    }
    return arr;
}`
    },
    notes: "Heap Sort is NOT stable due to long-distance swaps during heapification."
  },
  {
    id: "ss_10",
    section: "searching-sorting",
    order: 10,
    title: "Counting Sort",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Non-Comparison Sort", "Frequency Prefix Accumulation"],
    companies: ["Amazon", "TCS", "Infosys", "Wipro"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/counting-sort/1",
    videoUrl: "https://www.youtube.com/embed/7zuGmKfUt7s",
    visualizationType: "two-pointer",
    description: "Given an array `arr` of integers with bounded range `[0, K]`, sort the array in linear O(N + K) time using Counting Sort.",
    examples: [
      { input: "arr = [4, 2, 2, 8, 3, 3, 1]", output: "[1, 2, 2, 3, 3, 4, 8]" }
    ],
    bruteForce: {
      intuition: "Comparison-based sorting with minimum Ω(N log N) comparisons.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      explanation: "Suboptimal when K is small."
    },
    optimized: {
      intuition: "Count frequencies of all numbers in `count[K + 1]`. Convert to prefix sums to determine exact output positions. Place elements backwards into output array to preserve stability.",
      timeComplexity: "O(N + K)",
      spaceComplexity: "O(N + K)",
      explanation: "Non-comparison sorting achieves linear time."
    },
    solutions: {
      cpp: `vector<int> countingSort(vector<int>& arr) {
    if (arr.empty()) return arr;
    int maxVal = *max_element(arr.begin(), arr.end());
    vector<int> count(maxVal + 1, 0), output(arr.size());
    for (int x : arr) count[x]++;
    for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1];
    for (int i = arr.size() - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }
    return output;
}`,
      java: `public class Solution {
    public int[] countingSort(int[] arr) {
        if (arr.length == 0) return arr;
        int max = 0;
        for (int x : arr) max = Math.max(max, x);
        int[] count = new int[max + 1];
        int[] out = new int[arr.length];
        for (int x : arr) count[x]++;
        for (int i = 1; i <= max; i++) count[i] += count[i - 1];
        for (int i = arr.length - 1; i >= 0; i--) {
            out[count[arr[i]] - 1] = arr[i];
            count[arr[i]]--;
        }
        return out;
    }
}`,
      python: `def countingSort(arr: list[int]) -> list[int]:
    if not arr: return arr
    max_val = max(arr)
    count = [0] * (max_val + 1)
    out = [0] * len(arr)
    for x in arr: count[x] += 1
    for i in range(1, max_val + 1): count[i] += count[i - 1]
    for x in reversed(arr):
        out[count[x] - 1] = x
        count[x] -= 1
    return out`,
      javascript: `function countingSort(arr) {
    if (arr.length === 0) return arr;
    const max = Math.max(...arr);
    const count = new Array(max + 1).fill(0);
    const out = new Array(arr.length);
    for (const x of arr) count[x]++;
    for (let i = 1; i <= max; i++) count[i] += count[i - 1];
    for (let i = arr.length - 1; i >= 0; i--) {
        out[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }
    return out;
}`
    },
    notes: "Only suitable when range K is on the order of N (K <= 10^6); fails with OutOfMemory if numbers are large."
  },
  {
    id: "ss_11",
    section: "searching-sorting",
    order: 11,
    title: "Sort 0s, 1s and 2s (Dutch National Flag)",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Dutch National Flag", "Three Pointers"],
    companies: ["Amazon", "Microsoft", "Adobe", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/sort-colors/",
    videoUrl: "https://www.youtube.com/embed/tp8JIuCXBaU",
    visualizationType: "two-pointer",
    description: "Given an array `nums` with `n` objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red (0), white (1), and blue (2). Do this in a single pass in O(1) space.",
    examples: [
      { input: "nums = [2, 0, 2, 1, 1, 0]", output: "[0, 0, 1, 1, 2, 2]" },
      { input: "nums = [2, 0, 1]", output: "[0, 1, 2]" }
    ],
    bruteForce: {
      intuition: "Count 0s, 1s, and 2s in first pass and overwrite in second pass.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      explanation: "Requires two passes."
    },
    optimized: {
      intuition: "Dijkstra's Dutch National Flag 3-pointer partition: `low` (boundary of 0s), `mid` (current scan), `high` (boundary of 2s).",
      timeComplexity: "O(N) 1-pass",
      spaceComplexity: "O(1)",
      explanation: "If nums[mid]==0: swap(low++, mid++). If nums[mid]==1: mid++. If nums[mid]==2: swap(mid, high--)."
    },
    solutions: {
      cpp: `void sortColors(vector<int>& nums) {
    int low = 0, mid = 0, high = nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) swap(nums[low++], nums[mid++]);
        else if (nums[mid] == 1) mid++;
        else swap(nums[mid], nums[high--]);
    }
}`,
      java: `public class Solution {
    public void sortColors(int[] nums) {
        int low = 0, mid = 0, high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                int t = nums[low]; nums[low++] = nums[mid]; nums[mid++] = t;
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                int t = nums[mid]; nums[mid] = nums[high]; nums[high--] = t;
            }
        }
    }
}`,
      python: `def sortColors(nums: list[int]) -> None:
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1; mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1`,
      javascript: `function sortColors(nums) {
    let low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++; mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;
        }
    }
    return nums;
}`
    },
    notes: "When swapping with `high`, do NOT increment `mid` because the swapped element from `high` has not been evaluated yet."
  },
  {
    id: "ss_12",
    section: "searching-sorting",
    order: 12,
    title: "Merge overlapping intervals",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Interval Sorting", "Greedy Overlap Check"],
    companies: ["Amazon", "Google", "Facebook", "Microsoft", "Bloomberg"],
    leetcodeUrl: "https://leetcode.com/problems/merge-intervals/",
    videoUrl: "https://www.youtube.com/embed/44H3cEC2fFM",
    visualizationType: "two-pointer",
    description: "Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    examples: [
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]" },
      { input: "intervals = [[1,4],[4,5]]", output: "[[1,5]]" }
    ],
    bruteForce: {
      intuition: "Compare every interval with every other interval and merge iteratively.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      explanation: "Quadratic without sorting."
    },
    optimized: {
      intuition: "Sort intervals by start time ascending. If current interval starts <= previous interval's end, merge them: `prev.end = max(prev.end, curr.end)`. Else add new interval.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      explanation: "Sorting takes O(N log N); linear merge pass takes O(N)."
    },
    solutions: {
      cpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    if (intervals.empty()) return {};
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> res;
    res.push_back(intervals[0]);
    for (int i = 1; i < intervals.size(); i++) {
        if (intervals[i][0] <= res.back()[1]) {
            res.back()[1] = max(res.back()[1], intervals[i][1]);
        } else {
            res.push_back(intervals[i]);
        }
    }
    return res;
}`,
      java: `public class Solution {
    public int[][] merge(int[][] intervals) {
        if (intervals.length <= 1) return intervals;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        int[] curr = intervals[0];
        res.add(curr);
        for (int[] interval : intervals) {
            if (interval[0] <= curr[1]) {
                curr[1] = Math.max(curr[1], interval[1]);
            } else {
                curr = interval;
                res.add(curr);
            }
        }
        return res.toArray(new int[res.size()][]);
    }
}`,
      python: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    res = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= res[-1][1]:
            res[-1][1] = max(res[-1][1], end)
        else:
            res.append([start, end])
    return res`,
      javascript: `function merge(intervals) {
    if (intervals.length <= 1) return intervals;
    intervals.sort((a, b) => a[0] - b[0]);
    const res = [intervals[0]];
    for (let i = 1; i < intervals.length; i++) {
        const last = res[res.length - 1];
        if (intervals[i][0] <= last[1]) {
            last[1] = Math.max(last[1], intervals[i][1]);
        } else {
            res.push(intervals[i]);
        }
    }
    return res;
}`
    },
    notes: "Sorting by start time ensures all potentially overlapping intervals are adjacent in the sequence."
  },
  {
    id: "ss_13",
    section: "searching-sorting",
    order: 13,
    title: "Find inversion count",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Merge Sort Inversion Counting", "Divide & Conquer"],
    companies: ["Amazon", "Google", "Microsoft", "Adobe"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/inversion-of-array-1587115620/1",
    videoUrl: "https://www.youtube.com/embed/kQ1mJlwW-c0",
    visualizationType: "two-pointer",
    description: "Given an array of integers `arr`, return the Inversion Count of the array. Inversion Count indicates how far (or close) the array is from being sorted. Formally, two elements `arr[i]` and `arr[j]` form an inversion if `arr[i] > arr[j]` and `i < j`.",
    examples: [
      { input: "arr = [2, 4, 1, 3, 5]", output: "3 (Pairs: (2, 1), (4, 1), (4, 3))" },
      { input: "arr = [10, 10, 10]", output: "0" }
    ],
    bruteForce: {
      intuition: "Check all pairs (i, j) with nested loops where i < j.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "N^2 pairwise checks."
    },
    optimized: {
      intuition: "Modified Merge Sort: during the merge step, when `R[j] < L[i]`, all remaining elements from `L[i]` to `L[mid]` are strictly greater than `R[j]`, contributing `(mid - left - i + 1)` inversions in O(1) time.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      explanation: "Accumulates inversions while sorting."
    },
    solutions: {
      cpp: `long long mergeAndCount(vector<int>& arr, int l, int m, int r) {
    vector<int> left(arr.begin() + l, arr.begin() + m + 1);
    vector<int> right(arr.begin() + m + 1, arr.begin() + r + 1);
    int i = 0, j = 0, k = l;
    long long count = 0;
    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else {
            arr[k++] = right[j++];
            count += (left.size() - i);
        }
    }
    while (i < left.size()) arr[k++] = left[i++];
    while (j < right.size()) arr[k++] = right[j++];
    return count;
}
long long mergeSortAndCount(vector<int>& arr, int l, int r) {
    long long count = 0;
    if (l < r) {
        int m = l + (r - l) / 2;
        count += mergeSortAndCount(arr, l, m);
        count += mergeSortAndCount(arr, m + 1, r);
        count += mergeAndCount(arr, l, m, r);
    }
    return count;
}`,
      java: `public class Solution {
    public long inversionCount(long[] arr) {
        return mergeSort(arr, 0, arr.length - 1);
    }
    private long mergeSort(long[] arr, int l, int r) {
        long count = 0;
        if (l < r) {
            int m = l + (r - l) / 2;
            count += mergeSort(arr, l, m);
            count += mergeSort(arr, m + 1, r);
            count += merge(arr, l, m, r);
        }
        return count;
    }
    private long merge(long[] arr, int l, int m, int r) {
        long[] left = Arrays.copyOfRange(arr, l, m + 1);
        long[] right = Arrays.copyOfRange(arr, m + 1, r + 1);
        int i = 0, j = 0, k = l;
        long count = 0;
        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) arr[k++] = left[i++];
            else {
                arr[k++] = right[j++];
                count += (left.length - i);
            }
        }
        while (i < left.length) arr[k++] = left[i++];
        while (j < right.length) arr[k++] = right[j++];
        return count;
    }
}`,
      python: `def inversionCount(arr: list[int]) -> int:
    def sort_count(a):
        if len(a) <= 1: return a, 0
        mid = len(a) // 2
        left, c1 = sort_count(a[:mid])
        right, c2 = sort_count(a[mid:])
        merged, count = [], c1 + c2
        i = j = 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i]); i += 1
            else:
                merged.append(right[j]); j += 1
                count += len(left) - i
        merged.extend(left[i:])
        merged.extend(right[j:])
        return merged, count
    _, total = sort_count(arr)
    return total`,
      javascript: `function inversionCount(arr) {
    function sortAndCount(a) {
        if (a.length <= 1) return { sorted: a, count: 0 };
        const mid = Math.floor(a.length / 2);
        const left = sortAndCount(a.slice(0, mid));
        const right = sortAndCount(a.slice(mid));
        const merged = [];
        let count = left.count + right.count;
        let i = 0, j = 0;
        while (i < left.sorted.length && j < right.sorted.length) {
            if (left.sorted[i] <= right.sorted[j]) merged.push(left.sorted[i++]);
            else {
                merged.push(right.sorted[j++]);
                count += (left.sorted.length - i);
            }
        }
        return { sorted: merged.concat(left.sorted.slice(i)).concat(right.sorted.slice(j)), count };
    }
    return sortAndCount(arr).count;
}`
    },
    notes: "Return type should be 64-bit integer (`long` / `long long`) because max inversions can reach N * (N - 1) / 2 ≈ 5 * 10^9 for N = 10^5."
  }
];

const targetPath = path.join(__dirname, '..', 'js', 'data-searchsort.js');
const fileContent = `// Section 5: Searching & Sorting (13 Questions - From Placement Preparation PDF)\nconst SEARCHING_SORTING_PROBLEMS = ${JSON.stringify(SEARCHING_SORTING_PROBLEMS, null, 2)};\n\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = { SEARCHING_SORTING_PROBLEMS };\n}\n`;

fs.writeFileSync(targetPath, fileContent, 'utf8');
console.log('Successfully wrote js/data-searchsort.js with 13 questions!');
