// ==========================================================================
// Generator: js/data-hashing.js (9 Hashing Questions from PDF)
// ==========================================================================

const fs = require('fs');
const path = require('path');

const HASHING_PROBLEMS = [
  {
    id: "hash_1",
    section: "hashing",
    order: 1,
    title: "Two Sum using HashMap",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Hash Map", "Complement Lookup"],
    companies: ["Google", "Amazon", "Apple", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/two-sum/",
    videoUrl: "https://www.youtube.com/embed/KLlXCFG5TnA",
    visualizationType: "two-pointer",
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target` using a HashMap in O(N) time.",
    examples: [
      { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]" },
      { input: "nums = [3, 2, 4], target = 6", output: "[1, 2]" }
    ],
    bruteForce: {
      intuition: "Check every pair with nested loops.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "N*(N-1)/2 iterations."
    },
    optimized: {
      intuition: "Store `value -> index` in a HashMap. For each num, check if `target - num` exists in map.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Single pass achieves expected linear time with O(1) lookups."
    },
    solutions: {
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> map;
    for (int i = 0; i < nums.size(); i++) {
        int comp = target - nums[i];
        if (map.count(comp)) return {map[comp], i};
        map[nums[i]] = i;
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
    notes: "Cannot use the same element twice: check map BEFORE inserting current element."
  },
  {
    id: "hash_2",
    section: "hashing",
    order: 2,
    title: "Count frequency of elements",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Hash Map", "Frequency Counting"],
    companies: ["TCS", "Infosys", "Wipro", "Amazon"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/frequency-of-array-elements-1587115620/1",
    videoUrl: "https://www.youtube.com/embed/2Idv0e6a-gE",
    visualizationType: "two-pointer",
    description: "Given an array `nums`, count the frequency of each element and return or print the frequencies in O(N) time.",
    examples: [
      { input: "nums = [10, 20, 20, 10, 10, 20, 5, 20]", output: "{10: 3, 20: 4, 5: 1}" }
    ],
    bruteForce: {
      intuition: "For each element, count its occurrences across the remaining array and mark visited.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      explanation: "Nested loop frequency check."
    },
    optimized: {
      intuition: "Single pass inserting elements into a HashMap with `map.put(x, map.getOrDefault(x, 0) + 1)`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Each element processed in O(1) expected time."
    },
    solutions: {
      cpp: `unordered_map<int, int> countFrequencies(vector<int>& nums) {
    unordered_map<int, int> freq;
    for (int x : nums) freq[x]++;
    return freq;
}`,
      java: `public class Solution {
    public Map<Integer, Integer> countFrequencies(int[] nums) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : nums) {
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }
        return freq;
    }
}`,
      python: `def countFrequencies(nums: list[int]) -> dict:
    return collections.Counter(nums)`,
      javascript: `function countFrequencies(nums) {
    const freq = new Map();
    for (const x of nums) {
        freq.set(x, (freq.get(x) || 0) + 1);
    }
    return Object.fromEntries(freq);
}`
    },
    notes: "Fundamental pattern for Top-K frequent elements, majority elements, and anagram validations."
  },
  {
    id: "hash_3",
    section: "hashing",
    order: 3,
    title: "First non-repeating character",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Hash Map", "Two-Pass Linear Scan"],
    companies: ["Amazon", "Google", "Facebook", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/first-unique-character-in-a-string/",
    videoUrl: "https://www.youtube.com/embed/2XmFgnpE9eU",
    visualizationType: "two-pointer",
    description: "Given a string `s`, find the first non-repeating character in it and return its index. If it does not exist, return `-1`.",
    examples: [
      { input: 's = "leetcode"', output: "0 (Character 'l')" },
      { input: 's = "loveleetcode"', output: "2 (Character 'v')" },
      { input: 's = "aabb"', output: "-1" }
    ],
    bruteForce: {
      intuition: "For each character, scan the entire string to verify uniqueness.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Quadratic nested search."
    },
    optimized: {
      intuition: "First pass: populate frequency array `count[26]`. Second pass: scan string and return the first character with `count[c - 'a'] == 1`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) (fixed 26 letters)",
      explanation: "Two linear passes in O(N) time and O(1) memory."
    },
    solutions: {
      cpp: `int firstUniqChar(string s) {
    int count[26] = {0};
    for (char c : s) count[c - 'a']++;
    for (int i = 0; i < s.size(); i++) {
        if (count[s[i] - 'a'] == 1) return i;
    }
    return -1;
}`,
      java: `public class Solution {
    public int firstUniqChar(String s) {
        int[] count = new int[26];
        for (char c : s.toCharArray()) count[c - 'a']++;
        for (int i = 0; i < s.length(); i++) {
            if (count[s.charAt(i) - 'a'] == 1) return i;
        }
        return -1;
    }
}`,
      python: `def firstUniqChar(s: str) -> int:
    count = collections.Counter(s)
    for i, c in enumerate(s):
        if count[c] == 1: return i
    return -1`,
      javascript: `function firstUniqChar(s) {
    const count = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) count[s.charCodeAt(i) - 97]++;
    for (let i = 0; i < s.length; i++) {
        if (count[s.charCodeAt(i) - 97] === 1) return i;
    }
    return -1;
}`
    },
    notes: "Second pass must iterate over the original string to preserve order of appearance."
  },
  {
    id: "hash_4",
    section: "hashing",
    order: 4,
    title: "Longest consecutive sequence",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Hash Set", "Sequence Boundary Tracking"],
    companies: ["Google", "Amazon", "Spotify", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/longest-consecutive-sequence/",
    videoUrl: "https://www.youtube.com/embed/P6RZZMu_maU",
    visualizationType: "two-pointer",
    description: "Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence in O(N) time using hashing.",
    examples: [
      { input: "nums = [100, 4, 200, 1, 3, 2]", output: "4" },
      { input: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]", output: "9" }
    ],
    bruteForce: {
      intuition: "Sort array and count adjacent differences of 1.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      explanation: "Sorting does not meet O(N) requirement."
    },
    optimized: {
      intuition: "Store all numbers in a HashSet. Only expand streak from numbers `x` where `x - 1` is NOT in the set.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Every number is visited at most twice."
    },
    solutions: {
      cpp: `int longestConsecutive(vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    int maxLen = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int curr = x, len = 1;
            while (s.count(curr + 1)) { curr++; len++; }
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
                while (set.contains(curr + 1)) { curr++; len++; }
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
            while (set.has(curr + 1)) { curr++; len++; }
            maxLen = Math.max(maxLen, len);
        }
    }
    return maxLen;
}`
    },
    notes: "Checking `!set.contains(x - 1)` is critical to ensure O(N) runtime."
  },
  {
    id: "hash_5",
    section: "hashing",
    order: 5,
    title: "Subarray with sum K",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Prefix Sum", "Hash Map"],
    companies: ["Amazon", "Facebook", "Microsoft", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/subarray-sum-equals-k/",
    videoUrl: "https://www.youtube.com/embed/fFVZt-6sgyo",
    visualizationType: "two-pointer",
    description: "Given an array of integers `nums` and an integer `k`, determine if there exists a contiguous subarray that sums to `k` (or return true/false).",
    examples: [
      { input: "nums = [1, 2, 3], k = 3", output: "true ([1, 2] or [3])" },
      { input: "nums = [1, -1, 0], k = 0", output: "true" }
    ],
    bruteForce: {
      intuition: "Check sum of all subarrays in O(N²).",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Iterates through all possible subarray boundaries."
    },
    optimized: {
      intuition: "Prefix Sum + HashSet: Running sum `currSum`. If `(currSum - k)` has been seen before in prefix sums, a subarray with sum k exists.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "prefixSum[j] - prefixSum[i] = k ==> prefixSum[i] = prefixSum[j] - k."
    },
    solutions: {
      cpp: `bool hasSubarraySumK(vector<int>& nums, int k) {
    unordered_set<int> seen;
    seen.insert(0);
    int curr = 0;
    for (int x : nums) {
        curr += x;
        if (seen.count(curr - k)) return true;
        seen.insert(curr);
    }
    return false;
}`,
      java: `public class Solution {
    public boolean hasSubarraySumK(int[] nums, int k) {
        Set<Integer> seen = new HashSet<>();
        seen.add(0);
        int curr = 0;
        for (int x : nums) {
            curr += x;
            if (seen.contains(curr - k)) return true;
            seen.add(curr);
        }
        return false;
    }
}`,
      python: `def hasSubarraySumK(nums: list[int], k: int) -> bool:
    seen = {0}
    curr = 0
    for x in nums:
        curr += x
        if (curr - k) in seen: return True
        seen.add(curr)
    return False`,
      javascript: `function hasSubarraySumK(nums, k) {
    const seen = new Set([0]);
    let curr = 0;
    for (const x of nums) {
        curr += x;
        if (seen.has(curr - k)) return true;
        seen.add(curr);
    }
    return false;
}`
    },
    notes: "Remember to initialize `seen.add(0)` to handle subarrays starting at index 0."
  },
  {
    id: "hash_6",
    section: "hashing",
    order: 6,
    title: "Count subarrays with given sum",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Prefix Sum", "Hash Map Frequency Accumulator"],
    companies: ["Amazon", "Google", "Facebook", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/subarray-sum-equals-k/",
    videoUrl: "https://www.youtube.com/embed/fFVZt-6sgyo",
    visualizationType: "two-pointer",
    description: "Given an array of integers `nums` and an integer `k`, return the total number of subarrays whose sum equals to `k`.",
    examples: [
      { input: "nums = [1, 1, 1], k = 2", output: "2" },
      { input: "nums = [1, 2, 3], k = 3", output: "2" }
    ],
    bruteForce: {
      intuition: "Compute all subarray sums with nested loops.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Evaluates N^2 subarrays."
    },
    optimized: {
      intuition: "Maintain `Map<PrefixSum, Frequency>`. Add `map.getOrDefault(currSum - k, 0)` to count on every step.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Single pass accumulator."
    },
    solutions: {
      cpp: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> prefixMap;
    prefixMap[0] = 1;
    int curr = 0, count = 0;
    for (int x : nums) {
        curr += x;
        if (prefixMap.count(curr - k)) count += prefixMap[curr - k];
        prefixMap[curr]++;
    }
    return count;
}`,
      java: `public class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> map = new HashMap<>();
        map.put(0, 1);
        int curr = 0, count = 0;
        for (int x : nums) {
            curr += x;
            if (map.containsKey(curr - k)) count += map.get(curr - k);
            map.put(curr, map.getOrDefault(curr, 0) + 1);
        }
        return count;
    }
}`,
      python: `def subarraySum(nums: list[int], k: int) -> int:
    map_ = collections.defaultdict(int)
    map_[0] = 1
    curr = count = 0
    for x in nums:
        curr += x
        count += map_[curr - k]
        map_[curr] += 1
    return count`,
      javascript: `function subarraySum(nums, k) {
    const map = new Map([[0, 1]]);
    let curr = 0, count = 0;
    for (const x of nums) {
        curr += x;
        if (map.has(curr - k)) count += map.get(curr - k);
        map.set(curr, (map.get(curr) || 0) + 1);
    }
    return count;
}`
    },
    notes: "Works flawlessly with negative numbers where sliding window fails."
  },
  {
    id: "hash_7",
    section: "hashing",
    order: 7,
    title: "Longest subarray with equal 0s and 1s",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Prefix Sum with Replacement", "Hash Map Index Tracking"],
    companies: ["Amazon", "Microsoft", "Google", "Paytm"],
    leetcodeUrl: "https://leetcode.com/problems/contiguous-array/",
    videoUrl: "https://www.youtube.com/embed/9ZyLjjk536U",
    visualizationType: "two-pointer",
    description: "Given a binary array `nums`, return the maximum length of a contiguous subarray with an equal number of `0`s and `1`s.",
    examples: [
      { input: "nums = [0, 1]", output: "2" },
      { input: "nums = [0, 1, 0]", output: "2" }
    ],
    bruteForce: {
      intuition: "Check every subarray and verify if count(0) == count(1).",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Evaluates N^2 subarrays."
    },
    optimized: {
      intuition: "Treat 0 as -1 and 1 as +1. Equal 0s and 1s becomes finding the longest subarray with sum = 0! Use a HashMap mapping `prefixSum -> firstSeenIndex`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "If prefix sum repeats at index i, the subarray between previous index and i has sum 0."
    },
    solutions: {
      cpp: `int findMaxLength(vector<int>& nums) {
    unordered_map<int, int> map;
    map[0] = -1;
    int curr = 0, maxLen = 0;
    for (int i = 0; i < nums.size(); i++) {
        curr += (nums[i] == 1 ? 1 : -1);
        if (map.count(curr)) maxLen = max(maxLen, i - map[curr]);
        else map[curr] = i;
    }
    return maxLen;
}`,
      java: `public class Solution {
    public int findMaxLength(int[] nums) {
        Map<Integer, Integer> map = new HashMap<>();
        map.put(0, -1);
        int curr = 0, maxLen = 0;
        for (int i = 0; i < nums.length; i++) {
            curr += (nums[i] == 1 ? 1 : -1);
            if (map.containsKey(curr)) maxLen = Math.max(maxLen, i - map.get(curr));
            else map.put(curr, i);
        }
        return maxLen;
    }
}`,
      python: `def findMaxLength(nums: list[int]) -> int:
    map_ = {0: -1}
    curr = max_len = 0
    for i, x in enumerate(nums):
        curr += (1 if x == 1 else -1)
        if curr in map_: max_len = max(max_len, i - map_[curr])
        else: map_[curr] = i
    return max_len`,
      javascript: `function findMaxLength(nums) {
    const map = new Map([[0, -1]]);
    let curr = 0, maxLen = 0;
    for (let i = 0; i < nums.length; i++) {
        curr += (nums[i] === 1 ? 1 : -1);
        if (map.has(curr)) maxLen = Math.max(maxLen, i - map.get(curr));
        else map.set(curr, i);
    }
    return maxLen;
}`
    },
    notes: "Only store the FIRST occurrence of a prefix sum in the map to maximize the length `(i - firstSeenIndex)`."
  },
  {
    id: "hash_8",
    section: "hashing",
    order: 8,
    title: "Find pairs with a given difference/sum",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Hash Set", "Pair Matching"],
    companies: ["Amazon", "Uber", "Goldman Sachs", "Visa"],
    leetcodeUrl: "https://leetcode.com/problems/k-diff-pairs-in-an-array/",
    videoUrl: "https://www.youtube.com/embed/WHfl_p3z73k",
    visualizationType: "two-pointer",
    description: "Given an array of integers `nums` and an integer `k`, return the number of unique pairs `(nums[i], nums[j])` where `i != j` and `|nums[i] - nums[j]| == k`.",
    examples: [
      { input: "nums = [3, 1, 4, 1, 5], k = 2", output: "2 ((1, 3) and (3, 5))" },
      { input: "nums = [1, 2, 3, 4, 5], k = 1", output: "4" },
      { input: "nums = [1, 3, 1, 5, 4], k = 0", output: "1 ((1, 1))" }
    ],
    bruteForce: {
      intuition: "Nested loops checking absolute difference for all pairs.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      explanation: "Requires deduplication set."
    },
    optimized: {
      intuition: "Use a frequency map. If k > 0: count elements where `x + k` exists in map. If k == 0: count elements where frequency >= 2.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Eliminates duplicate pairs naturally."
    },
    solutions: {
      cpp: `int findPairs(vector<int>& nums, int k) {
    if (k < 0) return 0;
    unordered_map<int, int> map;
    for (int x : nums) map[x]++;
    int count = 0;
    for (auto& p : map) {
        if (k == 0) { if (p.second > 1) count++; }
        else { if (map.count(p.first + k)) count++; }
    }
    return count;
}`,
      java: `public class Solution {
    public int findPairs(int[] nums, int k) {
        if (k < 0) return 0;
        Map<Integer, Integer> map = new HashMap<>();
        for (int x : nums) map.put(x, map.getOrDefault(x, 0) + 1);
        int count = 0;
        for (int x : map.keySet()) {
            if (k == 0) {
                if (map.get(x) >= 2) count++;
            } else {
                if (map.containsKey(x + k)) count++;
            }
        }
        return count;
    }
}`,
      python: `def findPairs(nums: list[int], k: int) -> int:
    if k < 0: return 0
    count = collections.Counter(nums)
    ans = 0
    for x in count:
        if k == 0 and count[x] > 1: ans += 1
        elif k > 0 and (x + k) in count: ans += 1
    return ans`,
      javascript: `function findPairs(nums, k) {
    if (k < 0) return 0;
    const map = new Map();
    for (const x of nums) map.set(x, (map.get(x) || 0) + 1);
    let count = 0;
    for (const [x, freq] of map) {
        if (k === 0) { if (freq >= 2) count++; }
        else { if (map.has(x + k)) count++; }
    }
    return count;
}`
    },
    notes: "Only check `x + k` (not both `x + k` and `x - k`) to prevent counting pairs in both directions."
  },
  {
    id: "hash_9",
    section: "hashing",
    order: 9,
    title: "Group anagrams using hashing",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Hash Map", "Frequency Tuple Key"],
    companies: ["Amazon", "Microsoft", "Google", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/group-anagrams/",
    videoUrl: "https://www.youtube.com/embed/vzdNOK2oB2E",
    visualizationType: "two-pointer",
    description: "Given an array of strings `strs`, group the anagrams together using character frequency counts as the hash map key in O(N * K) linear time.",
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' }
    ],
    bruteForce: {
      intuition: "Sort each string of length K taking O(K log K) per string.",
      timeComplexity: "O(N * K log K)",
      spaceComplexity: "O(N * K)",
      explanation: "Sorting adds log K factor."
    },
    optimized: {
      intuition: "Encode character count of 26 letters into a unique hash key string (e.g. `#1#0#0...#2`) to achieve strict O(N * K) time.",
      timeComplexity: "O(N * K)",
      spaceComplexity: "O(N * K)",
      explanation: "Array frequency encoding bypasses sorting."
    },
    solutions: {
      cpp: `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> map;
    for (string& s : strs) {
        int count[26] = {0};
        for (char c : s) count[c - 'a']++;
        string key = "";
        for (int i = 0; i < 26; i++) key += "#" + to_string(count[i]);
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
            int[] count = new int[26];
            for (char c : s.toCharArray()) count[c - 'a']++;
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < 26; i++) sb.append('#').append(count[i]);
            String key = sb.toString();
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(map.values());
    }
}`,
      python: `def groupAnagrams(strs: list[str]) -> list[list[str]]:
    groups = collections.defaultdict(list)
    for s in strs:
        count = [0] * 26
        for c in s: count[ord(c) - 97] += 1
        groups[tuple(count)].append(s)
    return list(groups.values())`,
      javascript: `function groupAnagrams(strs) {
    const map = new Map();
    for (const s of strs) {
        const count = new Array(26).fill(0);
        for (let i = 0; i < s.length; i++) count[s.charCodeAt(i) - 97]++;
        const key = count.join('#');
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(s);
    }
    return Array.from(map.values());
}`
    },
    notes: "Tuples in Python or delimiter-separated strings in Java/JS serve as canonical frequency keys."
  }
];

const targetPath = path.join(__dirname, '..', 'js', 'data-hashing.js');
const fileContent = `// Section 4: Hashing (9 Questions - From Placement Preparation PDF)\nconst HASHING_PROBLEMS = ${JSON.stringify(HASHING_PROBLEMS, null, 2)};\n\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = { HASHING_PROBLEMS };\n}\n`;

fs.writeFileSync(targetPath, fileContent, 'utf8');
console.log('Successfully wrote js/data-hashing.js with 9 questions!');
