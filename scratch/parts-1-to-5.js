// ==========================================================================
// DSA Study Guide - Parts 1 to 5
// ==========================================================================

const parts1to5 = [
  {
    partNumber: '1',
    id: 'part-1',
    title: 'Programming Fundamentals for DSA',
    badgeClass: 'badge-purple',
    badgeText: 'Foundational Core',
    definition: 'DSA programming fundamentals encompass memory allocation (Stack vs. Heap), object reference mechanics in Java, recursion stack frames, and parameter passing paradigms that dictate how data is stored, addressed, and mutated during execution.',
    whyNeeded: 'Without a crystalline understanding of runtime memory, developers inadvertently cause OutOfMemoryErrors, StackOverflowErrors, unintended object mutations (aliasing bugs), or write suboptimal algorithms with excessive object instantiation.',
    terminology: 'Stack Memory (fast, LIFO call frame allocation for primitive locals & references), Heap Memory (dynamic object storage managed by JVM Garbage Collector), Pass-by-Value (Java strictly evaluates and copies bits of variables; primitive values or object reference addresses are copied), Call Stack Frame (activation record pushed upon method invocation).',
    asciiTitle: 'JVM RUNTIME MEMORY ARCHITECTURE & CALL STACK FRAME',
    asciiArt: `
  STACK MEMORY (LIFO execution frames)             HEAP MEMORY (Garbage Collected)
┌──────────────────────────────────────────────┐  ┌─────────────────────────────────┐
│ Frame: main(String[] args)                   │  │                                 │
│   int a = 10;                                │  │  Object: Node@0x7FFE            │
│   Node head ─────────────────────────────────┼─>│  ┌──────────────┬─────────────┐ │
├──────────────────────────────────────────────┤  │  │ val: 42      │ next: null  │ │
│ Frame: solve(Node curr)                      │  │  └──────────────┴─────────────┘ │
│   Node curr = 0x7FFE (Reference copy)        │  │                                 │
│   int temp = 99;                             │  │  Array: int[4] @0x8F00          │
└──────────────────────────────────────────────┘  │  [ 10 | 20 | 30 | 40 ]          │
                                                  └─────────────────────────────────┘
* Java passes copies of reference addresses; mutating object fields affects heap,
  reassigning curr = new Node() does NOT alter original caller pointer!`,
    operations: {
      before: `
Method Call: modify(Node n)
Caller Frame:
  Node original = @0x123
Callee Frame:
  Node n = @0x123  // shallow reference copy
Heap:
  @0x123 -> { val: 5, next: null }`,
      beforeDesc: 'Before method execution: Both caller and callee point to the exact same heap memory address.',
      after: `
Action 1: n.val = 99;       // Mutates shared heap!
Action 2: n = new Node(0);  // Reassigns local pointer ONLY!
Result:
  caller.original.val == 99 (mutated)
  caller.original still points to @0x123`,
      afterDesc: 'After: Heap field mutation persists, but reassigning the parameter reference variable is discarded on stack frame pop.'
    },
    pseudocode: `// Swap by Reference Fallacy & Safe Deep Copy
function swap(Node a, Node b):
    tempVal = a.val
    a.val = b.val   // mutates heap fields directly
    b.val = tempVal`,
    javaCode: `public class Solution {
    // Demonstrating Reference Semantics & Recursion Stack Frame
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    public static void mutateNode(ListNode node) {
        if (node == null) return;
        node.val = 999; // Alters shared object on Heap
    }

    public static void reassignReference(ListNode node) {
        node = new ListNode(500); // Only alters local callee stack variable!
    }

    public static void main(String[] args) {
        ListNode head = new ListNode(10);
        mutateNode(head);
        System.out.println("After mutate: " + head.val); // Prints 999

        reassignReference(head);
        System.out.println("After reassign: " + head.val); // Still prints 999 (NOT 500)
    }
}`,
    dryRun: {
      headers: ['Step', 'Stack Frame Active', 'Variable State', 'Heap State', 'Console Output'],
      rows: [
        ['1', 'main()', 'head = @0x100', '@0x100 { val: 10 }', 'None'],
        ['2', 'mutateNode(@0x100)', 'node = @0x100', '@0x100 { val: 999 }', 'None'],
        ['3', 'main()', 'head = @0x100', '@0x100 { val: 999 }', '"After mutate: 999"'],
        ['4', 'reassign(@0x100)', 'node = @0x200 (new)', '@0x200 { val: 500 }', 'Stack popped, @0x200 orphaned'],
        ['5', 'main()', 'head = @0x100', '@0x100 { val: 999 }', '"After reassign: 999"']
      ]
    },
    complexities: {
      best: 'O(1)',
      avg: 'O(1)',
      worst: 'O(N)',
      space: 'O(1) Aux (O(N) Call Stack)'
    },
    pitfalls: [
      'Java is strictly Pass-by-Value: Swapping primitive integers via a helper function swap(int a, int b) has NO effect in the caller.',
      'Integer overflow: When computing array index midpoints, always write mid = left + (right - left) / 2 instead of (left + right) / 2.',
      'Recursion without strict base cases triggers java.lang.StackOverflowError when call stack exceeds default ~1MB frame limit.'
    ],
    exam: {
      twoMark: {
        q: 'Differentiate between Stack and Heap memory allocation in Java.',
        a: 'Stack memory stores method call execution frames, local primitive variables, and references to heap objects with LIFO order and automatic deallocation. Heap memory holds all instantiated objects and arrays, accessible globally, dynamically managed by JVM Garbage Collection.'
      },
      fiveMark: {
        q: 'Explain with diagrammatic memory trace why Java is strictly Pass-by-Value.',
        a: 'When an argument is passed to a method in Java, the bit value inside the variable is copied into the method\'s parameter stack slot. For primitives, the raw numeric value is copied. For objects, the reference address (pointer) is copied. Hence, changing parameter object fields affects the shared heap object, but reassigning the parameter variable itself re-points only the local copy, leaving caller\'s pointer unchanged.'
      },
      tenMark: {
        q: 'Analyze recursion call stack mechanics. Trace factorial(4) and derive recurrence T(n) = T(n-1) + O(1) using the recursion tree method.',
        a: 'Each recursive call pushes an activation record onto the JVM thread call stack storing return program counter, parameter n, and local evaluation. For factorial(4): pushes frames for n=4 -> n=3 -> n=2 -> n=1. Base case n=1 triggers unspooling: returns 1, then 2*1=2, then 3*2=6, finally 4*6=24. Recurrence: T(n) = T(n-1) + c = T(n-2) + 2c = ... = T(1) + (n-1)c = O(n) Time. Stack depth is n, requiring O(n) Auxiliary Space.'
      },
    },
    interview: {
      q1: 'Can you implement a generic swap function in Java that swaps two Integer wrapper objects?',
      a1: 'No, direct variable swapping cannot be done via simple parameter passing because Java copies references and Integer is immutable (final value field). To swap, one must use an array container int[] arr or modify private value fields via reflection (heavily discouraged).'
    ,
      q2: 'What is the maximum recursion depth in standard JVM before StackOverflowError occurs?',
      a2: 'Typically between 7,000 and 10,000 frames with standard 1MB stack (-Xss1m). For deep DFS or recursions on trees/graphs with N up to 10^5, iterative simulation using an explicit java.util.ArrayDeque on the Heap is mandatory.'
    },
    revision: [
      'Stack = LIFO primitive & reference variables; Heap = dynamic objects & arrays.',
      'Java has NO pointers syntax but ALL object variables are reference addresses.',
      'Always guard recursion with terminating base conditions to prevent StackOverflowError.',
      'Safe mid calculation: mid = low + (high - low) / 2 to avoid integer 32-bit signed overflow.'
    ]
  },
  {
    partNumber: '2',
    id: 'part-2',
    title: 'Complexity Analysis: Big-O, Omega, Theta & Master Theorem',
    badgeClass: 'badge-info',
    badgeText: 'Mathematical Core',
    definition: 'Asymptotic notation formalizes algorithm scalability by describing execution time and memory growth as input size n approaches infinity, abstracting away machine architecture, compiler optimizations, and hardware clock cycles.',
    whyNeeded: 'Enables engineers to predict whether an algorithm can process real-time production workloads (e.g., n = 10^7 queries per second) within the CPU 1-second operational budget (~10^8 operations in CP/interviews).',
    terminology: 'Big-O (O): Asymptotic upper bound (worst-case ceiling). Big-Omega (Ω): Asymptotic lower bound (best-case floor). Big-Theta (Θ): Asymptotically tight bound (both upper and lower). Amortized Analysis: Average cost per operation over a long sequence (e.g., ArrayList resize).',
    asciiTitle: 'ASYMPTOTIC GROWTH RATE COMPARISON HIERARCHY',
    asciiArt: `
  Operations
      ▲
      │                                                O(N!)  [Travelling Salesperson]
      │                                            O(2^N)     [Recursive Subsets]
      │                                        O(N^2)         [Bubble/Insertion Sort]
      │                                   O(N log N)          [Merge/Quick/Heap Sort]
      │                              O(N)                     [Linear Scan]
      │                         O(log N)                      [Binary Search]
      │                    O(1)                               [Hash Table Lookup]
      └───────────────────────────────────────────────────────────► Input Size (N)

  Rule of Thumb for 1-Second Execution Limit (~10^8 Operations):
    • N <= 10-12   : O(N!) or O(N^2 * 2^N)
    • N <= 20-25   : O(2^N)
    • N <= 500-1000: O(N^2)
    • N <= 10^5    : O(N log N)
    • N <= 10^7    : O(N)
    • N <= 10^18   : O(log N) or O(1)`,
    operations: {
      before: `
Recurrence Relation for Divide & Conquer:
  T(N) = a * T(N/b) + f(N)
Parameters:
  a = number of subproblems (a >= 1)
  b = factor by which input is divided (b > 1)
  f(N) = cost of divide and combine steps (O(N^d))`,
      beforeDesc: 'Standard Master Theorem formulation for recursive tree evaluations.',
      after: `
Master Theorem Cases:
  Case 1: d < log_b(a)  ==> T(N) = Θ(N^(log_b a))       [Leaves dominate]
  Case 2: d = log_b(a)  ==> T(N) = Θ(N^d * log N)      [Work balanced per level]
  Case 3: d > log_b(a)  ==> T(N) = Θ(N^d)              [Root dominates]
Example Merge Sort: T(N) = 2*T(N/2) + O(N) -> a=2, b=2, d=1 -> d=log_2(2)=1 -> Θ(N log N)`,
      afterDesc: 'Immediate closed-form complexity derivation without expanding entire recursion trees.'
    },
    pseudocode: `// Master Theorem Evaluation
function masterTheorem(a, b, d):
    criticalValue = log(a) / log(b)
    if d < criticalValue: return "Θ(N^" + criticalValue + ")"
    if d == criticalValue: return "Θ(N^" + d + " * log N)"
    if d > criticalValue: return "Θ(N^" + d + ")"`,
    javaCode: `public class ComplexityShowcase {
    // 1. O(1) Constant Time
    public static int getFirst(int[] arr) {
        return arr != null && arr.length > 0 ? arr[0] : -1;
    }

    // 2. O(log N) Logarithmic Time
    public static int binarySearch(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            else if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    // 3. O(N log N) Linearithmic - Merge Sort Halving + Merging
    // Solves T(n) = 2T(n/2) + O(n)
}`,
    dryRun: {
      headers: ['N (Input)', 'O(1)', 'O(log2 N)', 'O(N)', 'O(N log2 N)', 'O(N^2)', 'O(2^N)'],
      rows: [
        ['16', '1 op', '4 ops', '16 ops', '64 ops', '256 ops', '65,536 ops'],
        ['1,024', '1 op', '10 ops', '1,024 ops', '10,240 ops', '1,048,576 ops', '1.79 x 10^308 ops'],
        ['100,000', '1 op', '17 ops', '10^5 ops', '1.7 x 10^6 ops', '10^10 ops (TLE!)', 'Astronomical']
      ]
    },
    complexities: {
      best: 'O(1)',
      avg: 'O(N log N)',
      worst: 'O(N!)',
      space: 'O(1) Aux to O(N)'
    },
    pitfalls: [
      'Assuming nested loops are always O(N^2): When inner loop variable advances monotonically (Two Pointers / Sliding Window), complexity is O(N) Amortized.',
      'Ignoring String concatenation cost: Doing s += ch inside an N-step loop is O(N^2) in Java because Strings are immutable. Always use StringBuilder for O(N).',
      'Confusing worst-case time with average-case time: QuickSort is O(N log N) average, but O(N^2) worst-case without randomized pivot selection.'
    ],
    exam: {
      twoMark: {
        q: 'Define Big-O and Big-Theta notation formally.',
        a: 'f(n) = O(g(n)) iff there exist positive constants c and n0 such that 0 <= f(n) <= c*g(n) for all n >= n0 (asymptotic upper bound). f(n) = Θ(g(n)) iff there exist positive constants c1, c2, n0 such that c1*g(n) <= f(n) <= c2*g(n) for all n >= n0 (tight bound).'
      },
      fiveMark: {
        q: 'State Master Theorem and solve: T(n) = 4T(n/2) + n^2 and T(n) = 2T(n/2) + n.',
        a: 'Form: T(n) = aT(n/b) + O(n^d). 1) For 4T(n/2) + n^2: a=4, b=2, d=2. log_b(a) = log_2(4) = 2. Since d = log_b(a) = 2 (Case 2), T(n) = Θ(n^2 log n). 2) For 2T(n/2) + n: a=2, b=2, d=1. log_b(a) = log_2(2) = 1. d = log_b(a) = 1 (Case 2), T(n) = Θ(n log n).'
      },
      tenMark: {
        q: 'Explain Amortized Analysis with an aggregate and accounting method example of dynamic array (ArrayList) doubling.',
        a: 'Amortized analysis averages running time per operation over a sequence of n operations, showing expensive operations are infrequent. Consider ArrayList insertion with doubling: insertions at non-power-of-2 capacities cost O(1). When resizing from size 2^k to 2^(k+1), it copies 2^k elements costing O(2^k). Total work for n insertions: sum of regular insertions (n) + sum of resize copies (1 + 2 + 4 + ... + n) <= n + 2n = 3n. Aggregate amortized cost per insertion = 3n / n = O(1). Accounting method: Charge 3 credits per insertion (1 for immediate write, 1 to move itself later, 1 to move an older element), amortized cost = 3 = O(1).'
      }
    },
    interview: {
      q1: 'What is the time complexity of building a heap of N elements using bottom-up Floyd\'s algorithm vs N insertions?',
      a1: 'Bottom-up heap build (heapify) is O(N), not O(N log N). Because most nodes are near the leaves (N/2 leaves have height 0, N/4 nodes height 1, etc.), the Taylor series sum S = sum_{h=0}^{log N} (N / 2^(h+1)) * h converges to <= O(N). Inserting N elements one by one takes O(N log N).'
    ,
      q2: 'If algorithm A has O(N^2) operations and algorithm B has O(1000 * N) operations, which runs faster for N = 100?',
      a2: 'For N = 100, A takes 100^2 = 10,000 operations, while B takes 1000 * 100 = 100,000 operations. Algorithm A is 10x faster despite inferior asymptotic complexity due to large constant factors. Asymptotics only dominate as N approaches infinity.'
    },
    revision: [
      'Big-O = Upper bound; Big-Omega = Lower bound; Big-Theta = Exact tight bound.',
      'CP Rule: ~10^8 operations execute in ~1.0 second on modern judges.',
      'ArrayList append amortized time is O(1) despite occasional O(N) array copy.',
      'Master Theorem: Compare d with log_b(a) to classify leaf vs root vs balanced.'
    ]
  },
  {
    partNumber: '3',
    id: 'part-3',
    title: 'Arrays, Prefix Sums, Two Pointers & Sliding Window',
    badgeClass: 'badge-success',
    badgeText: 'Linear Fundamental',
    definition: 'An array is a contiguous memory allocation storing homogeneous elements accessible in O(1) time via base address + index * element_size offset arithmetic. Advanced array manipulation leverages Two Pointers, Sliding Windows, and Prefix Sum accumulators to convert naive O(N^2) searches into O(N) linear pipelines.',
    whyNeeded: 'Serves as the foundation for modern computing due to hardware cache line spatial locality (CPU L1/L2 caches prefetch adjacent blocks), providing unmatched random access speed compared to pointer-chasing data structures.',
    terminology: 'Cache Locality (hardware cache line prefetching), Two Pointers (converging inward or fast/slow forward tracking), Sliding Window (dynamic subarray boundaries satisfying monotonic constraints), Prefix Sum (cumulative sum array P[i] = P[i-1] + A[i] enabling O(1) range queries).',
    asciiTitle: 'CONTIGUOUS PHYSICAL MEMORY LAYOUT & SLIDING WINDOW',
    asciiArt: `
  Index:        0        1        2        3        4
  Memory:    [0x100]  [0x104]  [0x108]  [0x10C]  [0x110]   (4 bytes per int)
  Value:    ┌────────┬────────┬────────┬────────┬────────┐
            │   2    │   1    │   5    │   1    │   3    │
            └────────┴────────┴────────┴────────┴────────┘
  
  Two Pointers (Inward Converge for 2-Sum Sorted):
    Left ──────► [2]                             [3] ◄────── Right
                 Sum = 2 + 3 = 5 (< Target) -> Left++

  Sliding Window (Subarray Sum <= K):
            [Left ─────── Window ───────► Right]
                 Expand Right -> Sum increases
                 Shrink Left  -> Sum decreases`,
    operations: {
      before: `
Insertion into Array at index 2 (Capacity = 6, Size = 4):
  Index:   0    1    2    3    4    5
  Array: [ 10 | 20 | 40 | 50 | -- | -- ]
                       ▲
                   Target Slot for 30`,
      beforeDesc: 'Before insertion: Elements to the right of insertion index must be shifted rightwards.',
      after: `
After Right Shift & Insert:
  Step 1: Shift arr[3] -> arr[4], arr[2] -> arr[3]
  Step 2: arr[2] = 30
  Index:   0    1    2    3    4    5
  Array: [ 10 | 20 | 30 | 40 | 50 | -- ]
  Complexity: O(N) due to data movement`,
      afterDesc: 'After insertion: Insertion at middle or index 0 costs O(N) shifts; insertion at end is O(1).'
    },
    pseudocode: `// Variable-Size Sliding Window Template: Longest Subarray Sum <= K
function longestSubarray(arr, K):
    left = 0, currentSum = 0, maxLength = 0
    for right = 0 to length - 1:
        currentSum += arr[right]
        while currentSum > K and left <= right:
            currentSum -= arr[left]
            left++
        maxLength = max(maxLength, right - left + 1)
    return maxLength`,
    javaCode: `public class Solution {
    // 1. Two Pointers: 2-Sum in Sorted Array (LeetCode 167)
    public int[] twoSumSorted(int[] numbers, int target) {
        int left = 0, right = numbers.length - 1;
        while (left < right) {
            int sum = numbers[left] + numbers[right];
            if (sum == target) return new int[]{left + 1, right + 1};
            else if (sum < target) left++;
            else right--;
        }
        return new int[]{-1, -1};
    }

    // 2. Variable Sliding Window: Min Size Subarray Sum >= target (LeetCode 209)
    public int minSubArrayLen(int target, int[] nums) {
        int left = 0, sum = 0, minLen = Integer.MAX_VALUE;
        for (int right = 0; right < nums.length; right++) {
            sum += nums[right];
            while (sum >= target) {
                minLen = Math.min(minLen, right - left + 1);
                sum -= nums[left++];
            }
        }
        return minLen == Integer.MAX_VALUE ? 0 : minLen;
    }
}`,
    dryRun: {
      headers: ['Right', 'nums[Right]', 'Running Sum', 'While sum >= 7 (Shrink Left)', 'Current Window', 'MinLen'],
      rows: [
        ['0', '2', '2', 'No (2 < 7)', '[2]', 'INF'],
        ['1', '3', '5', 'No (5 < 7)', '[2, 3]', 'INF'],
        ['2', '1', '6', 'No (6 < 7)', '[2, 3, 1]', 'INF'],
        ['3', '2', '8', 'Yes! 8>=7 -> Len 4. left=1, sum=6', '[3, 1, 2]', '4'],
        ['4', '4', '10', 'Yes! 10>=7 -> Len 4. left=2, sum=7 -> Len 3! left=3, sum=6', '[2, 4]', '3'],
        ['5', '3', '9', 'Yes! 9>=7 -> Len 3. left=4, sum=7 -> Len 2! left=5, sum=3', '[4, 3]', '2 (Final Output)']
      ]
    },
    complexities: {
      best: 'O(1) Access',
      avg: 'O(N) Search/Traverse',
      worst: 'O(N) Insert/Delete',
      space: 'O(1) Aux Space'
    },
    pitfalls: [
      'ArrayIndexOutOfBoundsException: Accessing index >= length or < 0. Always double check loop bounds i < arr.length.',
      'Sliding window with negative numbers: Classic two-pointer sliding window FAILS if numbers can be negative because monotonic sum growth is broken. Use Prefix Sum + HashMap (O(N)) instead.',
      'Two pointers on unsorted data: Inward converging two pointers requires sorted arrays; sorting unsorted input costs O(N log N).'
    ],
    exam: {
      twoMark: {
        q: 'Why does accessing an element in an array take O(1) constant time?',
        a: 'Arrays are stored contiguously in memory. Given base address B, index i, and element byte size S, the physical RAM address is calculated directly via Address = B + i * S in a single arithmetic CPU instruction.'
      },
      fiveMark: {
        q: 'Explain the Prefix Sum technique with formulas and show how range sum queries Q(L, R) are answered in O(1) time.',
        a: 'Given array A of size N, construct prefix array P of size N+1 where P[0] = 0 and P[i] = P[i-1] + A[i-1]. Sum of elements from index L to R (inclusive) is computed as Sum(L, R) = P[R + 1] - P[L]. Precomputation takes O(N) time and O(N) space; subsequent queries execute in O(1) time.'
      },
      tenMark: {
        q: 'Compare Two Pointers vs Sliding Window paradigms. Write an algorithm to find the longest substring without repeating characters and trace it for s = "pwwkew".',
        a: 'Two Pointers converge from opposing ends or move at varying speeds. Sliding Window maintains a contiguous subarray [left, right] where right expands the boundary and left contracts it whenever an invariant is violated. Algorithm uses an int[128] last-seen index array. For "pwwkew": p at 0 -> len 1; w at 1 -> len 2; next w seen at 1 -> jump left = 2, window "w" len 1; k at 3 -> "wk" len 2; e at 4 -> "wke" len 3; w seen at 2 -> jump left = 3, window "kew" len 3. Max length = 3 ("wke"). Time O(N), Space O(1) (fixed 128 characters).'
      }
    },
    interview: {
      q1: 'How do you detect if a problem should be solved via Sliding Window vs Dynamic Programming?',
      a1: 'If the problem asks for contiguous subarrays and the property is monotonic (expanding right only increases the value, shrinking left only decreases it, e.g., positive numbers sum), Sliding Window in O(N) applies. If non-contiguous, or if negative numbers eliminate monotonicity, DP or Prefix Map is needed.'
    ,
      q2: 'What is the Dutch National Flag problem (sort 0s, 1s, 2s) and its 3-pointer invariant?',
      a2: 'Maintains 3 pointers: low (boundary of 0s), mid (current scanning index), high (boundary of 2s). Invariants: [0..low-1] are 0s, [low..mid-1] are 1s, [mid..high] are unknown, [high+1..n-1] are 2s. Achieves 1-pass O(N) time and O(1) space.'
    },
    revision: [
      'Array random access is O(1) via base + i * size address arithmetic.',
      'Prefix Sum enables O(1) static subarray range queries.',
      'Sliding Window amortized time is O(N) because each pointer visits each index at most once.',
      'For negative number subarrays, switch from sliding window to Prefix Sum + HashMap.'
    ]
  },
  {
    partNumber: '4',
    id: 'part-4',
    title: 'Strings, StringBuilder & KMP Pattern Matching',
    badgeClass: 'badge-info',
    badgeText: 'Text & Pattern Processing',
    definition: 'Strings in Java are immutable sequences of UTF-16 code units backed by a byte array with compact encoding. Pattern matching algorithms (KMP, Rabin-Karp) locate substrings within a larger text in linear O(N + M) time by bypassing redundant character comparisons.',
    whyNeeded: 'String immutability protects multi-threading security and enables String Constant Pool caching, but naive string operations trigger catastrophic O(N^2) memory reallocation. KMP prevents backtracking in text scanning.',
    terminology: 'String Constant Pool (heap-interned cache of literal strings), StringBuilder (mutable backing char/byte array with amortized O(1) append), Longest Proper Prefix which is also Suffix (LPS array in KMP), Rolling Hash (polynomial hashing in Rabin-Karp).',
    asciiTitle: 'KMP LPS ARRAY (FAILURE FUNCTION) & STRING CONSTANT POOL',
    asciiArt: `
  HEAP MEMORY:
  ┌──────────────────────────────────────────────────────────────┐
  │ String Pool:  "hello" @0x500  (Shared by s1, s2 literals)    │
  │ Regular Heap: "hello" @0x900  (Created via new String())     │
  └──────────────────────────────────────────────────────────────┘
  s1 == s2 is TRUE (same pool reference); s1 == s3 is FALSE! Always use .equals()!

  KMP LPS ARRAY FOR PATTERN: "A B A B A C"
    Index:    0    1    2    3    4    5
    Pattern:  A    B    A    B    A    C
    LPS:      0    0    1    2    3    0
              ▲         ▲    ▲    ▲
              │         └────┴────┴── "ABA" prefix matches "ABA" suffix (Len 3)
              └── No proper prefix == suffix for "A" or "AB"`,
    operations: {
      before: `
Mismatch in Naive Search vs. KMP:
  Text:    A  B  A  B  A  B  C
  Pattern: A  B  A  B  A  C
                       ▲
                   Mismatch at index 5 ('B' != 'C')
Naive: Backtracks text pointer to index 1! O(N * M)`,
      beforeDesc: 'Before KMP: Naive matching resets text pointer, scanning previously verified characters again.',
      after: `
KMP Mismatch Fallback:
  Text pointer does NOT backtrack! Stays at index 5.
  Pattern pointer jumps to lps[4] = 3.
  Text:    A  B  A [B  A  B] C
  Pattern:       A [B  A  B] A  C
  Resumes comparison directly at pattern index 3! O(N + M)`,
      afterDesc: 'After KMP: LPS array determines longest valid prefix, eliminating text backtracking entirely.'
    },
    pseudocode: `// KMP LPS Array Precomputation
function buildLPS(pattern):
    lps[0] = 0, len = 0, i = 1
    while i < pattern.length:
        if pattern[i] == pattern[len]:
            len++
            lps[i] = len
            i++
        else if len != 0:
            len = lps[len - 1]
        else:
            lps[i] = 0
            i++
    return lps`,
    javaCode: `public class KMPPatternSearch {
    // Computes Longest Prefix Suffix (LPS) Array in O(M)
    public static int[] computeLPS(String pat) {
        int[] lps = new int[pat.length()];
        int len = 0, i = 1;
        while (i < pat.length()) {
            if (pat.charAt(i) == pat.charAt(len)) {
                len++;
                lps[i] = len;
                i++;
            } else {
                if (len != 0) {
                    len = lps[len - 1]; // Fallback without advancing i
                } else {
                    lps[i] = 0;
                    i++;
                }
            }
        }
        return lps;
    }

    // Searches pattern in text in O(N + M)
    public static int search(String text, String pat) {
        int[] lps = computeLPS(pat);
        int i = 0, j = 0;
        while (i < text.length()) {
            if (pat.charAt(j) == text.charAt(i)) {
                i++; j++;
            }
            if (j == pat.length()) {
                return i - j; // Match found at index (i - j)
            } else if (i < text.length() && pat.charAt(j) != text.charAt(i)) {
                if (j != 0) j = lps[j - 1];
                else i++;
            }
        }
        return -1;
    }
}`,
    dryRun: {
      headers: ['Text Char (i)', 'Pat Char (j)', 'Match?', 'Action Taken', 'Next (i, j)'],
      rows: [
        ['T[0]="A"', 'P[0]="A"', 'Yes', 'Advance both', 'i=1, j=1'],
        ['T[1]="B"', 'P[1]="B"', 'Yes', 'Advance both', 'i=2, j=2'],
        ['T[2]="A"', 'P[2]="A"', 'Yes', 'Advance both', 'i=3, j=3'],
        ['T[3]="B"', 'P[3]="B"', 'Yes', 'Advance both', 'i=4, j=4'],
        ['T[4]="A"', 'P[4]="A"', 'Yes', 'Advance both', 'i=5, j=5'],
        ['T[5]="B"', 'P[5]="C"', 'Mismatch', 'j = lps[4] = 3, i unchanged', 'i=5, j=3'],
        ['T[5]="B"', 'P[3]="B"', 'Yes', 'Advance both', 'i=6, j=4']
      ]
    },
    complexities: {
      best: 'O(M) LPS build',
      avg: 'O(N + M) Search',
      worst: 'O(N + M) Search',
      space: 'O(M) for LPS array'
    },
    pitfalls: [
      'Using "==" for String equality: In Java, == checks memory address references, not content. Always use str1.equals(str2).',
      'String concatenation in loops: String res = ""; for(...) res += s.charAt(i); creates N temporary String objects in heap, degrading performance to O(N^2). Use StringBuilder.',
      'Index out of range when checking substrings: Ensure s.substring(start, end) satisfies 0 <= start <= end <= s.length().'
    ],
    exam: {
      twoMark: {
        q: 'Why are String objects immutable in Java?',
        a: 'String immutability ensures security for sensitive parameters (network connections, file paths), allows String Constant Pool caching to conserve heap memory, guarantees thread-safety without synchronization, and enables safe caching of hash codes for HashMap keys.'
      },
      fiveMark: {
        q: 'Differentiate between String, StringBuilder, and StringBuffer in Java.',
        a: 'String is immutable; any modification creates a new heap object. StringBuilder is mutable, non-synchronized, and offers the highest performance for single-threaded string manipulation. StringBuffer is mutable and synchronized, making all methods thread-safe at the cost of execution speed due to lock overhead.'
      },
      tenMark: {
        q: 'Explain the Knuth-Morris-Pratt (KMP) algorithm. Construct the LPS table for pattern "ABABCABAB" and explain how it prevents backtracking.',
        a: 'KMP achieves O(N + M) string search by precomputing the Longest Proper Prefix which is also a Suffix (LPS array). For "ABABCABAB": Index 0 (A)=0; 1 (AB)=0; 2 (ABA)=1; 3 (ABAB)=2; 4 (ABABC)=0; 5 (ABABCA)=1; 6 (ABABCAB)=2; 7 (ABABCABA)=3; 8 (ABABCABAB)=4. When a character mismatch occurs at index j, rather than resetting text index i to the beginning, KMP jumps pattern pointer to lps[j-1]. This leverages knowledge that prefix [0..lps[j-1]-1] already matches the preceding text characters.'
      }
    },
    interview: {
      q1: 'How does Rabin-Karp algorithm search for substrings and what is a spurious hit?',
      a1: 'Rabin-Karp computes a rolling polynomial hash for pattern and text windows of length M. When hash(text_window) == hash(pattern), it confirms via character comparison. A spurious hit occurs when two distinct strings collide to the same hash value modulo Q, requiring a full O(M) string verification.'
    ,
      q2: 'How do you check if two strings are valid anagrams in O(N) time and O(1) space?',
      a2: 'Use a fixed-size frequency array int[26] for lowercase English letters. Iterate through string s and increment freq[s.charAt(i) - \'a\']++; iterate through t and decrement. If all array entries return 0, they are anagrams. Time O(N), Space O(1) (26 integers).'
    },
    revision: [
      'Strings are immutable; use StringBuilder for sequential appends.',
      'Always compare string contents using .equals(), never ==.',
      'KMP precomputes LPS array in O(M) and searches text in O(N) without backtracking.',
      'Anagram detection uses a frequency bucket array of size 26 in O(N) time.'
    ]
  },
  {
    partNumber: '5',
    id: 'part-5',
    title: 'Linked Lists (Singly, Doubly, Circular) & Floyd’s Cycle Detection',
    badgeClass: 'badge-purple',
    badgeText: 'Pointer-Based Linear',
    definition: 'A linked list is a linear collection of data elements called nodes, where each node stores a payload value and a pointer (or reference) to the next node. Doubly linked lists maintain bidirectional pointers (next and prev), while circular linked lists connect tail to head.',
    whyNeeded: 'Overcomes static array resizing limitations by providing O(1) non-contiguous node insertion and deletion without shifting elements, serving as the backbone for Queues, LRU Caches, and adjacency lists.',
    terminology: 'Node (value + reference payload), Head (entry pointer), Tail (terminal node pointing to null or head), Sentinel/Dummy Node (pseudo-head simplifying boundary edge conditions), Floyd\'s Tortoise & Hare (two-pointer cycle detection).',
    asciiTitle: 'SINGLY & DOUBLY LINKED LIST MEMORY TOPOLOGY',
    asciiArt: `
  Singly Linked List:
  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
  │ val: 10      │ ──> │ val: 20      │ ──> │ val: 30      │ ──> null
  │ next: 0x200  │     │ next: 0x300  │     │ next: null   │
  └──────────────┘     └──────────────┘     └──────────────┘
      @0x100               @0x200               @0x300

  Doubly Linked List (Bidirectional):
            ┌──────────────┐            ┌──────────────┐
  null <─── │ prev: null   │ ◄───────── │ prev: 0x100  │
            │ val: 10      │            │ val: 20      │
            │ next: 0x200  │ ─────────► │ next: null   │ ───> null
            └──────────────┘            └──────────────┘

  Floyd's Cycle Finding (Tortoise & Hare):
  [1] ───> [2] ───> [3] ───> [4]
                     ▲        │     Fast pointer moves 2 steps, Slow moves 1 step.
                     │        ▼     Fast enters cycle and inevitably laps Slow!
                    [6] ◄─── [5]`,
    operations: {
      before: `
Reverse a Singly Linked List:
  prev = null
  curr ──> [1] ──> [2] ──> [3] ──> null`,
      beforeDesc: 'Before reversal: Each node points forward to its successor.',
      after: `
After In-Place Pointer Redirection:
  null <── [1] <── [2] <── [3] <── curr
                           ▲
                          New Head!
  Loop step: nextTemp = curr.next; curr.next = prev; prev = curr; curr = nextTemp;`,
      afterDesc: 'After reversal: Next references point backwards to predecessors; achieved in O(N) time and O(1) auxiliary space.'
    },
    pseudocode: `// Floyd's Cycle Detection & Start Node Discovery
function detectCycle(head):
    slow = head, fast = head
    while fast != null and fast.next != null:
        slow = slow.next
        fast = fast.next.next
        if slow == fast: // Loop detected!
            entry = head
            while entry != slow:
                entry = entry.next
                slow = slow.next
            return entry // Cycle start node
    return null`,
    javaCode: `public class LinkedListMastery {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    // 1. In-Place Iterative Reversal (LeetCode 206)
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }

    // 2. Floyd's Cycle Detection II: Find Cycle Start (LeetCode 142)
    public ListNode detectCycle(ListNode head) {
        if (head == null || head.next == null) return null;
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                ListNode entry = head;
                while (entry != slow) {
                    entry = entry.next;
                    slow = slow.next;
                }
                return entry; // Cycle origin node
            }
        }
        return null;
    }
}`,
    dryRun: {
      headers: ['Iteration', 'Slow Pointer', 'Fast Pointer', 'Meeting Point', 'Cycle Start Search'],
      rows: [
        ['0 (Init)', 'Node 1', 'Node 1', 'None', '-'],
        ['1', 'Node 2', 'Node 3', 'None', '-'],
        ['2', 'Node 3', 'Node 5', 'None', '-'],
        ['3', 'Node 4', 'Node 3 (Looped)', 'None', '-'],
        ['4', 'Node 5', 'Node 5 (Match!)', 'Met at Node 5', 'entry=Node 1, slow=Node 5'],
        ['5', 'slow -> Node 6', 'entry -> Node 2', 'Not equal', 'Move both 1 step'],
        ['6', 'slow -> Node 3', 'entry -> Node 3', 'Match at Node 3!', 'Cycle starts at Node 3']
      ]
    },
    complexities: {
      best: 'O(1) Insert/Delete at Head',
      avg: 'O(N) Search/Access',
      worst: 'O(N) Search/Traverse',
      space: 'O(1) Aux Space'
    },
    pitfalls: [
      'NullPointerException on fast.next.next: Always verify while (fast != null && fast.next != null) before advancing fast.',
      'Losing list reference on deletion: Deleting a node requires saving curr.next before modifying pointers, otherwise remaining nodes are orphaned and garbage collected.',
      'Infinite loops in circular lists: Traversing circular lists requires loop termination when curr == head.'
    ],
    exam: {
      twoMark: {
        q: 'What is the purpose of a dummy (sentinel) node in linked list operations?',
        a: 'A dummy node precedes the actual head node (e.g., dummy.next = head). It eliminates special-case conditional logic when inserting or deleting the head node, ensuring uniform pointer manipulation.'
      },
      fiveMark: {
        q: 'Write an algorithm to find the middle node of a singly linked list in a single pass.',
        a: 'Use two pointers: slow and fast, both initialized to head. Traverse the list: advance slow by 1 step (slow = slow.next) and fast by 2 steps (fast = fast.next.next). When fast reaches null (even length) or fast.next reaches null (odd length), slow will be pointing directly at the middle node. Runs in O(N) time and O(1) space.'
      },
      tenMark: {
        q: 'Prove mathematically why Floyd\'s Cycle Detection algorithm finds the exact starting node of a cycle.',
        a: 'Let distance from head to cycle start be L. Let distance from cycle start to meeting point be d. Let cycle length be C. When slow meets fast: Slow travelled L + d; Fast travelled L + d + k*C (k full laps). Since Fast speed = 2 * Slow speed: 2*(L + d) = L + d + k*C ==> L + d = k*C ==> L = k*C - d = (k - 1)*C + (C - d). Notice that (C - d) is the remaining distance from the meeting point back to the cycle start! Therefore, if one pointer starts at head (distance L) and another starts at meeting point (distance C - d) moving at the same 1x speed, they will meet precisely at the cycle start after traversing L steps.'
      }
    },
    interview: {
      q1: 'How do you merge two sorted linked lists in-place in O(N + M) time and O(1) extra space?',
      a1: 'Initialize a dummy node and a tail pointer. Compare head1.val and head2.val; splice the smaller node into tail.next and advance that list. Continue until one list is exhausted, then attach the non-null remainder to tail.next. Return dummy.next.'
    ,
      q2: 'How does an LRU (Least Recently Used) cache achieve O(1) get and put operations using Linked Lists?',
      a2: 'It couples a HashMap<Integer, Node> with a Doubly Linked List. The HashMap provides O(1) key-to-node lookups. The Doubly Linked List allows O(1) node removal from any position and O(1) re-insertion at the head (Most Recently Used). When capacity is exceeded, the node at the tail (LRU) is removed in O(1).'
    },
    revision: [
      'Linked lists grant O(1) insertion/deletion at known nodes, but O(N) random access.',
      'In-place list reversal requires 3 pointers: prev, curr, nextTemp.',
      'Floyd\'s algorithm: Fast moves 2x, Slow moves 1x. Cycle start discovered when head meets slow.',
      'Use dummy nodes to avoid edge-case checks when modifying head.'
    ]
  }
];

module.exports = { parts1to5 };
