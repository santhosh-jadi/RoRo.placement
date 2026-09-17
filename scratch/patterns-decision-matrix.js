// Master Pattern Decision Tree and Comparison Matrix

const PATTERNS_DECISION_MATRIX = {
  title: "How to Choose a Pattern in Technical Interviews",
  flowchartAscii: `
                                  [ INTERVIEW PROBLEM PROMPT ]
                                                |
                 +------------------------------+------------------------------+
                 |                                                             |
         Linear / Array / String                                       Graph / Tree / Matrix
                 |                                                             |
        Is array sorted?                                             Is it unweighted shortest path?
       /                \\                                           /                              \\
     YES                NO                                         YES                              NO
      |                  |                                          |                                |
  Find pair or range?   Contiguous Subarray?                       BFS                          Is it a DAG?
   /         \\             /           \\                     (Level-order)                     /          \\
 YES         NO          Fixed size?   Target Sum?                                           YES          NO
  |           |            |               |                                                  |            |
Two       Binary        Sliding         Prefix Sum                                       Topological   Components/Cycle?
Pointers  Search        Window          + HashMap                                           Sort       /              \\
                                                                                                     DSU             DFS
                                                                                                  (Undirected)   (Exhaustive)

                 +-------------------------------------------------------------+
                 |                                                             |
       Optimization / Counting                                        Combinations / Streams
                 |                                                             |
        Does Greedy Choice hold?                                      Top K or Streaming Median?
       /                      \\                                       /                        \\
     YES                       NO                                   Top K                   Running Median
      |                         |                                     |                           |
    Greedy                   Dynamic                              Min-Heap /                 Two Heaps
  Algorithms               Programming                            Max-Heap                  (Max + Min)
 (Finish Earliest)      (Memoize / Tabulate)
`,
  summaryTable: [
    { num: "01", name: "Two Pointers", video: true, bestFor: "Sorted pairs, reverse in-place, partitioning", time: "O(N)", space: "O(1)" },
    { num: "02", name: "Sliding Window", video: true, bestFor: "Contiguous subarrays/substrings satisfying condition", time: "O(N)", space: "O(1) - O(K)" },
    { num: "03", name: "Fast & Slow Pointers", video: true, bestFor: "Cycle detection, linked list middle, loop start", time: "O(N)", space: "O(1)" },
    { num: "04", name: "Merge Intervals", video: true, bestFor: "Overlapping intervals, meeting rooms, scheduling", time: "O(N log N)", space: "O(N)" },
    { num: "05", name: "Modified Binary Search", video: true, bestFor: "Monotonic search space, rotated arrays, answer bounds", time: "O(log N)", space: "O(1)" },
    { num: "06", name: "Depth-First Search (DFS)", video: true, bestFor: "Exhaustive exploration, pathfinding, connected islands", time: "O(V + E)", space: "O(Height)" },
    { num: "07", name: "Breadth-First Search (BFS)", video: true, bestFor: "Shortest path in unweighted graphs, multi-source waves", time: "O(V + E)", space: "O(Width)" },
    { num: "08", name: "Topological Sort", video: true, bestFor: "Course schedule, DAG build dependencies, DAG cycle detection", time: "O(V + E)", space: "O(V + E)" },
    { num: "09", name: "Dynamic Programming", video: true, bestFor: "Overlapping subproblems, 0/1 Knapsack, LCS, LIS, counting ways", time: "O(N * W)", space: "O(W)" },
    { num: "10", name: "Greedy Algorithms", video: true, bestFor: "Activity selection, Jump game, local optimal choices", time: "O(N log N)", space: "O(1)" },
    { num: "11", name: "Backtracking", video: true, bestFor: "Subsets, Permutations, Combinations, N-Queens, Sudoku", time: "O(2^N) - O(N!)", space: "O(N)" },
    { num: "12", name: "Disjoint Set Union (DSU)", video: true, bestFor: "Dynamic connectivity, Kruskal's MST, undirected cycles", time: "O(α(N)) ≈ O(1)", space: "O(N)" },
    { num: "13", name: "Monotonic Stack / Queue", video: false, bestFor: "Next Greater Element, Histogram, Sliding Window Maximum", time: "O(N)", space: "O(N)" },
    { num: "14", name: "Top 'K' Elements (Heap)", video: false, bestFor: "K largest/smallest, Top K frequent elements", time: "O(N log K)", space: "O(K)" },
    { num: "15", name: "Two Heaps Pattern", video: false, bestFor: "Continuous running median in data streams", time: "O(log N) add, O(1) query", space: "O(N)" },
    { num: "16", name: "Prefix Sum & Hash Map", video: false, bestFor: "Subarray sum equals K, longest 0-sum subarray", time: "O(N)", space: "O(N)" },
    { num: "17", name: "In-Place Reversal of LL", video: false, bestFor: "Reversing linked lists without allocating memory, K-group", time: "O(N)", space: "O(1)" },
    { num: "18", name: "Cyclic Sort", video: false, bestFor: "Numbers in range 1..N, first missing positive in O(N)/O(1)", time: "O(N)", space: "O(1)" },
    { num: "19", name: "Trie (Prefix Tree)", video: false, bestFor: "Prefix matching, autocomplete, binary max XOR", time: "O(L)", space: "O(Total Chars)" },
    { num: "20", name: "Bit Manipulation", video: false, bestFor: "Single number via XOR, power of 2, set bit counting", time: "O(1)", space: "O(1)" }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PATTERNS_DECISION_MATRIX };
}
