// Patterns 16 to 20: Essential Advanced Placement Patterns

const PATTERNS_16_TO_20 = [
  {
    id: "pattern-16",
    num: "16",
    title: "Prefix Sum & Hash Map Pattern",
    videoFeatured: false,
    category: "hashing",
    difficulty: "Medium",
    frequency: "Extremely High (FAANG 96%)",
    tagline: "Transform continuous range sum queries into instant O(1) hash map difference lookups.",
    mentalModel: "The sum of any subarray nums[i..j] is equal to PrefixSum[j] - PrefixSum[i - 1]. Therefore, if we want to find whether any subarray sums to K: PrefixSum[j] - PrefixSum[i - 1] = K <=> PrefixSum[i - 1] = PrefixSum[j] - K. By tracking running prefix sums in a Hash Map mapping `sum -> count_or_earliest_index`, we can detect target subarrays in O(1) during a single linear scan.",
    triggerKeywords: [
      "Subarray sum equals K",
      "Longest subarray with sum 0 or K",
      "Contiguous array with equal number of 0s and 1s",
      "Number of subarrays divisible by K",
      "Product of array except self"
    ],
    variations: [
      {
        name: "Count Subarrays (Map: sum -> frequency)",
        desc: "Add `map.getOrDefault(currentSum - k, 0)` to total count. Used in Subarray Sum Equals K."
      },
      {
        name: "Max Length Subarray (Map: sum -> earliest index)",
        desc: "Store only the first time each prefix sum is seen to maximize `currentIndex - firstIndex`."
      },
      {
        name: "Binary 0s and 1s Balance",
        desc: "Transform 0s into -1s; problem reduces to finding longest subarray with sum equal to 0."
      }
    ],
    steps: [
      { title: "Initialize Base Prefix", desc: "Always seed map with `map.put(0, 1)` (or `map.put(0, -1)` for length) to account for subarrays starting at index 0." },
      { title: "Maintain Running Sum", desc: "Iterate array, accumulating `currSum += nums[i]`." },
      { title: "Query Complement", desc: "Check if `map.containsKey(currSum - k)`. If yes, add frequency or update max length." },
      { title: "Store Current Sum", desc: "Update map with `currSum`." }
    ],
    asciiDiagram: `
Prefix Sum Subarray Difference:
Array:       [  3,   4,   7,   2,  -3,   1,   4,   2 ]
PrefixSum:   [  3,   7,  14,  16,  13,  14,  18,  20 ]
Target K = 7:
At index 2 (val 7):  currSum = 14.  Look for: 14 - 7 = 7!
Found prefix sum 7 at index 1! Subarray (1..2] = [7] sums to 7!
`,
    templates: {
      java: `public class PrefixSumTemplate {
    // Subarray Sum Equals K
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixCounts = new HashMap<>();
        prefixCounts.put(0, 1); // Base case: empty prefix has sum 0

        int currentSum = 0, totalCount = 0;
        for (int x : nums) {
            currentSum += x;
            // Check if complement (currentSum - k) was previously seen
            if (prefixCounts.containsKey(currentSum - k)) {
                totalCount += prefixCounts.get(currentSum - k);
            }
            prefixCounts.put(currentSum, prefixCounts.getOrDefault(currentSum, 0) + 1);
        }
        return totalCount;
    }
}`,
      cpp: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> prefixCounts;
    prefixCounts[0] = 1;
    int currentSum = 0, totalCount = 0;
    for (int x : nums) {
        currentSum += x;
        if (prefixCounts.count(currentSum - k)) {
            totalCount += prefixCounts[currentSum - k];
        }
        prefixCounts[currentSum]++;
    }
    return totalCount;
}`,
      python: `def subarray_sum(nums: list[int], k: int) -> int:
    prefix_counts = {0: 1}
    current_sum = total_count = 0
    for x in nums:
        current_sum += x
        if current_sum - k in prefix_counts:
            total_count += prefix_counts[current_sum - k]
        prefix_counts[current_sum] = prefix_counts.get(current_sum, 0) + 1
    return total_count`,
      javascript: `function subarraySum(nums, k) {
    const prefixCounts = new Map();
    prefixCounts.set(0, 1);
    let currentSum = 0, totalCount = 0;
    for (const x of nums) {
        currentSum += x;
        if (prefixCounts.has(currentSum - k)) {
            totalCount += prefixCounts.get(currentSum - k);
        }
        prefixCounts.set(currentSum, (prefixCounts.get(currentSum) || 0) + 1);
    }
    return totalCount;
}`
    },
    dryRun: {
      problem: "Subarray Sum Equals K = 3 on nums = [1, 2, 3]",
      headers: ["Index", "x", "currSum", "Needed (currSum - 3)", "Map State", "Total Count"],
      rows: [
        ["Initial", "—", "0", "—", "{0: 1}", "0"],
        ["0", "1", "1", "1 - 3 = -2 (Not in map)", "{0: 1, 1: 1}", "0"],
        ["1", "2", "3", "3 - 3 = 0 (IN MAP: +1)", "{0: 1, 1: 1, 3: 1}", "1 ([1, 2])"],
        ["2", "3", "6", "6 - 3 = 3 (IN MAP: +1)", "{0: 1, 1: 1, 3: 1, 6: 1}", "2 ([3])"]
      ]
    },
    complexity: {
      best: "O(N)",
      average: "O(N)",
      worst: "O(N)",
      auxSpace: "O(N) hash map"
    },
    benchmarkProblems: [
      { title: "Subarray with Sum K", id: "hash_5", diff: "medium" },
      { title: "Longest Subarray with Sum 0", id: "hash_6", diff: "medium" },
      { title: "Product of Array Except Self", id: "arr_14", diff: "medium" }
    ],
    pitfalls: [
      "Forgetting base case `prefixCounts.put(0, 1)`: completely misses subarrays starting at index 0.",
      "Updating earliest index map: when finding MAX length, do NOT overwrite an existing prefix sum in map (overwriting reduces subarray length).",
      "Using sliding window when array contains negative numbers (sliding window requires non-negative monotonicity; prefix sum + map works with negatives)."
    ]
  },
  {
    id: "pattern-17",
    num: "17",
    title: "In-Place Reversal of Linked List Pattern",
    videoFeatured: false,
    category: "linkedlists",
    difficulty: "Medium",
    frequency: "High (FAANG 92%)",
    tagline: "Rewire next pointers in-place using three pointers without allocating new memory.",
    mentalModel: "Reversing a linked list in-place is the ultimate pointer discipline test. Rather than allocating an array or copying values, we maintain three pointers: `prev`, `curr`, and `next`. At each node, we save `next = curr.next`, point `curr.next` back to `prev`, and advance both pointers forward.",
    triggerKeywords: [
      "Reverse singly linked list",
      "Reverse linked list between positions left and right",
      "Reverse nodes in K-group",
      "Palindrome linked list (reversing second half)",
      "Reorder list"
    ],
    variations: [
      {
        name: "Full Reversal",
        desc: "Reverse all nodes from head to tail. Returns `prev` as new head."
      },
      {
        name: "Sublist Reversal [left, right]",
        desc: "Use a dummy node. Advance to node `left - 1`, and iteratively shift nodes to front using head-insertion."
      },
      {
        name: "K-Group Reversal",
        desc: "Check if at least K nodes remain. If yes, reverse K nodes and recursively link to next group; if no, leave unchanged."
      }
    ],
    steps: [
      { title: "Initialize Pointers", desc: "Set `ListNode prev = null, curr = head;`." },
      { title: "Cache Next Node", desc: "Store `ListNode nextNode = curr.next;` so the rest of the list isn't lost." },
      { title: "Rewire Backward", desc: "Point `curr.next = prev;`." },
      { title: "Shift Forward", desc: "Advance: `prev = curr; curr = nextNode;`." },
      { title: "Return New Head", desc: "When `curr == null`, `prev` points to the new reversed head." }
    ],
    asciiDiagram: `
Three-Pointer Step-by-Step Reversal:
Initial:   null <- prev    [1] -> [2] -> [3] -> null
                           curr   next

Step 1:    Rewire: 1.next = prev (null)
           Advance: prev = 1, curr = 2

State 1:   null <- [1] <- prev    [2] -> [3] -> null
                                  curr   next

Step 2:    Rewire: 2.next = 1
           Advance: prev = 2, curr = 3 ...
`,
    templates: {
      java: `public class LinkedListReversalTemplate {
    // 1. Standard Full Reversal
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode nextTemp = curr.next; // Cache
            curr.next = prev;             // Rewire
            prev = curr;                  // Advance prev
            curr = nextTemp;              // Advance curr
        }
        return prev;
    }

    // 2. Reverse Nodes in K-Group
    public ListNode reverseKGroup(ListNode head, int k) {
        ListNode curr = head;
        int count = 0;
        while (curr != null && count < k) {
            curr = curr.next;
            count++;
        }
        if (count == k) {
            ListNode reversedHead = reverseKNodes(head, k);
            head.next = reverseKGroup(curr, k); // Recurse for remainder
            return reversedHead;
        }
        return head;
    }

    private ListNode reverseKNodes(ListNode head, int k) {
        ListNode prev = null, curr = head;
        while (k-- > 0) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
}`,
      cpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`,
      python: `def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:
    prev, curr = None, head
    while curr:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node
    return prev`,
      javascript: `function reverseList(head) {
    let prev = null, curr = head;
    while (curr !== null) {
        const nextNode = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`
    },
    dryRun: {
      problem: "Reverse List [1 -> 2 -> 3]",
      headers: ["Step", "prev", "curr", "curr.next (After Rewire)", "Next Iteration curr"],
      rows: [
        ["0", "null", "1", "null", "2"],
        ["1", "1", "2", "1", "3"],
        ["2", "2", "3", "2", "null"],
        ["End", "3 (New Head)", "null", "—", "Returns Node 3 -> 2 -> 1 -> null"]
      ]
    },
    complexity: {
      best: "O(N)",
      average: "O(N)",
      worst: "O(N)",
      auxSpace: "O(1) strictly in-place"
    },
    benchmarkProblems: [
      { title: "Reverse a Singly Linked List", id: "ll_1", diff: "easy" },
      { title: "Reverse Nodes in K-Group", id: "ll_12", diff: "hard" },
      { title: "Palindrome Linked List", id: "ll_7", diff: "easy" }
    ],
    pitfalls: [
      "Losing list reference: setting `curr.next = prev` before caching `curr.next` causes remaining nodes to be lost.",
      "Returning `curr` instead of `prev` at end (when loop exits, `curr` is null!).",
      "Cycles in sublist reversal: failing to reconnect the original sublist tail to the remaining unreversed segment."
    ]
  },
  {
    id: "pattern-18",
    num: "18",
    title: "Cyclic Sort Pattern",
    videoFeatured: false,
    category: "sorting",
    difficulty: "Medium",
    frequency: "High (FAANG 88%)",
    tagline: "Sort numbers in range [1, N] to their exact indices in O(N) linear time and O(1) space.",
    mentalModel: "When given an array containing integers in the range 1 to N, every number has a unique 'correct' home: number X belongs at index X - 1. Instead of comparison sorting (O(N log N)), we examine each element: if it is not at its correct home, we swap it with whatever is currently sitting at its home. Since each swap places at least one element into its permanent position, the process completes in at most 2N operations.",
    triggerKeywords: [
      "Numbers in range 1 to N or 0 to N",
      "Find the missing number",
      "Find all duplicate numbers",
      "First Missing Positive (Hard in O(N) and O(1) space)",
      "Set Mismatch (one duplicate, one missing)"
    ],
    variations: [
      {
        name: "1 to N Mapping",
        desc: "Element `nums[i]` belongs at index `nums[i] - 1`. Swap if `nums[i] != nums[nums[i] - 1]`."
      },
      {
        name: "First Missing Positive",
        desc: "Ignore numbers <= 0 and > N. Place valid numbers in range `[1, N]` into `nums[i] - 1`. First index `i` where `nums[i] != i + 1` is answer."
      }
    ],
    steps: [
      { title: "Pointer Initialization", desc: "Start index `i = 0`." },
      { title: "Home Index Check", desc: "Calculate `correctIdx = nums[i] - 1`." },
      { title: "Swap or Advance", desc: "If `nums[i]` is in valid range and `nums[i] != nums[correctIdx]`: swap `nums[i]` and `nums[correctIdx]`. DO NOT increment `i` (must re-check the swapped-in value!)." },
      { title: "Advance Pointer", desc: "If `nums[i]` is already at its home, increment `i++`." },
      { title: "Second Scan for Anomalies", desc: "Scan `0..N-1`: first position where `nums[i] != i + 1` reveals the missing or duplicate number." }
    ],
    asciiDiagram: `
Cyclic Sort Swapping to Home:
Array: [ 3,  5,  2,  1,  4 ]
Idx:     0   1   2   3   4

i = 0 (val 3): 3 belongs at idx 2! Swap nums[0] and nums[2]:
Array: [ 2,  5,  3,  1,  4 ]  (3 is home! Re-check idx 0 with val 2)

i = 0 (val 2): 2 belongs at idx 1! Swap nums[0] and nums[1]:
Array: [ 5,  2,  3,  1,  4 ]  (2 is home!)

i = 0 (val 5): Swap nums[0] and nums[4]:
Array: [ 4,  2,  3,  1,  5 ]

i = 0 (val 4): Swap nums[0] and nums[3]:
Array: [ 1,  2,  3,  4,  5 ]  (ALL IN ORDER in O(N)!)
`,
    templates: {
      java: `public class CyclicSortTemplate {
    // First Missing Positive in O(N) time and O(1) space
    public int firstMissingPositive(int[] nums) {
        int n = nums.length;
        int i = 0;

        while (i < n) {
            int correctIdx = nums[i] - 1;
            // Only place numbers in range [1, n] and prevent infinite swaps of duplicate values
            if (nums[i] > 0 && nums[i] <= n && nums[i] != nums[correctIdx]) {
                int temp = nums[i];
                nums[i] = nums[correctIdx];
                nums[correctIdx] = temp;
            } else {
                i++;
            }
        }

        // Find first mismatch
        for (i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }
        return n + 1;
    }
}`,
      cpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size(), i = 0;
    while (i < n) {
        long long correct = (long long)nums[i] - 1;
        if (nums[i] > 0 && nums[i] <= n && nums[i] != nums[correct]) {
            swap(nums[i], nums[correct]);
        } else {
            i++;
        }
    }
    for (i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
      python: `def first_missing_positive(nums: list[int]) -> int:
    n, i = len(nums), 0
    while i < n:
        correct = nums[i] - 1
        if 0 < nums[i] <= n and nums[i] != nums[correct]:
            nums[i], nums[correct] = nums[correct], nums[i]
        else:
            i += 1
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`,
      javascript: `function firstMissingPositive(nums) {
    const n = nums.length;
    let i = 0;
    while (i < n) {
        const correct = nums[i] - 1;
        if (nums[i] > 0 && nums[i] <= n && nums[i] !== nums[correct]) {
            const temp = nums[i];
            nums[i] = nums[correct];
            nums[correct] = temp;
        } else {
            i++;
        }
    }
    for (i = 0; i < n; i++) {
        if (nums[i] !== i + 1) return i + 1;
    }
    return n + 1;
}`
    },
    dryRun: {
      problem: "Missing Number on nums = [3, 0, 1] (range [0, 3])",
      headers: ["Index i", "Nums[i]", "Target Index", "Action Taken", "Array State"],
      rows: [
        ["0", "3", "3 (Out of bounds)", "Skip (i++)", "[3, 0, 1]"],
        ["1", "0", "0", "Swap idx 1 and idx 0", "[0, 3, 1]"],
        ["1", "3", "3 (Out of bounds)", "Skip (i++)", "[0, 3, 1]"],
        ["2", "1", "1", "Swap idx 2 and idx 1", "[0, 1, 3]"],
        ["Scan", "nums[2] = 3 != 2", "Mismatch found!", "Missing number is 2!"]
      ]
    },
    complexity: {
      best: "O(N)",
      average: "O(N)",
      worst: "O(N) at most 2N swaps",
      auxSpace: "O(1) strictly in-place"
    },
    benchmarkProblems: [
      { title: "Find the Missing Number", id: "arr_5", diff: "easy" },
      { title: "Find Duplicate in Array", id: "arr_6", diff: "medium" },
      { title: "First Missing Positive", id: "arr_1", diff: "hard" }
    ],
    pitfalls: [
      "Infinite swap loop: checking `nums[i] != i + 1` instead of `nums[i] != nums[correct]` (if duplicate exists, values swap endlessly!).",
      "Advancing `i++` inside the swap block (must keep `i` stationary to check newly placed number).",
      "Integer overflow in C++ when computing `correctIdx = nums[i] - 1` if `nums[i] = Integer.MIN_VALUE`."
    ]
  },
  {
    id: "pattern-19",
    num: "19",
    title: "Trie (Prefix Tree) Pattern",
    videoFeatured: false,
    category: "trees",
    difficulty: "Medium",
    frequency: "High (FAANG 85%)",
    tagline: "Tree structure storing strings character-by-character for O(L) prefix lookups and autocomplete.",
    mentalModel: "Hash tables can look up exact string matches in O(L) time, but they cannot search for all words sharing a common prefix (e.g. searching 'app' for 'apple', 'application'). A Trie shares common prefixes across branches. Each node has up to 26 child pointers (for 'a'-'z') and a boolean flag indicating word completion.",
    triggerKeywords: [
      "Prefix matching / startsWith",
      "Autocomplete / Typeahead search",
      "Word search II in 2D boggle board",
      "Replace words with shortest dictionary root",
      "Maximum XOR of two numbers in an array (Bitwise Trie)"
    ],
    variations: [
      {
        name: "Standard Character Trie",
        desc: "Children array `TrieNode[26]`, boolean `isEndOfWord`. Insert and search take O(Length)."
      },
      {
        name: "Bitwise 0/1 Binary Trie",
        desc: "Children array `TrieNode[2]` storing 32-bit binary representations. Used to query Maximum XOR in O(32 * N)."
      }
    ],
    steps: [
      { title: "Node Definition", desc: "Define `TrieNode { TrieNode[] children = new TrieNode[26]; boolean isEnd; }`." },
      { title: "Insert Operation", desc: "For each char `c`: if child `c - 'a'` is null, create it. Move to child. Mark `curr.isEnd = true` at end." },
      { title: "Search Operation", desc: "Traverse characters. If any child is null, return false. At string end, return `curr.isEnd`." },
      { title: "Prefix Search (startsWith)", desc: "Traverse characters. If all path nodes exist, return true (regardless of `isEnd`)." }
    ],
    asciiDiagram: `
Trie Storage for ["app", "apple", "bat"]:
             (Root)
            /      \\
          'a'      'b'
           |        |
          'p'      'a'
           |        |
         ['p']*    ['t']*
           |
          'l'
           |
         ['e']*      (* denotes isEndOfWord = true)
`,
    templates: {
      java: `public class TrieTemplate {
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEndOfWord = false;
    }

    private final TrieNode root = new TrieNode();

    public void insert(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) {
                curr.children[idx] = new TrieNode();
            }
            curr = curr.children[idx];
        }
        curr.isEndOfWord = true;
    }

    public boolean search(String word) {
        TrieNode node = findNode(word);
        return node != null && node.isEndOfWord;
    }

    public boolean startsWith(String prefix) {
        return findNode(prefix) != null;
    }

    private TrieNode findNode(String str) {
        TrieNode curr = root;
        for (char c : str.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return null;
            curr = curr.children[idx];
        }
        return curr;
    }
}`,
      cpp: `class Trie {
    struct Node {
        Node* next[26] = {nullptr};
        bool isEnd = false;
    };
    Node* root = new Node();
public:
    void insert(string word) {
        Node* curr = root;
        for (char c : word) {
            if (!curr->next[c - 'a']) curr->next[c - 'a'] = new Node();
            curr = curr->next[c - 'a'];
        }
        curr->isEnd = true;
    }
    bool search(string word) {
        Node* curr = root;
        for (char c : word) {
            if (!curr->next[c - 'a']) return false;
            curr = curr->next[c - 'a'];
        }
        return curr->isEnd;
    }
    bool startsWith(string prefix) {
        Node* curr = root;
        for (char c : prefix) {
            if (!curr->next[c - 'a']) return false;
            curr = curr->next[c - 'a'];
        }
        return true;
    }
};`,
      python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        curr = self.root
        for c in word:
            if c not in curr.children:
                curr.children[c] = TrieNode()
            curr = curr.children[c]
        curr.is_end = True

    def search(self, word: str) -> bool:
        curr = self.root
        for c in word:
            if c not in curr.children:
                return False
            curr = curr.children[c]
        return curr.is_end

    def startsWith(self, prefix: str) -> bool:
        curr = self.root
        for c in prefix:
            if c not in curr.children:
                return False
            curr = curr.children[c]
        return True`,
      javascript: `class TrieNode {
    constructor() {
        this.children = {};
        this.isEnd = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }
    insert(word) {
        let curr = this.root;
        for (const c of word) {
            if (!curr.children[c]) curr.children[c] = new TrieNode();
            curr = curr.children[c];
        }
        curr.isEnd = true;
    }
    search(word) {
        let curr = this.root;
        for (const c of word) {
            if (!curr.children[c]) return false;
            curr = curr.children[c];
        }
        return curr.isEnd;
    }
    startsWith(prefix) {
        let curr = this.root;
        for (const c of prefix) {
            if (!curr.children[c]) return false;
            curr = curr.children[c];
        }
        return true;
    }
}`
    },
    dryRun: {
      problem: "Insert 'app', 'apple' and test search('app') vs startsWith('appl')",
      headers: ["Operation", "Input", "Path Traversed", "isEnd of Final Node", "Output"],
      rows: [
        ["insert", "app", "root -> 'a' -> 'p' -> 'p'", "Set true on second 'p'", "void"],
        ["insert", "apple", "'p' -> 'l' -> 'e'", "Set true on 'e'", "void"],
        ["search", "app", "root -> 'a' -> 'p' -> 'p'", "True", "true"],
        ["startsWith", "appl", "root -> 'a' -> 'p' -> 'p' -> 'l'", "Node exists", "true"]
      ]
    },
    complexity: {
      best: "O(L) where L is string length",
      average: "O(L)",
      worst: "O(L) independent of total words N",
      auxSpace: "O(Total Characters * Alphabet Size)"
    },
    benchmarkProblems: [
      { title: "Implement Trie (Prefix Tree)", id: "tree_17", diff: "medium" },
      { title: "Word Search II", id: "rec_7", diff: "hard" }
    ],
    pitfalls: [
      "Memory overhead: each TrieNode allocating a 26-pointer array can exhaust heap if dictionary is huge (use HashMap in sparse trees).",
      "Confusing `search` with `startsWith`: returning true in `search` when `isEndOfWord` is false.",
      "Case sensitivity: forgetting whether input contains uppercase or lowercase characters."
    ]
  },
  {
    id: "pattern-20",
    num: "20",
    title: "Bit Manipulation & Bitmasking Pattern",
    videoFeatured: false,
    category: "bitmask",
    difficulty: "Medium",
    frequency: "High (FAANG 85%)",
    tagline: "Use bitwise logic (AND, OR, XOR, shifts) for constant-time O(1) mathematical tricks and compact subsets.",
    mentalModel: "Computers execute bitwise operations in a single CPU clock cycle. Fundamental properties: 1) `x ^ x = 0` and `x ^ 0 = x` (XOR cancels duplicates). 2) `x & (x - 1)` strips the lowest set bit. 3) `1 << k` checks or sets the k-th bit. A 32-bit integer can represent any subset of up to 32 elements without allocating boolean arrays.",
    triggerKeywords: [
      "Single Number (every element appears twice except one)",
      "Power of Two verification",
      "Count number of set bits (Hamming weight)",
      "Subsets using bitmasking",
      "Find two non-repeating elements"
    ],
    variations: [
      {
        name: "XOR Cancellation",
        desc: "XOR of duplicate numbers cancels out to 0: `(a ^ b ^ a) = b`. Solves Single Number in O(1) space."
      },
      {
        name: "Brian Kernighan's Algorithm",
        desc: "`n & (n - 1)` clears the lowest set bit; loops in O(Number of set bits) rather than 32 fixed iterations."
      },
      {
        name: "Bitmask DP",
        desc: "Represent visited cities or assigned tasks as an integer bitmask `mask | (1 << i)`."
      }
    ],
    steps: [
      { title: "Identify Bitwise Identity", desc: "Check if XOR cancellation (`x ^ x = 0`) or bit removal (`x & (x - 1)`) applies." },
      { title: "Single Number via XOR", desc: "Initialize `int xor = 0;` loop and `xor ^= num`. Result is the odd-occurring number." },
      { title: "Power of Two Check", desc: "`n > 0 && (n & (n - 1)) == 0`." },
      { title: "Bitmask Iteration", desc: "For `mask = 0` to `(1 << N) - 1`: inspect bit `(mask & (1 << i)) != 0`." }
    ],
    asciiDiagram: `
Bit Manipulation Identities:
1. XOR Cancellation (Find Single Number):
     [4, 1, 2, 1, 2]
     = 4 ^ (1 ^ 1) ^ (2 ^ 2)
     = 4 ^ 0 ^ 0 = 4!

2. Lowest Set Bit Clearing: n & (n - 1)
     n     = 12 = (1 1 0 0)_2
     n - 1 = 11 = (1 0 1 1)_2
     -------------------------
     n & (n-1)  = (1 0 0 0)_2 = 8  (Lowest 1 bit stripped!)
`,
    templates: {
      java: `public class BitManipulationTemplate {
    // 1. Single Number (Find odd-occurring element)
    public int singleNumber(int[] nums) {
        int xor = 0;
        for (int x : nums) xor ^= x;
        return xor;
    }

    // 2. Power of Two Check in O(1)
    public boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    // 3. Count Set Bits (Brian Kernighan)
    public int countSetBits(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1); // Strips lowest set bit
            count++;
        }
        return count;
    }
}`,
      cpp: `int singleNumber(vector<int>& nums) {
    int xorVal = 0;
    for (int x : nums) xorVal ^= x;
    return xorVal;
}`,
      python: `def single_number(nums: list[int]) -> int:
    xor_val = 0
    for x in nums:
        xor_val ^= x
    return xor_val`,
      javascript: `function singleNumber(nums) {
    let xor = 0;
    for (const x of nums) xor ^= x;
    return xor;
}`
    },
    dryRun: {
      problem: "Count Set Bits on n = 11 (binary 1011)",
      headers: ["Iteration", "Binary n", "n - 1", "n & (n - 1)", "Count"],
      rows: [
        ["1", "1011 (11)", "1010 (10)", "1010 (10)", "1"],
        ["2", "1010 (10)", "1001 (9)", "1000 (8)", "2"],
        ["3", "1000 (8)", "0111 (7)", "0000 (0)", "3 (Finished)"],
        ["Result", "—", "—", "—", "Total Set Bits = 3 in only 3 iterations!"]
      ]
    },
    complexity: {
      best: "O(1)",
      average: "O(1) to O(32)",
      worst: "O(32) clock cycles",
      auxSpace: "O(1) in-place"
    },
    benchmarkProblems: [
      { title: "Find the Missing Number", id: "arr_5", diff: "easy" },
      { title: "Counting Bits", id: "arr_1", diff: "easy" }
    ],
    pitfalls: [
      "Operator Precedence Bug: in Java/C++, `==` has higher precedence than `&`! `if (n & 1 == 0)` evaluates as `n & (1 == 0)`. ALWAYS write `if ((n & 1) == 0)` with parentheses.",
      "Negative number shift: shifting negative signed integers right `>>` performs sign extension; use unsigned `>>>` in Java.",
      "Overflow during `1 << 31` (signed integer overflow; use `1L << k`)."
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PATTERNS_16_TO_20 };
}
