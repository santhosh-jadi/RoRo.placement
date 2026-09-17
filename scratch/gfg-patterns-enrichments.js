// ==========================================================================
// GFG Content Dictionary for All 20 DSA Patterns
// Analogies, 3-Question Recognition Checklists, Must-Do Problem Sets,
// and Interviewer Follow-up Variations
// ==========================================================================

const GFG_PATTERNS_ENRICHMENTS = {
  'pattern-1': {
    gfgAnalogy: 'Two people walking toward each other from opposite ends of a narrow wooden footbridge to meet at an exact spot. If the person on the left moves forward, the combined distance increases; if the person on the right steps back, the distance changes predictably. Because the bridge is ordered (sorted), each step narrows the search space monotonically without ever needing to retrace footsteps, transforming an O(N²) quadratic double-loop into a crisp, single-pass O(N) linear scan!',
    gfgChecklist: [
      'Is the input array or string sorted (or can it be sorted in O(N log N) without violating problem constraints)?',
      'Are you tasked with finding a pair, triplet, or bounding range satisfying a monotonic sum or metric?',
      'Does moving one pointer inward guarantee that the metric moves strictly in one direction (increasing or decreasing)?'
    ],
    gfgProblems: [
      { title: 'Two Sum II - Input Array is Sorted', diff: 'Medium', companies: ['Amazon', 'Google', 'Microsoft'], trick: 'Pointers at 0 and N-1: if sum < target left++; if sum > target right--; O(N) time, O(1) space.' },
      { title: '3Sum (Unique Triplets Sum to 0)', diff: 'Medium', companies: ['Meta', 'Amazon', 'Microsoft'], trick: 'Sort array; fix first element i; use two pointers on remaining subarray [i+1, N-1]; skip duplicates with while loop.' },
      { title: 'Container With Most Water', diff: 'Medium', companies: ['Google', 'Amazon', 'Apple'], trick: 'Area = (right - left) * min(h[left], h[right]). Always advance the pointer pointing to the shorter wall to seek taller boundaries.' },
      { title: 'Trapping Rain Water', diff: 'Hard', companies: ['Amazon', 'Google', 'Flipkart'], trick: 'Two converging pointers tracking leftMax and rightMax; fill water at the lower boundary side in O(1) space.' }
    ],
    gfgFollowups: [
      'What if the array cannot be sorted or the original indices must be preserved? => Use a Hash Map (Prefix Sum / Complement lookup) in O(N) time and O(N) space.',
      'How to avoid duplicate pairs in 3Sum or 4Sum? => After processing a match, advance pointers with "while (left < right && nums[left] == nums[left+1]) left++;" to bypass identical values.',
      'What if the input is a linked list instead of an array? => Two pointers cannot converge from both ends without random access; use fast & slow pointers or reverse the second half first.'
    ]
  },
  'pattern-2': {
    gfgAnalogy: 'Looking out of a train window while traveling along a scenic coast: Instead of getting off the train and walking back along the tracks to recount the scenery for every station (O(N²)), you look through a sliding rectangular window frame! As the train moves forward, you expand your gaze out the front of the window (right++) to take in new scenery, and you pull the curtains shut at the back of the window (left++) when the scene exceeds your attention limit. Every landmark is viewed at most twice, yielding guaranteed O(N) linear time!',
    gfgChecklist: [
      'Does the problem ask for a contiguous subarray or substring (e.g. longest, shortest, or target count)?',
      'Does adding an element to the window or removing an element from the window monotonically affect the validity condition?',
      'Can you maintain the window state (sum, character frequency map) in O(1) amortized time per pointer move?'
    ],
    gfgProblems: [
      { title: 'Longest Substring Without Repeating Characters', diff: 'Medium', companies: ['Amazon', 'Google', 'Microsoft'], trick: 'Maintain window with HashMap<Character, Integer> of last seen index; jump left = max(left, map.get(c) + 1).' },
      { title: 'Minimum Window Substring', diff: 'Hard', companies: ['Meta', 'Google', 'Amazon'], trick: 'Expand right until all target characters matched (have == need); shrink left while valid to record minimal window.' },
      { title: 'Fruit Into Baskets (Max Subarray with 2 Types)', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Sliding window with frequency map; shrink left whenever map.size() > 2; max window length is the answer.' },
      { title: 'Max Consecutive Ones III (Flip at most K 0s)', diff: 'Medium', companies: ['Meta', 'Amazon'], trick: 'Maintain count of zeros inside window [left, right]; if zeroCount > k, increment left and decrement zeroCount if nums[left]==0.' }
    ],
    gfgFollowups: [
      'What if the array contains negative numbers and asks for Subarray Sum = K? => Sliding window fails because adding an element no longer monotonically increases sum! Switch to Prefix Sum + HashMap.',
      'Can the window have a fixed size K? => Yes (Fixed Sliding Window): initialize sum for first K elements, then slide window by adding arr[i] and subtracting arr[i - k] in O(1).',
      'How to optimize character frequency lookups? => If the character set is ASCII or lowercase English, replace HashMap with int[128] or int[26] array for zero-overhead cache performance.'
    ]
  },
  'pattern-3': {
    gfgAnalogy: 'The Tortoise and the Hare on a circular running track: The hare runs at 2 meters per second, while the tortoise runs at 1 meter per second. If the track is a straight open road, the hare runs away forever and never meets the tortoise again. But if the track has a circular loop, the fast hare will inevitably lap the slow tortoise from behind and they will collide at the exact same point! This proves a cycle exists using zero extra memory (O(1) auxiliary space)!',
    gfgChecklist: [
      'Is the problem asking to detect a cycle, loop, or repeating sequence in a Linked List or finite state machine?',
      'Do you need to find the middle element of a linked list in a single pass without knowing its length upfront?',
      'Are you forbidden from using auxiliary memory (such as a HashSet) to remember visited nodes?'
    ],
    gfgProblems: [
      { title: 'Linked List Cycle Detection', diff: 'Easy', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Initialize slow = head, fast = head. While fast != null && fast.next != null: slow = slow.next; fast = fast.next.next; if slow == fast return true.' },
      { title: 'Find the Duplicate Number (Floyd\'s Cycle on Array)', diff: 'Medium', companies: ['Google', 'Amazon', 'Microsoft'], trick: 'Treat array values as next pointers (nums[i] -> next index). Cycle detection finds entry point of cycle in O(N) time and O(1) space!' },
      { title: 'Middle of the Linked List', diff: 'Easy', companies: ['Amazon', 'Apple', 'TCS'], trick: 'When fast reaches the end (fast == null or fast.next == null), slow is exactly at the middle node in a single pass.' },
      { title: 'Happy Number (Cycle in Sum of Squared Digits)', diff: 'Easy', companies: ['Google', 'Uber'], trick: 'Calculate nextNumber = sum of squares of digits. Fast and slow pointers detect if sequence reaches 1 or loops infinitely.' }
    ],
    gfgFollowups: [
      'How to find the length of the loop once detected? => Keep slow fixed at the collision point and advance fast by 1 step until it reaches slow again, counting the number of steps.',
      'How to remove the cycle in a Linked List? => Reset slow = head while fast stays at meeting point; advance both by 1 step until slow.next == fast.next; set fast.next = null to break the cycle.',
      'What if the linked list has an even number of nodes? => If fast.next == null, slow is at the second middle node; adjust fast initialization to fast = head.next if first middle is desired.'
    ]
  },
  'pattern-4': {
    gfgAnalogy: 'A conference room manager scheduling meetings: You write all requested meeting slots on sticky notes and line them up along a wall ordered by their start time. If Meeting B starts at 10:30 AM while Meeting A is still running until 11:00 AM, you don\'t book two separate rooms—you simply stretch Meeting A\'s finish time to cover Meeting B. Sorting by start time turns an impossible $N^2$ overlapping puzzle into a simple single linear scan from 9:00 AM to 5:00 PM!',
    gfgChecklist: [
      'Does the problem involve time intervals, scheduling, coordinate spans [start, end], or reservations?',
      'Does the prompt ask to merge overlapping segments, insert a new time block, or count minimum meeting rooms?',
      'Can you sort intervals by their start timestamp (or end timestamp)?'
    ],
    gfgProblems: [
      { title: 'Merge Intervals', diff: 'Medium', companies: ['Google', 'Meta', 'Amazon', 'Microsoft'], trick: 'Sort by start time. If current.start <= prev.end, merge by updating prev.end = max(prev.end, current.end); else append new interval.' },
      { title: 'Insert Interval', diff: 'Medium', companies: ['Google', 'Meta', 'Amazon'], trick: 'Add all intervals ending before newInterval.start; merge overlapping intervals; add all remaining intervals starting after newInterval.end.' },
      { title: 'Meeting Rooms II (Min Conference Rooms)', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Uber'], trick: 'Sort starts and ends separately (or use Min-Heap of end times). If next start < earliest end, room needed; else reuse room.' },
      { title: 'Non-overlapping Intervals (Min Removals)', diff: 'Medium', companies: ['Amazon', 'Google'], trick: 'Sort by end time (Greedy interval scheduling). Greedily keep intervals ending earliest to leave room for future meetings.' }
    ],
    gfgFollowups: [
      'What if intervals touch at borders (e.g. [1, 4] and [4, 5])? => Clarify if endpoints are inclusive or exclusive: if inclusive, [1, 4] and [4, 5] merge into [1, 5].',
      'What if intervals arrive as an infinite real-time stream? => Use an Interval Tree or Segment Tree to support dynamic insertion and overlap queries in O(log N) per event.',
      'How to count maximum simultaneous overlapping intervals? => Treat interval start as event +1 and interval end as event -1; sort events by timestamp and track running max sum.'
    ]
  },
  'pattern-5': {
    gfgAnalogy: 'Searching for a specific chapter in a classic book that was dropped, snapped at the spine, and taped back together so that chapters 15 through 30 now come first, followed by chapters 1 through 14. If you open the book right in the middle, at least one of the two halves is guaranteed to be completely intact and sorted in proper order! You check if your target chapter number lies inside that intact half. If it does, you search there; if not, you search the other half!',
    gfgChecklist: [
      'Is the array partially sorted, circularly rotated, or monotonic with a single pivot inflection point?',
      'Is the required time complexity strictly O(log N)?',
      'Can you determine with certainty which half (left or right) of the array is monotonically sorted around mid?'
    ],
    gfgProblems: [
      { title: 'Search in Rotated Sorted Array', diff: 'Medium', companies: ['Google', 'Amazon', 'Microsoft'], trick: 'Compare nums[mid] with nums[low]: if nums[low] <= nums[mid], left half is sorted. Check if target lies in sorted half; else search right.' },
      { title: 'Find Minimum in Rotated Sorted Array', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'If nums[mid] > nums[high], minimum lies strictly in the right half (low = mid + 1); else minimum lies at mid or left (high = mid).' },
      { title: 'Search in Rotated Sorted Array II (With Duplicates)', diff: 'Medium', companies: ['Amazon', 'Google'], trick: 'If nums[low] == nums[mid] == nums[high], sorted half is ambiguous! Safely increment low++ and decrement high-- (worst case O(N)).' },
      { title: 'Single Element in a Sorted Array', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Pairs before single element start at even index (i, i+1). If mid is even and nums[mid] == nums[mid+1], single element is to the right.' }
    ],
    gfgFollowups: [
      'How do duplicates degrade binary search? => When nums[low] == nums[mid] == nums[high], binary search degrades from O(log N) to O(N) because you can only prune one element at a time.',
      'Can we binary search on non-array problems? => Yes! "Binary Search on Answer" solves optimization problems (e.g. Koko Eating Bananas, Capacity to Ship Packages) over an integer range [min, max].',
      'Why write mid = low + (high - low) / 2 instead of (low + high) / 2? => Because if low + high exceeds 2,147,483,647 (Integer.MAX_VALUE), it wraps around to a negative number causing ArrayIndexOutOfBoundsException.'
    ]
  },
  'pattern-6': {
    gfgAnalogy: 'Spelunking in an uncharted underground cave network: You enter the main cavern and choose the first dark tunnel. You walk as deep as possible down that single tunnel, turning left at every fork until you hit a solid rock dead end. Only when you cannot go any deeper do you step backward to the previous junction and explore the next passage. In DFS, you commit to diving deep before you ever widen your search!',
    gfgChecklist: [
      'Does the problem require exploring every possible path, counting connected components, or checking reachable states?',
      'Is the data structured as a Tree, 2D Grid, or Graph?',
      'Does the problem involve backtracking or tree traversals (preorder, inorder, postorder)?'
    ],
    gfgProblems: [
      { title: 'Number of Islands', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft'], trick: 'Iterate grid: on seeing \'1\', increment island count and call dfs(r, c) to flood fill all connected \'1\'s to \'0\'s.' },
      { title: 'Clone Graph', diff: 'Medium', companies: ['Meta', 'Google', 'Amazon'], trick: 'Use HashMap<Node, Node> to record visited clones. For each neighbor, recursively clone and attach to clone.neighbors list.' },
      { title: 'Path Sum II (All Root-to-Leaf Paths)', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'Recursive DFS passing current path list and remaining targetSum; add to result when reaching leaf with targetSum == node.val.' },
      { title: 'Detect Cycle in Directed Graph', diff: 'Medium', companies: ['Amazon', 'Samsung', 'Flipkart'], trick: 'DFS with two boolean arrays: visited[] and inStack[] (recursion stack). A back-edge to a node currently in inStack indicates a cycle.' }
    ],
    gfgFollowups: [
      'How to avoid StackOverflowError with very deep graphs (N = 10^5)? => Replace recursive DFS with an explicit iterative Stack<Integer> allocated on the Heap.',
      'How to detect cycle in an undirected graph using DFS? => Pass parent parameter: if neighbor is visited and neighbor != parent, a cycle exists.',
      'What is the space complexity of DFS on a balanced tree vs skewed tree? => O(log N) on balanced tree of height log N; O(N) worst-case on skewed degenerate tree (like a linked list).'
    ]
  },
  'pattern-7': {
    gfgAnalogy: 'A ripple expanding in a calm pond when you drop a pebble: The ripple spreads outward in perfect concentric rings. Ring 1 touches all points at distance 1 simultaneously, Ring 2 touches distance 2, and Ring 3 touches distance 3. Because every level is explored uniformly before moving outward, the very first time BFS reaches a target node, it is GUARANTEED to have found the absolute shortest path in unweighted graphs!',
    gfgChecklist: [
      'Does the problem ask for the SHORTEST path, minimum steps, or fewest transformations in an unweighted graph or grid?',
      'Does the problem require level-by-level processing (e.g. tree level order, boundary view)?',
      'Are there multiple simultaneous starting sources (Multi-source BFS, e.g. rotting oranges)?'
    ],
    gfgProblems: [
      { title: 'Word Ladder (Shortest Mutation Sequence)', diff: 'Hard', companies: ['Amazon', 'Google', 'Meta'], trick: 'BFS with queue of words and level counter. For each word, mutate each of the 26 letters; match in HashSet; return level when target reached.' },
      { title: 'Rotting Oranges (Multi-Source BFS)', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Add all rotten oranges to queue at minute 0. Process level-by-level, rotting 4-directional fresh neighbors; track minutes elapsed.' },
      { title: 'Binary Tree Level Order Traversal', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Meta'], trick: 'Queue BFS: record levelSize = queue.size(); loop levelSize times to dequeue and collect row; enqueue non-null children.' },
      { title: '01 Matrix (Distance to Nearest 0)', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Multi-source BFS starting from all 0s simultaneously! Enqueue all 0-cells with dist 0; relax neighboring 1-cells with dist + 1.' }
    ],
    gfgFollowups: [
      'Why does BFS fail for shortest path if edges have weights? => Because exploring by edge count no longer corresponds to minimal cost! Use Dijkstra\'s algorithm with a Min-Heap instead.',
      'How to optimize memory in bidirectional BFS? => If start and target are known, expand from both ends simultaneously using two HashSets; search spaces meet in the middle in O(B^(D/2)) time!',
      'What is the maximum queue size in BFS on a tree? => Equal to the maximum width of the tree, which can be N/2 nodes at the bottom level of a complete binary tree (O(N) memory).'
    ]
  },
  'pattern-8': {
    gfgAnalogy: 'A college student planning their course registration: You cannot take "Advanced Artificial Intelligence" (Course 401) until you finish "Data Structures" (Course 201), and you cannot take "Data Structures" until you pass "Introduction to Programming" (Course 101). Topological Sort finds a valid linear sequence where every prerequisite course is completed before the advanced course starts! If there is a circular dependency (A requires B, B requires A), graduation is impossible!',
    gfgChecklist: [
      'Does the problem involve dependency ordering, prerequisite task scheduling, or compilation order?',
      'Is the graph a Directed Acyclic Graph (DAG)?',
      'Does the prompt ask whether all tasks can be finished or to return a valid sequence of tasks?'
    ],
    gfgProblems: [
      { title: 'Course Schedule I (Cycle Detection in DAG)', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'Build graph and in-degree array. Push all in-degree 0 nodes to queue (Kahn\'s algorithm). If count of processed nodes == V, true; else false.' },
      { title: 'Course Schedule II (Return Valid Order)', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'Kahn\'s algorithm: dequeue in-degree 0 nodes into result array; decrement neighbors in-degree; return array if length == V else empty.' },
      { title: 'Alien Dictionary', diff: 'Hard', companies: ['Meta', 'Google', 'Amazon'], trick: 'Compare adjacent words to extract character precedence edges (u -> v). Run topological sort to reconstruct foreign alphabet order.' },
      { title: 'Minimum Height Trees', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Trim leaves (nodes with degree 1) layer by layer inward until 1 or 2 centroid root nodes remain.' }
    ],
    gfgFollowups: [
      'Can an undirected graph have a topological sort? => No! Topological sort is strictly defined only for Directed Acyclic Graphs (DAGs) because direction establishes prerequisite order.',
      'How does Kahn\'s algorithm detect a cycle? => If the graph contains a cycle, the nodes in the cycle will never reach in-degree 0 and will never enter the queue, so processedCount < V.',
      'Can a DAG have multiple valid topological sorts? => Yes! Any time the queue contains more than one node with in-degree 0, those nodes can be scheduled in any arbitrary relative order.'
    ]
  },
  'pattern-9': {
    gfgAnalogy: 'Remembering answers instead of recalculating: If someone asks you "What is 5 + 5 + 5?", you calculate 15. If they immediately ask "What is 5 + 5 + 5 + 5?", you don\'t re-add all four 5s from scratch—you simply take your remembered answer 15 and add 5 to get 20! In Dynamic Programming, every subproblem answer is saved in a memoization cache or tabulation table, preventing exponential redundant computations ($O(2^N) \rightarrow O(N)$)!',
    gfgChecklist: [
      'Does the problem have overlapping subproblems and optimal substructure?',
      'Does the problem ask for the maximum, minimum, or total number of ways to achieve an objective?',
      'Does a greedy choice fail because current choices constrain future optimal decisions?'
    ],
    gfgProblems: [
      { title: '0/1 Knapsack Problem', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Flipkart'], trick: 'dp[w] = max(dp[w], val[i] + dp[w - wt[i]]). Iterate capacity w backwards from W down to wt[i] for O(W) auxiliary space.' },
      { title: 'Longest Common Subsequence (LCS)', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'If s1[i-1] == s2[j-1]: dp[i][j] = 1 + dp[i-1][j-1]; else dp[i][j] = max(dp[i-1][j], dp[i][j-1]). Space optimizes to 2 rows.' },
      { title: 'Coin Change (Fewest Coins)', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Unbounded knapsack: dp[amount] = min(dp[amount], 1 + dp[amount - coin]). Initialize dp with amount + 1.' },
      { title: 'Climbing Stairs (Fibonacci DP)', diff: 'Easy', companies: ['Amazon', 'Google', 'Adobe'], trick: 'dp[i] = dp[i-1] + dp[i-2]. Optimize space to O(1) using two variables prev1 and prev2.' }
    ],
    gfgFollowups: [
      'When to prefer Top-Down (Memoization) vs Bottom-Up (Tabulation)? => Top-Down is easier to formulate and only computes visited states; Bottom-Up avoids recursion call stack overhead and enables space optimization.',
      'How to recognize 0/1 Knapsack vs Unbounded Knapsack? => 0/1: each item used at most once (iterate capacity backward); Unbounded: items can be reused infinitely (iterate capacity forward).',
      'How to optimize DP space from O(N²) to O(N)? => If dp[i][j] depends only on row i-1, maintain only two rows (prev and curr), or a single 1D row updated in-place.'
    ]
  },
  'pattern-10': {
    gfgAnalogy: 'A cashier handing you change for 87 rupees using the fewest bills possible: The cashier greedily grabs the largest denomination bill that fits (a 50-rupee note), then the next largest (a 20-rupee note), then 10, then 5, and two 1-rupee coins. At each individual step, you make the locally optimal choice that looks best right now, confident that these choices will naturally add up to the globally optimal total!',
    gfgChecklist: [
      'Can you prove that making the locally best choice at each step never locks you out of the globally optimal solution?',
      'Does the problem involve scheduling by deadlines, minimum fuel stops, or maximizing profit per unit weight?',
      'Does sorting the input upfront reveal a clear, dominant greedy progression?'
    ],
    gfgProblems: [
      { title: 'Jump Game I & II', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Maintain maxReach = max(maxReach, i + nums[i]). For Jump Game II, track current jump boundary and greedily step when boundary reached.' },
      { title: 'Gas Station', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'If totalGas < totalCost, return -1. Track currentSurplus: if it drops below 0, the valid start must be after current index (start = i + 1).' },
      { title: 'Activity Selection / Non-overlapping Intervals', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'Sort by end time ascending. Greedily pick the next activity that starts after the last chosen activity finishes.' },
      { title: 'Task Scheduler (CPU Cooling)', diff: 'Medium', companies: ['Meta', 'Amazon', 'Google'], trick: 'Find max frequency task; calculate idle slots = (maxFreq - 1) * n; fill remaining tasks into idle slots; return max(tasks.length, answer).' }
    ],
    gfgFollowups: [
      'When does Greedy fail where DP is required? => In 0/1 Knapsack! Picking the highest value-to-weight ratio greedily can leave unused capacity that prevents fitting a better combination of items.',
      'Why sort by finish time instead of start time in interval scheduling? => Finishing early leaves the maximum amount of remaining time available for all subsequent tasks to fit.',
      'How to prove a greedy algorithm is correct in an interview? => Use the "Exchange Argument": assume an optimal solution differs from greedy, and show that replacing an optimal choice with the greedy choice never worsens the outcome.'
    ]
  },
  'pattern-11': {
    gfgAnalogy: 'Solving a challenging newspaper Sudoku with a sharp pencil and a soft eraser: You look at an empty cell, pencil in candidate digit \'3\', and proceed to the next cell. Three steps later, you hit an impossible contradiction where no valid digit fits. You do not tear up the newspaper! You simply pick up your eraser, erase digit \'3\' (backtrack), pencil in candidate digit \'4\' instead, and resume your exploration!',
    gfgChecklist: [
      'Does the problem require finding ALL possible combinations, permutations, or valid board configurations?',
      'Are decisions made step-by-step with immediate constraint pruning (isSafe checks)?',
      'Is the search space exponential ($O(2^N)$ or $O(N!)$) requiring systematic trial, state rollback, and pruning?'
    ],
    gfgProblems: [
      { title: 'Permutations of an Array', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Backtracking with boolean used[] array or swap-in-place: swap(nums[i], nums[start]), recurse, then backtrack swap back.' },
      { title: 'Subsets / Combination Sum', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Sort candidates. Choose candidate, subtract from target, recurse; backtrack by popping last element; prune if candidate > target.' },
      { title: 'N-Queens Placement', diff: 'Hard', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Place queens row-by-row; use boolean arrays or bitmasks for cols, main_diag (r-c), anti_diag (r+c) for O(1) safety checks.' },
      { title: 'Word Search in 2D Board', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'DFS: match char at (r, c); mark board[r][c] = \'#\'; recurse 4 directions; backtrack restore original char board[r][c] = char.' }
    ],
    gfgFollowups: [
      'How to handle duplicate numbers in Subsets II or Permutations II? => Sort the array first! Skip duplicates with "if (i > start && nums[i] == nums[i-1]) continue;".',
      'How to prune exponential trees early? => Sort choices so invalid branches fail immediately, or precompute constraint bitmasks to check validity in O(1).',
      'What is the difference between Backtracking and standard Recursion? => Standard recursion solves subproblems independently; Backtracking modifies a shared mutable state, passes it down, and MUST explicitly undo the mutation upon return.'
    ]
  },
  'pattern-12': {
    gfgAnalogy: 'Tracking student friend cliques across campus: On day one, all 500 students stand alone (500 separate sets). Whenever Alice and Bob become friends, their entire friend circles merge under one leader (Union). If a teacher asks, "Are Charlie and Dave in the same social group?", you don\'t check every friendship chain—you simply ask who Charlie\'s leader is and who Dave\'s leader is. If both point to the same group leader, they belong to the same circle (Find in nearly O(1) time)!',
    gfgChecklist: [
      'Does the problem involve dynamic connectivity, merging sets, or checking if two elements share a common group?',
      'Does the problem ask to detect cycles in an undirected graph or construct a Minimum Spanning Tree (Kruskal\'s)?',
      'Are edges or relationships added dynamically over time?'
    ],
    gfgProblems: [
      { title: 'Redundant Connection (Cycle in Undirected Graph)', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'For each edge (u, v): if find(u) == find(v), this edge closes a cycle and is redundant! Else union(u, v).' },
      { title: 'Number of Connected Components', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Initialize components = N. For each valid edge: if union(u, v) succeeds, decrement components--; return components.' },
      { title: 'Graph Valid Tree', diff: 'Medium', companies: ['Google', 'Meta', 'Amazon'], trick: 'A graph of V nodes is a valid tree iff edges == V - 1 and DSU finds ZERO cycles (all nodes connect into 1 single set).' },
      { title: 'Kruskal\'s Minimum Spanning Tree', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'Sort edges by ascending weight. Greedily add edge to MST if find(u) != find(v); skip if in same set to avoid cycles.' }
    ],
    gfgFollowups: [
      'What is Path Compression? => In find(i), assign parent[i] = find(parent[i]). This flattens the tree so all descendants point directly to the root, making future lookups O(1).',
      'What is the time complexity with Path Compression and Union by Rank? => O(α(N)) where α is the Inverse Ackermann function. For all practical values of N up to 10^80, α(N) <= 4, effectively constant O(1)!',
      'Can DSU be used on directed graphs? => Standard DSU only works for undirected connectivity. For directed graphs, cycle detection requires DFS with recursion stack or Kahn\'s topological sort.'
    ]
  },
  'pattern-13': {
    gfgAnalogy: 'Spectators in an auditorium with stepped seating: Imagine people standing in a line. A 6-foot-tall person standing in front of shorter 5-foot-tall people completely blocks the view of those behind them. In a Monotonic Decreasing Stack, every incoming element kicks out and discards all smaller elements before taking its seat. Every element is pushed once and popped at most once, guaranteeing linear O(N) execution!',
    gfgChecklist: [
      'Does the problem ask for the "Next Greater Element", "Previous Smaller Element", or "Stock Span"?',
      'Does the problem require finding the largest rectangular area or trapping volume bounded by neighboring heights?',
      'Is the brute force approach an O(N²) nested scan searching forward or backward for the first threshold value?'
    ],
    gfgProblems: [
      { title: 'Next Greater Element I & II', diff: 'Medium', companies: ['Amazon', 'Flipkart', 'Samsung'], trick: 'Monotonic stack scanning array: pop while stack.peek() <= current; top of stack is NGE; push current. For circular array, loop 2N times with i % N.' },
      { title: 'Daily Temperatures', diff: 'Medium', companies: ['Meta', 'Amazon', 'Google'], trick: 'Maintain stack of indices with decreasing temperatures. When a warmer day arrives, pop index and compute days = currIdx - poppedIdx.' },
      { title: 'Largest Rectangle in Histogram', diff: 'Hard', companies: ['Google', 'Amazon', 'Microsoft'], trick: 'Monotonic increasing stack of bar indices. When a shorter bar is encountered, pop height and width = i - stack.peek() - 1.' },
      { title: 'Online Stock Span', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'Stack stores int[]{price, span}. While price >= stack.peek().price, span += stack.pop().span; push new combined span.' }
    ],
    gfgFollowups: [
      'Why does Monotonic Stack guarantee O(N) time when it has a while loop inside? => Amortized analysis! Each of the N elements is pushed to the stack exactly once and popped at most once, making total operations <= 2N.',
      'How to handle circular arrays with Next Greater Element? => Iterate through the array twice (from 2N - 1 down to 0) using index modulo (i % N) without duplicating array memory.',
      'When to store indices vs actual values in the stack? => Always store indices! An index gives you both the value (arr[idx]) AND the distance/width (curr_i - idx).'
    ]
  },
  'pattern-14': {
    gfgAnalogy: 'A VIP club bouncer maintaining the top 10 richest guests in the lounge: The lounge holds at most 10 guests. When an 11th guest arrives at the door, the bouncer compares their wealth against the POOREST person currently inside the VIP lounge (the root of a Min-Heap of size 10). If the newcomer is richer, the poorest VIP is escorted out through the back door, and the newcomer enters. At the end of the night, only the top 10 richest people remain inside!',
    gfgChecklist: [
      'Does the prompt ask for the "K-th largest", "K-th smallest", "Top K frequent", or "K closest points"?',
      'Are elements arriving in a continuous real-time stream where full sorting is impossible?',
      'Is the required time complexity O(N log K) instead of O(N log N)?'
    ],
    gfgProblems: [
      { title: 'Kth Largest Element in an Array', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Maintain Min-Heap of size K. For each num: heap.offer(num); if (heap.size() > k) heap.poll(); top is the Kth largest in O(N log K).' },
      { title: 'Top K Frequent Elements', diff: 'Medium', companies: ['Amazon', 'Meta', 'Google'], trick: 'HashMap counts frequencies. Min-Heap of size K ordered by frequency keeps top K entries. Or use Bucket Sort for O(N) linear time.' },
      { title: 'K Closest Points to Origin', diff: 'Medium', companies: ['Amazon', 'Meta', 'Google'], trick: 'Max-Heap of size K ordered by Euclidean distance (x² + y²). Evict furthest points whenever size exceeds K.' },
      { title: 'Sort Characters By Frequency', diff: 'Medium', companies: ['Amazon', 'Google'], trick: 'Count char frequencies; insert into Max-Heap ordered by count; pop and append characters to StringBuilder.' }
    ],
    gfgFollowups: [
      'Why use a Min-Heap to find the Kth LARGEST element? => Because the smallest of the top K largest elements sits at the top of the Min-Heap, allowing you to evict smaller elements in O(log K) time!',
      'Can we solve Kth Largest in O(N) average time without a Heap? => Yes! The QuickSelect algorithm (partitioning like QuickSort) achieves O(N) average time and O(1) auxiliary space.',
      'How to handle Top K in a distributed streaming system? => Each machine maintains a local Top K heap of size K; worker heaps merge into a central coordinator heap in O(M * K log K).'
    ]
  },
  'pattern-15': {
    gfgAnalogy: 'A dual-pan balance scale weighing gold coins to determine the exact median coin: You split all gold coins into two piles: smaller coins go into the left pan (a Max-Heap, so the heaviest of the small coins is on top) and larger coins go into the right pan (a Min-Heap, so the lightest of the large coins is on top). By keeping both pans balanced in count (differing by at most 1 coin), the exact median is always immediately accessible at the top of the pans in O(1) time!',
    gfgChecklist: [
      'Does the problem require calculating the median dynamically as data streams in continuously?',
      'Do you need to divide incoming numbers into two halves: smaller half and larger half?',
      'Must insert operations run in O(log N) and median queries in O(1)?'
    ],
    gfgProblems: [
      { title: 'Find Median from Data Stream', diff: 'Hard', companies: ['Google', 'Amazon', 'Microsoft', 'Meta'], trick: 'Two Heaps: maxHeap (lower half), minHeap (upper half). Balance sizes: maxHeap.size() == minHeap.size() (+1). Median is root or avg.' },
      { title: 'Sliding Window Median', diff: 'Hard', companies: ['Google', 'Amazon'], trick: 'Two Heaps with lazy removal HashMap to support window eviction of elements outside sliding window of size K.' },
      { title: 'IPO (Maximize Capital with K Projects)', diff: 'Hard', companies: ['Google', 'Amazon'], trick: 'Min-Heap for project capital requirements; Max-Heap for available project profits; greedily pick most profitable affordable project.' }
    ],
    gfgFollowups: [
      'What if the stream contains duplicates? => PriorityQueue naturally handles duplicates without issue by preserving element frequency.',
      'Why not just use an insertion-sorted ArrayList? => Inserting into an ArrayList takes O(N) shift time per insert (yielding O(N²) overall), whereas Two Heaps takes only O(log N) per insert!',
      'How to optimize memory if values are integers in a bounded range [0..100]? => Use a frequency count array of size 101 with two pointers counting up to N/2 to find median in O(1) memory and O(1) time.'
    ]
  },
  'pattern-16': {
    gfgAnalogy: 'Checking your bank account statement balance: If your bank account balance today is $1,500, and you want to know if you spent/earned exactly $500 in any continuous stretch of days this month, you don\'t check every combination of days (O(N²)). You simply check if your account balance was ever exactly $1,000 ($1,500 - $500) on any previous day! If it was, the transactions between that day and today must sum to exactly $500!',
    gfgChecklist: [
      'Does the problem ask for subarrays summing to K (or divisible by K) where numbers can be NEGATIVE?',
      'Does sliding window fail because the array contains negative numbers (breaking monotonic expansion)?',
      'Do you need to count the total number of valid subarrays or find the maximum length of a valid subarray?'
    ],
    gfgProblems: [
      { title: 'Subarray Sum Equals K', diff: 'Medium', companies: ['Google', 'Meta', 'Amazon'], trick: 'Running prefixSum with HashMap<Integer, Integer> of sum frequencies. If map.containsKey(prefixSum - k), count += map.get(prefixSum - k).' },
      { title: 'Contiguous Array (Equal 0s and 1s)', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Treat 0 as -1 and 1 as +1! Problem reduces to finding longest subarray with sum 0 using HashMap storing first seen index of each sum.' },
      { title: 'Subarray Sums Divisible by K', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'Track running (prefixSum % k). Normalize negative remainders ((rem % k) + k) % k. Count pairs with identical remainders.' },
      { title: 'Longest Subarray with Sum K', diff: 'Medium', companies: ['Amazon', 'TCS', 'Infosys'], trick: 'HashMap stores earliest index of each prefix sum. If (sum - k) seen at index j, length = i - j. Maximize length.' }
    ],
    gfgFollowups: [
      'Why MUST map.put(0, 1) or map.put(0, -1) be initialized upfront? => Because if a subarray starting right from index 0 sums to K, (prefixSum - K) equals 0. The initial entry accounts for the empty prefix before index 0!',
      'Why does Sliding Window fail when array contains negative numbers? => Because expanding the window with a negative number DECREASES the sum, and shrinking the window can INCREASE the sum, breaking the monotonic invariant.',
      'How to handle modulo of negative numbers in Java? => In Java, -7 % 5 returns -2. To convert to a valid positive modulo in range [0..k-1], use formula: ((rem % k) + k) % k.'
    ]
  },
  'pattern-17': {
    gfgAnalogy: 'Re-coupling railroad cars on a siding track: You want to reverse the order of train cars 3, 4, and 5 without lifting them off the tracks or buying new train cars. You stand between the cars, unhook the coupling chain from car 3 to car 4, and hook it backward to car 2. By stepping down the train car by car and reversing only the coupling pointers in-place, you completely reverse the train with ZERO extra memory (O(1) auxiliary space)!',
    gfgChecklist: [
      'Does the problem ask to reverse a linked list, a sublist between positions L and R, or in blocks of size K?',
      'Are you strictly constrained to O(1) auxiliary space (no modifying node values, no auxiliary stack or list)?',
      'Must the reversal be done entirely by rewiring next reference pointers in-place?'
    ],
    gfgProblems: [
      { title: 'Reverse Linked List', diff: 'Easy', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Three pointers: prev = null, curr = head. While curr != null: next = curr.next; curr.next = prev; prev = curr; curr = next; return prev.' },
      { title: 'Reverse Linked List II (Between Positions L and R)', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Advance to node before L; reverse sublist between L and R using 3 pointers; reconnect left boundary and right tail.' },
      { title: 'Reverse Nodes in k-Group', diff: 'Hard', companies: ['Amazon', 'Google', 'Meta', 'Microsoft'], trick: 'Check if k nodes exist; reverse k nodes in-place; recursively reverse remaining groups and attach tails.' },
      { title: 'Palindrome Linked List', diff: 'Easy', companies: ['Amazon', 'Google', 'Meta'], trick: 'Find middle with slow/fast pointers; reverse second half in-place; compare first and second halves; restore list.' }
    ],
    gfgFollowups: [
      'Can we reverse a Linked List recursively? => Yes: reverseList(head.next); head.next.next = head; head.next = null; return newHead. However, this consumes O(N) stack frames!',
      'Why is modifying node values (node.val) considered bad practice in interviews? => In real-world software, node objects may contain heavy payloads, be shared across threads, or be immutable.',
      'How to restore a linked list after palindrome verification? => Re-reverse the second half using the same in-place reversal function before returning the boolean result.'
    ]
  },
  'pattern-18': {
    gfgAnalogy: 'A teacher returning 10 exam papers numbered 1 to 10 to 10 students seated in desks 1 to 10: If the exam paper on desk #1 belongs to student #4, the teacher does not create a new stack of papers—the teacher walks over to desk #4, swaps papers with whatever paper is currently on desk #4, and puts paper #4 in its correct seat. Every swap places at least one exam paper into its permanent correct desk, sorting all papers in O(N) time and O(1) space!',
    gfgChecklist: [
      'Does the problem involve numbers in a contiguous range from 1 to N (or 0 to N)?',
      'Does the problem ask to find the "missing number", "duplicate number", or "corrupt pair"?',
      'Are you required to solve it in O(N) time and strictly O(1) auxiliary space?'
    ],
    gfgProblems: [
      { title: 'Missing Number in Array', diff: 'Easy', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Cyclic sort: while nums[i] < N && nums[i] != nums[nums[i]], swap(nums, i, nums[i]). First index where nums[i] != i is missing.' },
      { title: 'Find All Numbers Disappeared in an Array', diff: 'Easy', companies: ['Amazon', 'Google'], trick: 'Place each number x at index x-1 via cyclic swaps. Any index i where nums[i] != i + 1 corresponds to missing number i + 1.' },
      { title: 'Find All Duplicates in an Array', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'Cyclic sort numbers into positions 1..N. Any element that cannot be swapped because target seat already holds that value is a duplicate.' },
      { title: 'First Missing Positive', diff: 'Hard', companies: ['Amazon', 'Google', 'Meta'], trick: 'Cyclic sort: swap numbers in range [1..N] into index nums[i] - 1. First index where nums[i] != i + 1 yields first missing positive!' }
    ],
    gfgFollowups: [
      'Why does Cyclic Sort take O(N) time when it has a while loop inside a for loop? => Because each swap places at least one number into its final correct index. A number is swapped at most once into place, so total swaps <= N.',
      'How to handle 0-indexed vs 1-indexed numbers? => For range [0..N], element x belongs at index x. For range [1..N], element x belongs at index x - 1.',
      'Can Cyclic Sort work if numbers are negative or greater than N? => Yes! Simply ignore and skip any numbers outside the valid index range: "if (nums[i] <= 0 || nums[i] > N) i++;".'
    ]
  },
  'pattern-19': {
    gfgAnalogy: 'Smartphone contacts autocomplete: When you type "J", your phone narrows down contacts to names starting with J. When you type "O", it instantly shows "John", "Jonathan", and "Josh". It does not search through 5,000 contacts one by one—it simply steps down the letter tree: Root -> \'J\' -> \'O\'. Lookup time depends ONLY on the length of the name you type (L), completely independent of whether your phone stores 100 contacts or 100 million contacts!',
    gfgChecklist: [
      'Does the problem involve prefix matching, autocomplete, or a dynamic dictionary of words?',
      'Does the problem ask for the Maximum XOR of two numbers in an array (Bitwise Trie)?',
      'Does a HashMap solution consume too much memory due to repeated common prefixes?'
    ],
    gfgProblems: [
      { title: 'Implement Trie (Prefix Tree)', diff: 'Medium', companies: ['Amazon', 'Google', 'Microsoft'], trick: 'TrieNode with children[26] array and boolean isEndOfWord. Implement insert, search, and startsWith in O(L) time.' },
      { title: 'Design Add and Search Words Data Structure', diff: 'Medium', companies: ['Meta', 'Amazon'], trick: 'Support wildcard \'.\': when encountering \'.\', recursively branch into all 26 non-null children nodes.' },
      { title: 'Maximum XOR of Two Numbers in an Array', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Binary 0/1 Trie for 32-bit integers. For each number, greedily traverse the opposite bit to maximize the XOR sum.' },
      { title: 'Word Search II (Boggle with Dictionary)', diff: 'Hard', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Insert dictionary into Trie. Run 2D matrix DFS backtracking; prune recursion branch immediately if prefix is absent from Trie.' }
    ],
    gfgFollowups: [
      'How to optimize Trie memory if children array is sparse? => Replace TrieNode[26] with a HashMap<Character, TrieNode>, or use a Compressed Trie (Radix Tree / Patricia Trie) that merges single-child paths.',
      'How to delete a word from a Trie? => Recurse to the end of the word, set isEndOfWord = false; on unwinding, if a node has no other children and is not end of another word, delete it.',
      'What is the time complexity of building a Trie for N words of average length L? => O(N * L) time and O(N * L * AlphabetSize) space.'
    ]
  },
  'pattern-20': {
    gfgAnalogy: 'Controlling 32 separate room lights in a skyscraper with a single 32-bit integer remote control: Instead of storing 32 heavy boolean objects in memory, each individual electrical switch is represented by a single bit (0 = OFF, 1 = ON). You can check if light #5 is on with a single CPU instruction (mask & (1 << 5)), toggle light #5 with XOR (mask ^ (1 << 5)), or turn on all lights instantly with OR. It is the fastest, lowest-level, zero-memory data structure in computer science!',
    gfgChecklist: [
      'Does the problem ask to find a single unique number among pairs or triplets?',
      'Can subset states be represented as a bitmask of length N <= 30?',
      'Are you forbidden from using auxiliary memory and asked for O(1) space?'
    ],
    gfgProblems: [
      { title: 'Single Number I (Pairs Cancel Out)', diff: 'Easy', companies: ['Amazon', 'Google', 'Meta'], trick: 'XOR all elements together: identical numbers cancel out (x ^ x = 0). The remaining number is the unique single element!' },
      { title: 'Single Number II (Every Element Appears 3 Times Except One)', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Count set bits at each of the 32 bit positions across all numbers. If (count % 3 != 0), set that bit in result. Or use ones/twos bitmasks.' },
      { title: 'Number of 1 Bits (Hamming Weight)', diff: 'Easy', companies: ['Microsoft', 'Apple', 'Meta'], trick: 'Brian Kernighan\'s algorithm: while (n != 0) { n = n & (n - 1); count++; }. Loop runs exactly the number of set bits.' },
      { title: 'Subsets using Bitmasking', diff: 'Medium', companies: ['Google', 'Meta'], trick: 'Iterate mask from 0 to (1 << N) - 1. If (mask & (1 << i)) != 0, include nums[i] in current subset. Generates all 2^N subsets.' }
    ],
    gfgFollowups: [
      'What does n & (n - 1) do? => It clears the lowest (rightmost) set bit in binary representation. Used for counting set bits and power-of-two verification.',
      'What does n & (-n) do? => It isolates the lowest set bit (two\'s complement property). Used extensively in Fenwick Trees (Binary Indexed Trees).',
      'How to avoid negative numbers with right shifts in Java? => Use the unsigned right shift operator (>>>) instead of the arithmetic signed right shift operator (>>).'
    ]
  }
};

module.exports = { GFG_PATTERNS_ENRICHMENTS };
