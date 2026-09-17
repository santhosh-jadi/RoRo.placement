// Section 4: Hashing (9 Questions - From Placement Preparation PDF)
const HASHING_PROBLEMS = [
  {
    "id": "hash_1",
    "section": "hashing",
    "order": 1,
    "title": "Two Sum using HashMap",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Hash Map",
      "Complement Lookup"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Apple",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/two-sum/",
    "videoUrl": "https://www.youtube.com/embed/KLlXCFG5TnA",
    "visualizationType": "two-pointer",
    "description": "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target` using a HashMap in O(N) time.",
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
      "intuition": "Check every pair with nested loops.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "N*(N-1)/2 iterations."
    },
    "optimized": {
      "intuition": "Store `value -> index` in a HashMap. For each num, check if `target - num` exists in map.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Single pass achieves expected linear time with O(1) lookups."
    },
    "solutions": {
      "cpp": "vector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int, int> map;\n    for (int i = 0; i < nums.size(); i++) {\n        int comp = target - nums[i];\n        if (map.count(comp)) return {map[comp], i};\n        map[nums[i]] = i;\n    }\n    return {};\n}",
      "java": "public class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int comp = target - nums[i];\n            if (map.containsKey(comp)) return new int[]{map.get(comp), i};\n            map.put(nums[i], i);\n        }\n        return new int[]{-1, -1};\n    }\n}",
      "python": "def twoSum(nums: list[int], target: int) -> list[int]:\n    seen = {}\n    for i, x in enumerate(nums):\n        comp = target - x\n        if comp in seen: return [seen[comp], i]\n        seen[x] = i\n    return []",
      "javascript": "function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const comp = target - nums[i];\n        if (map.has(comp)) return [map.get(comp), i];\n        map.set(nums[i], i);\n    }\n    return [];\n}"
    },
    "notes": "Cannot use the same element twice: check map BEFORE inserting current element."
  },
  {
    "id": "hash_2",
    "section": "hashing",
    "order": 2,
    "title": "Count frequency of elements",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Hash Map",
      "Frequency Counting"
    ],
    "companies": [
      "TCS",
      "Infosys",
      "Wipro",
      "Amazon"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/frequency-of-array-elements-1587115620/1",
    "videoUrl": "https://www.youtube.com/embed/2Idv0e6a-gE",
    "visualizationType": "two-pointer",
    "description": "Given an array `nums`, count the frequency of each element and return or print the frequencies in O(N) time.",
    "examples": [
      {
        "input": "nums = [10, 20, 20, 10, 10, 20, 5, 20]",
        "output": "{10: 3, 20: 4, 5: 1}"
      }
    ],
    "bruteForce": {
      "intuition": "For each element, count its occurrences across the remaining array and mark visited.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(N)",
      "explanation": "Nested loop frequency check."
    },
    "optimized": {
      "intuition": "Single pass inserting elements into a HashMap with `map.put(x, map.getOrDefault(x, 0) + 1)`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Each element processed in O(1) expected time."
    },
    "solutions": {
      "cpp": "unordered_map<int, int> countFrequencies(vector<int>& nums) {\n    unordered_map<int, int> freq;\n    for (int x : nums) freq[x]++;\n    return freq;\n}",
      "java": "public class Solution {\n    public Map<Integer, Integer> countFrequencies(int[] nums) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) {\n            freq.put(x, freq.getOrDefault(x, 0) + 1);\n        }\n        return freq;\n    }\n}",
      "python": "def countFrequencies(nums: list[int]) -> dict:\n    return collections.Counter(nums)",
      "javascript": "function countFrequencies(nums) {\n    const freq = new Map();\n    for (const x of nums) {\n        freq.set(x, (freq.get(x) || 0) + 1);\n    }\n    return Object.fromEntries(freq);\n}"
    },
    "notes": "Fundamental pattern for Top-K frequent elements, majority elements, and anagram validations."
  },
  {
    "id": "hash_3",
    "section": "hashing",
    "order": 3,
    "title": "First non-repeating character",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Hash Map",
      "Two-Pass Linear Scan"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/first-unique-character-in-a-string/",
    "videoUrl": "https://www.youtube.com/embed/2XmFgnpE9eU",
    "visualizationType": "two-pointer",
    "description": "Given a string `s`, find the first non-repeating character in it and return its index. If it does not exist, return `-1`.",
    "examples": [
      {
        "input": "s = \"leetcode\"",
        "output": "0 (Character 'l')"
      },
      {
        "input": "s = \"loveleetcode\"",
        "output": "2 (Character 'v')"
      },
      {
        "input": "s = \"aabb\"",
        "output": "-1"
      }
    ],
    "bruteForce": {
      "intuition": "For each character, scan the entire string to verify uniqueness.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Quadratic nested search."
    },
    "optimized": {
      "intuition": "First pass: populate frequency array `count[26]`. Second pass: scan string and return the first character with `count[c - 'a'] == 1`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1) (fixed 26 letters)",
      "explanation": "Two linear passes in O(N) time and O(1) memory."
    },
    "solutions": {
      "cpp": "int firstUniqChar(string s) {\n    int count[26] = {0};\n    for (char c : s) count[c - 'a']++;\n    for (int i = 0; i < s.size(); i++) {\n        if (count[s[i] - 'a'] == 1) return i;\n    }\n    return -1;\n}",
      "java": "public class Solution {\n    public int firstUniqChar(String s) {\n        int[] count = new int[26];\n        for (char c : s.toCharArray()) count[c - 'a']++;\n        for (int i = 0; i < s.length(); i++) {\n            if (count[s.charAt(i) - 'a'] == 1) return i;\n        }\n        return -1;\n    }\n}",
      "python": "def firstUniqChar(s: str) -> int:\n    count = collections.Counter(s)\n    for i, c in enumerate(s):\n        if count[c] == 1: return i\n    return -1",
      "javascript": "function firstUniqChar(s) {\n    const count = new Array(26).fill(0);\n    for (let i = 0; i < s.length; i++) count[s.charCodeAt(i) - 97]++;\n    for (let i = 0; i < s.length; i++) {\n        if (count[s.charCodeAt(i) - 97] === 1) return i;\n    }\n    return -1;\n}"
    },
    "notes": "Second pass must iterate over the original string to preserve order of appearance."
  },
  {
    "id": "hash_4",
    "section": "hashing",
    "order": 4,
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
    "description": "Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence in O(N) time using hashing.",
    "examples": [
      {
        "input": "nums = [100, 4, 200, 1, 3, 2]",
        "output": "4"
      },
      {
        "input": "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]",
        "output": "9"
      }
    ],
    "bruteForce": {
      "intuition": "Sort array and count adjacent differences of 1.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)",
      "explanation": "Sorting does not meet O(N) requirement."
    },
    "optimized": {
      "intuition": "Store all numbers in a HashSet. Only expand streak from numbers `x` where `x - 1` is NOT in the set.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Every number is visited at most twice."
    },
    "solutions": {
      "cpp": "int longestConsecutive(vector<int>& nums) {\n    unordered_set<int> s(nums.begin(), nums.end());\n    int maxLen = 0;\n    for (int x : s) {\n        if (!s.count(x - 1)) {\n            int curr = x, len = 1;\n            while (s.count(curr + 1)) { curr++; len++; }\n            maxLen = max(maxLen, len);\n        }\n    }\n    return maxLen;\n}",
      "java": "public class Solution {\n    public int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int maxLen = 0;\n        for (int x : set) {\n            if (!set.contains(x - 1)) {\n                int curr = x, len = 1;\n                while (set.contains(curr + 1)) { curr++; len++; }\n                maxLen = Math.max(maxLen, len);\n            }\n        }\n        return maxLen;\n    }\n}",
      "python": "def longestConsecutive(nums: list[int]) -> int:\n    s = set(nums)\n    maxLen = 0\n    for x in s:\n        if x - 1 not in s:\n            curr, count = x, 1\n            while curr + 1 in s:\n                curr += 1\n                count += 1\n            maxLen = max(maxLen, count)\n    return maxLen",
      "javascript": "function longestConsecutive(nums) {\n    const set = new Set(nums);\n    let maxLen = 0;\n    for (const x of set) {\n        if (!set.has(x - 1)) {\n            let curr = x, len = 1;\n            while (set.has(curr + 1)) { curr++; len++; }\n            maxLen = Math.max(maxLen, len);\n        }\n    }\n    return maxLen;\n}"
    },
    "notes": "Checking `!set.contains(x - 1)` is critical to ensure O(N) runtime."
  },
  {
    "id": "hash_5",
    "section": "hashing",
    "order": 5,
    "title": "Subarray with sum K",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Prefix Sum",
      "Hash Map"
    ],
    "companies": [
      "Amazon",
      "Facebook",
      "Microsoft",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/subarray-sum-equals-k/",
    "videoUrl": "https://www.youtube.com/embed/fFVZt-6sgyo",
    "visualizationType": "two-pointer",
    "description": "Given an array of integers `nums` and an integer `k`, determine if there exists a contiguous subarray that sums to `k` (or return true/false).",
    "examples": [
      {
        "input": "nums = [1, 2, 3], k = 3",
        "output": "true ([1, 2] or [3])"
      },
      {
        "input": "nums = [1, -1, 0], k = 0",
        "output": "true"
      }
    ],
    "bruteForce": {
      "intuition": "Check sum of all subarrays in O(N²).",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Iterates through all possible subarray boundaries."
    },
    "optimized": {
      "intuition": "Prefix Sum + HashSet: Running sum `currSum`. If `(currSum - k)` has been seen before in prefix sums, a subarray with sum k exists.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "prefixSum[j] - prefixSum[i] = k ==> prefixSum[i] = prefixSum[j] - k."
    },
    "solutions": {
      "cpp": "bool hasSubarraySumK(vector<int>& nums, int k) {\n    unordered_set<int> seen;\n    seen.insert(0);\n    int curr = 0;\n    for (int x : nums) {\n        curr += x;\n        if (seen.count(curr - k)) return true;\n        seen.insert(curr);\n    }\n    return false;\n}",
      "java": "public class Solution {\n    public boolean hasSubarraySumK(int[] nums, int k) {\n        Set<Integer> seen = new HashSet<>();\n        seen.add(0);\n        int curr = 0;\n        for (int x : nums) {\n            curr += x;\n            if (seen.contains(curr - k)) return true;\n            seen.add(curr);\n        }\n        return false;\n    }\n}",
      "python": "def hasSubarraySumK(nums: list[int], k: int) -> bool:\n    seen = {0}\n    curr = 0\n    for x in nums:\n        curr += x\n        if (curr - k) in seen: return True\n        seen.add(curr)\n    return False",
      "javascript": "function hasSubarraySumK(nums, k) {\n    const seen = new Set([0]);\n    let curr = 0;\n    for (const x of nums) {\n        curr += x;\n        if (seen.has(curr - k)) return true;\n        seen.add(curr);\n    }\n    return false;\n}"
    },
    "notes": "Remember to initialize `seen.add(0)` to handle subarrays starting at index 0."
  },
  {
    "id": "hash_6",
    "section": "hashing",
    "order": 6,
    "title": "Count subarrays with given sum",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Prefix Sum",
      "Hash Map Frequency Accumulator"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/subarray-sum-equals-k/",
    "videoUrl": "https://www.youtube.com/embed/fFVZt-6sgyo",
    "visualizationType": "two-pointer",
    "description": "Given an array of integers `nums` and an integer `k`, return the total number of subarrays whose sum equals to `k`.",
    "examples": [
      {
        "input": "nums = [1, 1, 1], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1, 2, 3], k = 3",
        "output": "2"
      }
    ],
    "bruteForce": {
      "intuition": "Compute all subarray sums with nested loops.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Evaluates N^2 subarrays."
    },
    "optimized": {
      "intuition": "Maintain `Map<PrefixSum, Frequency>`. Add `map.getOrDefault(currSum - k, 0)` to count on every step.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Single pass accumulator."
    },
    "solutions": {
      "cpp": "int subarraySum(vector<int>& nums, int k) {\n    unordered_map<int, int> prefixMap;\n    prefixMap[0] = 1;\n    int curr = 0, count = 0;\n    for (int x : nums) {\n        curr += x;\n        if (prefixMap.count(curr - k)) count += prefixMap[curr - k];\n        prefixMap[curr]++;\n    }\n    return count;\n}",
      "java": "public class Solution {\n    public int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> map = new HashMap<>();\n        map.put(0, 1);\n        int curr = 0, count = 0;\n        for (int x : nums) {\n            curr += x;\n            if (map.containsKey(curr - k)) count += map.get(curr - k);\n            map.put(curr, map.getOrDefault(curr, 0) + 1);\n        }\n        return count;\n    }\n}",
      "python": "def subarraySum(nums: list[int], k: int) -> int:\n    map_ = collections.defaultdict(int)\n    map_[0] = 1\n    curr = count = 0\n    for x in nums:\n        curr += x\n        count += map_[curr - k]\n        map_[curr] += 1\n    return count",
      "javascript": "function subarraySum(nums, k) {\n    const map = new Map([[0, 1]]);\n    let curr = 0, count = 0;\n    for (const x of nums) {\n        curr += x;\n        if (map.has(curr - k)) count += map.get(curr - k);\n        map.set(curr, (map.get(curr) || 0) + 1);\n    }\n    return count;\n}"
    },
    "notes": "Works flawlessly with negative numbers where sliding window fails."
  },
  {
    "id": "hash_7",
    "section": "hashing",
    "order": 7,
    "title": "Longest subarray with equal 0s and 1s",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Prefix Sum with Replacement",
      "Hash Map Index Tracking"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Paytm"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/contiguous-array/",
    "videoUrl": "https://www.youtube.com/embed/9ZyLjjk536U",
    "visualizationType": "two-pointer",
    "description": "Given a binary array `nums`, return the maximum length of a contiguous subarray with an equal number of `0`s and `1`s.",
    "examples": [
      {
        "input": "nums = [0, 1]",
        "output": "2"
      },
      {
        "input": "nums = [0, 1, 0]",
        "output": "2"
      }
    ],
    "bruteForce": {
      "intuition": "Check every subarray and verify if count(0) == count(1).",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Evaluates N^2 subarrays."
    },
    "optimized": {
      "intuition": "Treat 0 as -1 and 1 as +1. Equal 0s and 1s becomes finding the longest subarray with sum = 0! Use a HashMap mapping `prefixSum -> firstSeenIndex`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "If prefix sum repeats at index i, the subarray between previous index and i has sum 0."
    },
    "solutions": {
      "cpp": "int findMaxLength(vector<int>& nums) {\n    unordered_map<int, int> map;\n    map[0] = -1;\n    int curr = 0, maxLen = 0;\n    for (int i = 0; i < nums.size(); i++) {\n        curr += (nums[i] == 1 ? 1 : -1);\n        if (map.count(curr)) maxLen = max(maxLen, i - map[curr]);\n        else map[curr] = i;\n    }\n    return maxLen;\n}",
      "java": "public class Solution {\n    public int findMaxLength(int[] nums) {\n        Map<Integer, Integer> map = new HashMap<>();\n        map.put(0, -1);\n        int curr = 0, maxLen = 0;\n        for (int i = 0; i < nums.length; i++) {\n            curr += (nums[i] == 1 ? 1 : -1);\n            if (map.containsKey(curr)) maxLen = Math.max(maxLen, i - map.get(curr));\n            else map.put(curr, i);\n        }\n        return maxLen;\n    }\n}",
      "python": "def findMaxLength(nums: list[int]) -> int:\n    map_ = {0: -1}\n    curr = max_len = 0\n    for i, x in enumerate(nums):\n        curr += (1 if x == 1 else -1)\n        if curr in map_: max_len = max(max_len, i - map_[curr])\n        else: map_[curr] = i\n    return max_len",
      "javascript": "function findMaxLength(nums) {\n    const map = new Map([[0, -1]]);\n    let curr = 0, maxLen = 0;\n    for (let i = 0; i < nums.length; i++) {\n        curr += (nums[i] === 1 ? 1 : -1);\n        if (map.has(curr)) maxLen = Math.max(maxLen, i - map.get(curr));\n        else map.set(curr, i);\n    }\n    return maxLen;\n}"
    },
    "notes": "Only store the FIRST occurrence of a prefix sum in the map to maximize the length `(i - firstSeenIndex)`."
  },
  {
    "id": "hash_8",
    "section": "hashing",
    "order": 8,
    "title": "Find pairs with a given difference/sum",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Hash Set",
      "Pair Matching"
    ],
    "companies": [
      "Amazon",
      "Uber",
      "Goldman Sachs",
      "Visa"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/k-diff-pairs-in-an-array/",
    "videoUrl": "https://www.youtube.com/embed/WHfl_p3z73k",
    "visualizationType": "two-pointer",
    "description": "Given an array of integers `nums` and an integer `k`, return the number of unique pairs `(nums[i], nums[j])` where `i != j` and `|nums[i] - nums[j]| == k`.",
    "examples": [
      {
        "input": "nums = [3, 1, 4, 1, 5], k = 2",
        "output": "2 ((1, 3) and (3, 5))"
      },
      {
        "input": "nums = [1, 2, 3, 4, 5], k = 1",
        "output": "4"
      },
      {
        "input": "nums = [1, 3, 1, 5, 4], k = 0",
        "output": "1 ((1, 1))"
      }
    ],
    "bruteForce": {
      "intuition": "Nested loops checking absolute difference for all pairs.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(N)",
      "explanation": "Requires deduplication set."
    },
    "optimized": {
      "intuition": "Use a frequency map. If k > 0: count elements where `x + k` exists in map. If k == 0: count elements where frequency >= 2.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Eliminates duplicate pairs naturally."
    },
    "solutions": {
      "cpp": "int findPairs(vector<int>& nums, int k) {\n    if (k < 0) return 0;\n    unordered_map<int, int> map;\n    for (int x : nums) map[x]++;\n    int count = 0;\n    for (auto& p : map) {\n        if (k == 0) { if (p.second > 1) count++; }\n        else { if (map.count(p.first + k)) count++; }\n    }\n    return count;\n}",
      "java": "public class Solution {\n    public int findPairs(int[] nums, int k) {\n        if (k < 0) return 0;\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int x : nums) map.put(x, map.getOrDefault(x, 0) + 1);\n        int count = 0;\n        for (int x : map.keySet()) {\n            if (k == 0) {\n                if (map.get(x) >= 2) count++;\n            } else {\n                if (map.containsKey(x + k)) count++;\n            }\n        }\n        return count;\n    }\n}",
      "python": "def findPairs(nums: list[int], k: int) -> int:\n    if k < 0: return 0\n    count = collections.Counter(nums)\n    ans = 0\n    for x in count:\n        if k == 0 and count[x] > 1: ans += 1\n        elif k > 0 and (x + k) in count: ans += 1\n    return ans",
      "javascript": "function findPairs(nums, k) {\n    if (k < 0) return 0;\n    const map = new Map();\n    for (const x of nums) map.set(x, (map.get(x) || 0) + 1);\n    let count = 0;\n    for (const [x, freq] of map) {\n        if (k === 0) { if (freq >= 2) count++; }\n        else { if (map.has(x + k)) count++; }\n    }\n    return count;\n}"
    },
    "notes": "Only check `x + k` (not both `x + k` and `x - k`) to prevent counting pairs in both directions."
  },
  {
    "id": "hash_9",
    "section": "hashing",
    "order": 9,
    "title": "Group anagrams using hashing",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Hash Map",
      "Frequency Tuple Key"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/group-anagrams/",
    "videoUrl": "https://www.youtube.com/embed/vzdNOK2oB2E",
    "visualizationType": "two-pointer",
    "description": "Given an array of strings `strs`, group the anagrams together using character frequency counts as the hash map key in O(N * K) linear time.",
    "examples": [
      {
        "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
      }
    ],
    "bruteForce": {
      "intuition": "Sort each string of length K taking O(K log K) per string.",
      "timeComplexity": "O(N * K log K)",
      "spaceComplexity": "O(N * K)",
      "explanation": "Sorting adds log K factor."
    },
    "optimized": {
      "intuition": "Encode character count of 26 letters into a unique hash key string (e.g. `#1#0#0...#2`) to achieve strict O(N * K) time.",
      "timeComplexity": "O(N * K)",
      "spaceComplexity": "O(N * K)",
      "explanation": "Array frequency encoding bypasses sorting."
    },
    "solutions": {
      "cpp": "vector<vector<string>> groupAnagrams(vector<string>& strs) {\n    unordered_map<string, vector<string>> map;\n    for (string& s : strs) {\n        int count[26] = {0};\n        for (char c : s) count[c - 'a']++;\n        string key = \"\";\n        for (int i = 0; i < 26; i++) key += \"#\" + to_string(count[i]);\n        map[key].push_back(s);\n    }\n    vector<vector<string>> res;\n    for (auto& p : map) res.push_back(p.second);\n    return res;\n}",
      "java": "public class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        Map<String, List<String>> map = new HashMap<>();\n        for (String s : strs) {\n            int[] count = new int[26];\n            for (char c : s.toCharArray()) count[c - 'a']++;\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < 26; i++) sb.append('#').append(count[i]);\n            String key = sb.toString();\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);\n        }\n        return new ArrayList<>(map.values());\n    }\n}",
      "python": "def groupAnagrams(strs: list[str]) -> list[list[str]]:\n    groups = collections.defaultdict(list)\n    for s in strs:\n        count = [0] * 26\n        for c in s: count[ord(c) - 97] += 1\n        groups[tuple(count)].append(s)\n    return list(groups.values())",
      "javascript": "function groupAnagrams(strs) {\n    const map = new Map();\n    for (const s of strs) {\n        const count = new Array(26).fill(0);\n        for (let i = 0; i < s.length; i++) count[s.charCodeAt(i) - 97]++;\n        const key = count.join('#');\n        if (!map.has(key)) map.set(key, []);\n        map.get(key).push(s);\n    }\n    return Array.from(map.values());\n}"
    },
    "notes": "Tuples in Python or delimiter-separated strings in Java/JS serve as canonical frequency keys."
  }
];

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.HASHING_PROBLEMS = HASHING_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.HASHING_PROBLEMS = HASHING_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { HASHING_PROBLEMS };
}
