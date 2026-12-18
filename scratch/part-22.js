// ==========================================================================
// DSA Study Guide - Part 22: Decision Trees, 34 Patterns & Master Cheat Sheet
// ==========================================================================

function renderPart22() {
  return `
      <!-- PART 22: DECISION TREES, 34 PATTERNS & MASTER CHEAT SHEET -->
      <section class="dsa-part-section" id="part-22">
        <div class="part-header">
          <h2>
            <span class="part-pill-number">PART 22</span>
            <span>Algorithm Decision Trees, 34 Problem Patterns & Master Cheat Sheet</span>
          </h2>
          <span class="badge badge-success">Strategy & Revision Master</span>
        </div>

        <!-- 1. Decision Trees Section -->
        <div class="topic-module-card">
          <div class="topic-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            1. "How to Choose an Algorithm" Visual Decision Trees
          </div>
          <div class="topic-prose">
            When confronted with an unseen problem in an interview or coding round, follow these deterministic decision trees to immediately identify the optimal approach.
          </div>

          <div class="topic-section-subhead">A. Searching & Optimization Decision Flow</div>
          <div class="ascii-diagram-box">
            <pre class="ascii-art">
Is data sorted OR search space monotonic?
  ├── NO  ──► Need O(1) lookups?
  │             ├── YES ──► Use Hash Table (HashMap / HashSet)
  │             └── NO  ──► Linear Scan O(N) or Sort first O(N log N)
  │
  └── YES ──► Looking for exact target in array?
                ├── YES ──► Classic Binary Search: O(log N)
                │
                └── Looking for Minimized Maximum or Maximized Minimum?
                      └── YES ──► Binary Search on Answer: O(N log(Range))
                                  (e.g., Aggressive Cows, Ship Packages, Koko Bananas)</pre>
          </div>

          <div class="topic-section-subhead">B. Graph & Shortest Path Decision Flow</div>
          <div class="ascii-diagram-box">
            <pre class="ascii-art">
What type of graph problem?
  ├── Connected Components / Island counting? ──► BFS / DFS or DSU (O(V + E))
  ├── Directed dependencies / Course Schedule? ──► Topological Sort (Kahn's In-Degree BFS)
  │
  └── Shortest Path Query:
        ├── Unweighted graph? ──► Standard BFS with Queue: O(V + E)
        ├── Non-negative weights, Single-Source? ──► Dijkstra's with Min-Heap: O(E log V)
        ├── Negative edge weights possible? ──► Bellman-Ford: O(V * E)
        └── All-pairs shortest path (Dense/Small V <= 400)? ──► Floyd-Warshall: O(V^3)</pre>
          </div>

          <div class="topic-section-subhead">C. Optimization & Choice Decision Flow (Greedy vs. DP)</div>
          <div class="ascii-diagram-box">
            <pre class="ascii-art">
Does making the locally best choice guarantee global optimum?
  ├── YES ──► GREEDY ALGORITHM
  │             ├── Intervals / Scheduling ──► Sort by End Time
  │             └── Merging / Costs ──► PriorityQueue / Min-Heap
  │
  └── NO  ──► Do choices have overlapping subproblems and optimal substructure?
                └── YES ──► DYNAMIC PROGRAMMING
                              ├── Subsets / Capacity limit ──► 0/1 Knapsack (Reverse 1D)
                              ├── Multiple reuses of items ──► Unbounded Knapsack (Forward 1D)
                              ├── Two strings comparison ──► 2D Grid DP (LCS, Edit Distance)
                              └── Subsequence ordering ──► LIS (O(N log N) tails binary search)</pre>
          </div>
        </div>

        <!-- 2. The 34 Problem Solving Patterns -->
        <div class="topic-module-card">
          <div class="topic-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            2. The 34 Master Problem-Solving Patterns
          </div>
          <div class="topic-prose">
            Over 95% of all FAANG and top-tier product interview problems map directly into one of these 34 algorithmic patterns. Memorize their signatures and trigger conditions:
          </div>

          <div class="dry-run-table-container">
            <table class="dry-run-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Pattern Name</th>
                  <th>When to Use (Problem Keywords / Triggers)</th>
                  <th>Key Data Structure</th>
                  <th>Benchmark LeetCode</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>Two Pointers (Converging)</td><td>Sorted array, find pair satisfying target, palindrome check</td><td>Left & Right pointers</td><td>LC 167 (2-Sum II), LC 15 (3-Sum)</td></tr>
                <tr><td>2</td><td>Fast & Slow Pointers</td><td>Linked list cycle, middle node, happy number cycle</td><td>ListNode slow, fast</td><td>LC 141 (Cycle), LC 876 (Middle)</td></tr>
                <tr><td>3</td><td>Sliding Window (Fixed)</td><td>Subarray of fixed size K, max sum of K consecutive elements</td><td>Running accumulator</td><td>LC 643 (Max Avg Subarray)</td></tr>
                <tr><td>4</td><td>Sliding Window (Variable)</td><td>Longest/shortest subarray satisfying condition, positive sums</td><td>Two pointers + Map/Set</td><td>LC 3 (Longest Substr), LC 209</td></tr>
                <tr><td>5</td><td>Prefix Sum + HashMap</td><td>Subarray sum equals K (especially with negative numbers)</td><td>Map&lt;Sum, Count/Index&gt;</td><td>LC 560 (Subarray Sum K)</td></tr>
                <tr><td>6</td><td>Monotonic Stack</td><td>Next Greater/Smaller Element, stock span, histogram area</td><td>ArrayDeque&lt;Integer&gt;</td><td>LC 739 (Daily Temp), LC 84</td></tr>
                <tr><td>7</td><td>Monotonic Deque</td><td>Sliding window maximum/minimum of size K</td><td>ArrayDeque with indices</td><td>LC 239 (Sliding Window Max)</td></tr>
                <tr><td>8</td><td>In-Place Linked List Reversal</td><td>Reverse sub-segments of list without creating new nodes</td><td>prev, curr, nextTemp</td><td>LC 206 (Reverse LL), LC 92</td></tr>
                <tr><td>9</td><td>Modified Binary Search</td><td>Rotated sorted array, peak element, find minimum in rotated</td><td>left, right, mid</td><td>LC 33 (Rotated), LC 162 (Peak)</td></tr>
                <tr><td>10</td><td>Binary Search on Answer</td><td>Minimize maximum, maximize minimum, capacity allocation</td><td>low, high, isValid(mid)</td><td>LC 1011 (Ship Packages), LC 875</td></tr>
                <tr><td>11</td><td>Two Heaps (Median Tracking)</td><td>Running median from data stream, dynamic balance tracking</td><td>MaxHeap + MinHeap</td><td>LC 295 (Find Median)</td></tr>
                <tr><td>12</td><td>Top-K Frequent / Elements</td><td>K largest, K most frequent, K closest points</td><td>Min-Heap of size K</td><td>LC 347 (Top K Frequent), LC 215</td></tr>
                <tr><td>13</td><td>K-Way Merge</td><td>Merge K sorted lists or sorted arrays into single stream</td><td>Min-Heap of K heads</td><td>LC 23 (Merge K Sorted Lists)</td></tr>
                <tr><td>14</td><td>Interval Merge & Overlap</td><td>Overlapping meeting times, calendar bookings, insert interval</td><td>Sort by start, prevEnd</td><td>LC 56 (Merge Intervals), LC 435</td></tr>
                <tr><td>15</td><td>Subsets & Permutations</td><td>Generate all combinations, powerset, phone mnemonics</td><td>Recursion + Backtrack</td><td>LC 78 (Subsets), LC 46 (Perms)</td></tr>
                <tr><td>16</td><td>Combinatorial Pruning</td><td>N-Queens, Sudoku, word search on grid</td><td>Backtracking + Visited sets</td><td>LC 51 (N-Queens), LC 37 (Sudoku)</td></tr>
                <tr><td>17</td><td>Breadth-First Search (BFS)</td><td>Shortest path unweighted, level-by-level tree, word ladder</td><td>Queue + Visited Set</td><td>LC 102 (Level Order), LC 127</td></tr>
                <tr><td>18</td><td>Depth-First Search (DFS)</td><td>Connected components, island exploration, path existence</td><td>Recursion / Stack</td><td>LC 200 (Number of Islands)</td></tr>
                <tr><td>19</td><td>Topological Sort (DAG)</td><td>Course schedule, task dependency resolution, compilation order</td><td>In-degree array + Queue</td><td>LC 207 (Course I), LC 210 (II)</td></tr>
                <tr><td>20</td><td>Union-Find / DSU</td><td>Dynamic network connectivity, cycle in undirected graph, MST</td><td>Parent & Rank arrays</td><td>LC 684 (Redundant Connection)</td></tr>
                <tr><td>21</td><td>Dijkstra’s Algorithm</td><td>Shortest path on positive weighted graphs, flight network</td><td>PriorityQueue&lt;int[]&gt;</td><td>LC 743 (Network Delay Time)</td></tr>
                <tr><td>22</td><td>0/1 Knapsack DP</td><td>Select items with capacity limit, subset sum equals target</td><td>1D DP array (Reverse loop)</td><td>LC 416 (Partition Equal Subset)</td></tr>
                <tr><td>23</td><td>Unbounded Knapsack DP</td><td>Coin change, rod cutting (unlimited reuse of items)</td><td>1D DP array (Forward loop)</td><td>LC 322 (Coin Change), LC 518</td></tr>
                <tr><td>24</td><td>2D Grid / String DP</td><td>LCS, edit distance, distinct subsequences, regex match</td><td>int[M+1][N+1] matrix</td><td>LC 1143 (LCS), LC 72 (Edit Dist)</td></tr>
                <tr><td>25</td><td>Longest Increasing Subsequence</td><td>Longest ordered chain, Russian doll envelopes</td><td>tails array + Binary Search</td><td>LC 300 (LIS), LC 354 (Envelopes)</td></tr>
                <tr><td>26</td><td>Interval DP</td><td>Matrix chain multiplication, burst balloons, stone game</td><td>dp[i][j] by length</td><td>LC 312 (Burst Balloons)</td></tr>
                <tr><td>27</td><td>Tree DP</td><td>House robber III, diameter of tree, binary tree max path sum</td><td>Post-order (left, right)</td><td>LC 337 (Robber III), LC 124</td></tr>
                <tr><td>28</td><td>Bitmask DP</td><td>Travelling Salesperson, optimal matching for small N &lt;= 18</td><td>dp[mask][lastNode]</td><td>LC 847 (Shortest Path All Nodes)</td></tr>
                <tr><td>29</td><td>Bitwise Math & Hacks</td><td>Power of 2, single number, missing number, bit count</td><td>&, |, ^, ~, &lt;&lt;, &gt;&gt;</td><td>LC 136 (Single Num), LC 191</td></tr>
                <tr><td>30</td><td>Trie Prefix Tree</td><td>Autocomplete, dictionary lookup, Maximum XOR of two numbers</td><td>TrieNode with children</td><td>LC 208 (Trie), LC 421 (Max XOR)</td></tr>
                <tr><td>31</td><td>Segment Tree / Fenwick</td><td>Dynamic range sum/min queries with frequent point/range updates</td><td>4*N array / BIT tree</td><td>LC 307 (Range Sum Mutable)</td></tr>
                <tr><td>32</td><td>Kadane’s Algorithm</td><td>Maximum sum contiguous subarray</td><td>currSum, maxSum</td><td>LC 53 (Maximum Subarray)</td></tr>
                <tr><td>33</td><td>Difference Array</td><td>Range update queries [L, R] += val on array in O(1)</td><td>diff[L]+=v, diff[R+1]-=v</td><td>LC 1109 (Corporate Bookings)</td></tr>
                <tr><td>34</td><td>Meet in the Middle</td><td>Subset sum where N = 40 (2^40 too big, 2^20 tractable)</td><td>Split N into 20 + 20</td><td>LC 1755 (Closest Subsequence)</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 3. Final Master DSA Cheat Sheet Table -->
        <div class="topic-module-card">
          <div class="topic-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            3. Final Master DSA Complexity & Invariant Cheat Sheet
          </div>
          <div class="topic-prose">
            Complete high-density reference summarizing Big-O bounds, space requirements, and ideal operational sweet-spots across all core structures:
          </div>

          <div class="dry-run-table-container">
            <table class="dry-run-table">
              <thead>
                <tr>
                  <th>Data Structure / Algorithm</th>
                  <th>Access / Read</th>
                  <th>Search</th>
                  <th>Insert</th>
                  <th>Delete</th>
                  <th>Aux Space</th>
                  <th>Optimal Use Case</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Array / ArrayList</td><td>O(1)</td><td>O(N)</td><td>O(N) (Amortized O(1) end)</td><td>O(N)</td><td>O(1)</td><td>Fast index-based random access & cache locality</td></tr>
                <tr><td>Singly Linked List</td><td>O(N)</td><td>O(N)</td><td>O(1) at head</td><td>O(1) at head</td><td>O(1)</td><td>Dynamic node chaining without resizing</td></tr>
                <tr><td>Doubly Linked List</td><td>O(N)</td><td>O(N)</td><td>O(1) both ends</td><td>O(1) given node</td><td>O(1)</td><td>LRU Caches & Deques</td></tr>
                <tr><td>Stack (ArrayDeque)</td><td>O(1) top</td><td>O(N)</td><td>O(1) push</td><td>O(1) pop</td><td>O(N)</td><td>LIFO syntax parsing & monotonic spans</td></tr>
                <tr><td>Queue (Circular)</td><td>O(1) front</td><td>O(N)</td><td>O(1) offer</td><td>O(1) poll</td><td>O(N)</td><td>FIFO buffering & BFS graph traversal</td></tr>
                <tr><td>Hash Table (HashMap)</td><td>N/A</td><td>O(1) avg</td><td>O(1) avg</td><td>O(1) avg</td><td>O(N)</td><td>Instant key-value mapping & deduplication</td></tr>
                <tr><td>Binary Search Tree (BST)</td><td>O(log N)</td><td>O(log N)</td><td>O(log N)</td><td>O(log N)</td><td>O(H)</td><td>Dynamic sorted data (Degenerates to O(N) if skewed)</td></tr>
                <tr><td>AVL Tree</td><td>O(log N)</td><td>O(log N)</td><td>O(log N)</td><td>O(log N)</td><td>O(log N)</td><td>Strictly balanced O(log N) lookups & databases</td></tr>
                <tr><td>Binary Heap (PriorityQueue)</td><td>O(1) min/max</td><td>O(N)</td><td>O(log N)</td><td>O(log N)</td><td>O(N)</td><td>Streaming top elements, Dijkstra, Heapsort</td></tr>
                <tr><td>Trie (Prefix Tree)</td><td>N/A</td><td>O(L)</td><td>O(L)</td><td>O(L)</td><td>O(N * Σ)</td><td>Autocomplete, dictionary, prefix retrieval</td></tr>
                <tr><td>Disjoint Set Union (DSU)</td><td>N/A</td><td>O(α(N))</td><td>O(α(N))</td><td>N/A</td><td>O(N)</td><td>Near-instant component union & cycle check</td></tr>
                <tr><td>Segment Tree</td><td>N/A</td><td>O(log N) range</td><td>O(log N) update</td><td>N/A</td><td>O(4N)</td><td>Dynamic range queries (sum, min, max) + updates</td></tr>
                <tr><td>Fenwick Tree (BIT)</td><td>N/A</td><td>O(log N) sum</td><td>O(log N) update</td><td>N/A</td><td>O(N)</td><td>Lightweight prefix sums & frequent updates</td></tr>
                <tr><td>Binary Search</td><td>N/A</td><td>O(log N)</td><td>N/A</td><td>N/A</td><td>O(1)</td><td>Searching monotonic domains / sorted arrays</td></tr>
                <tr><td>Merge Sort</td><td>N/A</td><td>N/A</td><td>O(N log N)</td><td>N/A</td><td>O(N)</td><td>Guaranteed stable sorting on objects & lists</td></tr>
                <tr><td>QuickSort</td><td>N/A</td><td>N/A</td><td>O(N log N) avg</td><td>N/A</td><td>O(log N)</td><td>In-place high-performance primitive sorting</td></tr>
                <tr><td>Dijkstra's Algorithm</td><td>N/A</td><td>N/A</td><td>O(E log V)</td><td>N/A</td><td>O(V)</td><td>Shortest path with non-negative weights</td></tr>
                <tr><td>Bellman-Ford Algorithm</td><td>N/A</td><td>N/A</td><td>O(V * E)</td><td>N/A</td><td>O(V)</td><td>Shortest path with negative edges / cycle detection</td></tr>
                <tr><td>Floyd-Warshall</td><td>N/A</td><td>N/A</td><td>O(V^3)</td><td>N/A</td><td>O(V^2)</td><td>All-pairs shortest paths on small/dense graphs</td></tr>
                <tr><td>Kruskal's Algorithm</td><td>N/A</td><td>N/A</td><td>O(E log E)</td><td>N/A</td><td>O(V)</td><td>Minimum Spanning Tree on sparse graphs</td></tr>
              </tbody>
            </table>
          </div>

          <div class="revision-card" style="margin-top: 2rem;">
            <div class="revision-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Final Placement & Exam Golden Rules
            </div>
            <ul class="revision-list">
              <li><strong>Check Constraints First:</strong> If N <= 10^5, solution MUST be O(N) or O(N log N). If N <= 1000, O(N^2) is acceptable. If N <= 20, exponential O(2^N) backtracking works.</li>
              <li><strong>Integer Safety:</strong> Compute binary search mid as <code>mid = left + (right - left) / 2</code> to prevent 32-bit overflow.</li>
              <li><strong>String Efficiency:</strong> Always use <code>StringBuilder</code> inside loops; repeated <code>+</code> on String creates temporary objects in O(N^2) time.</li>
              <li><strong>Graph Space Caution:</strong> Avoid <code>int[100000][100000]</code> adjacency matrices; use <code>List&lt;List&lt;Integer&gt;&gt;</code> for sparse graphs.</li>
              <li><strong>Map Equality:</strong> In Java, always override both <code>equals()</code> and <code>hashCode()</code> when using custom classes as HashMap keys.</li>
            </ul>
          </div>

        </div>
      </section>
  `;
}

module.exports = { renderPart22 };
