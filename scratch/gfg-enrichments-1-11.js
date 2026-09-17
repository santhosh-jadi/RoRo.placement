// ==========================================================================
// GFG Content Dictionary for Parts 1 to 11
// Authentic GeeksforGeeks Analogies, Step-by-Step Algorithms,
// Top Company Must-Do Practice Problems & Corner Cases
// ==========================================================================

const GFG_PARTS_1_TO_11 = {
  'part-1': {
    gfgAnalogy: 'Imagine a chef\'s countertop vs. a massive restaurant warehouse: The countertop (Stack Memory) holds only the active recipe, measuring spoons, and mixing bowls currently in use. When a dish is finished, the countertop is instantly wiped clean. The warehouse (Heap Memory) stores bulk sacks of flour and crates of produce (objects and arrays) that stay there until the kitchen steward (JVM Garbage Collector) sweeps away unused items. Passing an object in Java is like passing a piece of paper with the warehouse shelf number written on it—if someone goes to that shelf and swaps the flour with sugar, everyone who visits that shelf sees the sugar!',
    gfgSteps: [
      { title: 'Stack Allocation on Method Invocation', desc: 'When a method is called, the JVM allocates a stack frame storing local primitives and reference variables (memory pointers).' },
      { title: 'Heap Object Instantiation', desc: 'When "new" is executed, contiguous bytes are reserved in Heap memory, instance fields are initialized, and the 64-bit reference address is returned.' },
      { title: 'Pass-by-Value Reference Copying', desc: 'When passing an object into a method, Java copies the bit-pattern of the reference address. Mutating fields affects the shared heap object; reassigning the parameter points only the local variable elsewhere.' },
      { title: 'Stack Frame Pop & Deallocation', desc: 'When the method returns, its stack frame is instantly discarded in O(1) time. Any heap objects with zero active stack references become eligible for Garbage Collection.' }
    ],
    gfgMustDo: [
      { title: 'Swap Two Numbers Without Third Variable', diff: 'Easy', companies: ['Amazon', 'Microsoft', 'TCS'], trick: 'Use XOR bitwise operations (a = a ^ b; b = a ^ b; a = a ^ b) or arithmetic (+ / -) to swap in O(1) space.' },
      { title: 'Check if Power of 2', diff: 'Easy', companies: ['Google', 'Adobe'], trick: 'Bitwise trick: (n > 0) && ((n & (n - 1)) == 0). A power of two has exactly one set bit.' },
      { title: 'Fast Modular Exponentiation (x^n % m)', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Repeated squaring in O(log n) time: if n is odd multiply result by x, then square x = (x * x) % m and divide n /= 2.' },
      { title: 'Deep Copy Object Graph with Random Pointers', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Flipkart'], trick: 'Use HashMap<Node, Node> to map original nodes to clones, or interweave clone nodes directly next to originals.' }
    ]
  },
  'part-2': {
    gfgAnalogy: 'Imagine ordering food delivery: Whether you order 1 burger or 10 burgers, the delivery driver driving across town takes 30 minutes (O(1) delivery time with respect to the number of burgers). But the chef grilling the burgers takes 3 minutes per burger (O(N) cooking time). If the chef had to pair every burger with every other burger to check recipes, that would be O(N²). Asymptotic analysis tells software engineers how algorithms behave when scaling from 10 users to 100 million users!',
    gfgSteps: [
      { title: 'Identify Dominant Operations', desc: 'Count the core operations (comparisons, assignments, swaps) executed within innermost loops as a function f(N).' },
      { title: 'Eliminate Constants and Low-Order Terms', desc: 'Ignore constant coefficients and smaller growth terms (e.g., 5N³ + 100N² + 4000 becomes O(N³)) since high-order terms dictate asymptotic growth.' },
      { title: 'Determine Best, Average, and Worst Cases', desc: 'Analyze inputs triggering minimal operations (Best: sorted array in Insertion Sort = O(N)) vs maximal operations (Worst: reverse sorted = O(N²)).' },
      { title: 'Master Theorem for Divide & Conquer', desc: 'For T(N) = aT(N/b) + O(N^d), compare log_b(a) with d: If log_b(a) > d => O(N^{log_b a}); If equal => O(N^d log N); If less => O(N^d).' }
    ],
    gfgMustDo: [
      { title: 'Find Time Complexity of Dependent Nested Loops', diff: 'Easy', companies: ['TCS', 'Infosys', 'Wipro'], trick: 'Carefully calculate loop bounds: for i=1 to N, for j=1 to i performs N(N+1)/2 steps => O(N²).' },
      { title: 'Analyze Geometric Loop Progressions', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'When loop index doubles (for i=1; i<N; i*=2), iterations equal log₂(N) => O(log N) time.' },
      { title: 'Amortized Analysis of Dynamic Array Insertion', diff: 'Medium', companies: ['Google', 'Meta'], trick: 'Table doubling cost: Doubling occurs at powers of 2. Total copies for N inserts <= 2N, giving O(1) amortized cost.' }
    ]
  },
  'part-3': {
    gfgAnalogy: 'An array is like a row of identical lockers numbered 0 to N-1 down a school hallway. Because every locker has identical width, walking to locker #42 requires no searching—you simply multiply 42 by the locker width and walk directly there in O(1) time. Prefix sums are like the mileage markers on a highway: to know the distance between mile-marker 20 and mile-marker 80, you do not measure the road foot-by-foot; you simply calculate 80 - 20 = 60 miles in O(1) time!',
    gfgSteps: [
      { title: 'Contiguous Memory Calculation', desc: 'Element at index i is accessed at memory address: BaseAddress + (i * ElementSizeInBytes).' },
      { title: 'Prefix Sum Array Construction', desc: 'Compute prefix[i] = prefix[i-1] + arr[i] with prefix[0] = arr[0] in a single linear O(N) pass.' },
      { title: 'O(1) Range Sum Queries', desc: 'Any range sum from index L to R is answered in O(1) as: prefix[R] - (L > 0 ? prefix[L-1] : 0).' },
      { title: 'Sliding Window Invariant', desc: 'Maintain two pointers left and right. Expand right to grow window; shrink left to restore validity when constraints are broken.' }
    ],
    gfgMustDo: [
      { title: 'Kadane\'s Algorithm (Max Subarray Sum)', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Maintain currentSum and maxSum. Add arr[i] to currentSum; if currentSum drops below 0, reset currentSum = 0.' },
      { title: 'Trapping Rain Water', diff: 'Hard', companies: ['Amazon', 'Google', 'Flipkart'], trick: 'Water trapped at i = min(leftMax[i], rightMax[i]) - height[i]. Optimize with two pointers converging in O(1) space.' },
      { title: 'Subarray Sum Equals K', diff: 'Medium', companies: ['Google', 'Meta', 'Amazon'], trick: 'Use HashMap to store running prefix sums and their frequency: if (prefixSum - K) exists in map, add its frequency.' },
      { title: 'Next Permutation', diff: 'Medium', companies: ['Google', 'Amazon', 'Adobe'], trick: 'Find first dip from right (nums[i] < nums[i+1]), find smallest number greater than nums[i] to its right, swap, then reverse suffix.' }
    ]
  },
  'part-4': {
    gfgAnalogy: 'Imagine searching for the word "ONION" in a 1000-page book. In naive search, when you match "ONI" but the fourth letter is "X", you get frustrated, rewind your magnifying glass back to the second letter "N", and start reading again from scratch. The KMP (Knuth-Morris-Pratt) algorithm is like a smart reader who notices that the matched prefix "ON" already matches the suffix of what was read, so they slide the magnifying glass forward without ever re-reading a single letter they already saw!',
    gfgSteps: [
      { title: 'LPS (Longest Prefix Suffix) Construction', desc: 'Compute array lps[] where lps[i] stores the length of the longest proper prefix of pattern[0..i] that is also a suffix.' },
      { title: 'Pointer Setup for Two-Cursor Traversal', desc: 'Set text pointer i = 0 and pattern pointer j = 0.' },
      { title: 'Character Matching Phase', desc: 'If text[i] == pattern[j], increment both pointers i++ and j++. If j == pattern.length, pattern found at i - j!' },
      { title: 'Smart Mismatch Recovery', desc: 'If text[i] != pattern[j], do not backtrack i! If j > 0, update j = lps[j-1]; if j == 0, simply advance i++.' }
    ],
    gfgMustDo: [
      { title: 'Longest Palindromic Substring', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Samsung'], trick: 'Expand outward around each center: check odd-length (center at i) and even-length (center between i and i+1) in O(N²) time & O(1) space.' },
      { title: 'KMP Pattern Searching Algorithm', diff: 'Hard', companies: ['Google', 'Microsoft'], trick: 'Build LPS table in O(M) time, then match text in O(N) linear time without any pointer backtracking.' },
      { title: 'Group Anagrams', diff: 'Medium', companies: ['Amazon', 'Meta', 'Uber'], trick: 'Sort each string to use as HashMap key, or use 26-element character count signature "#1#0#2..." for O(N*K) time.' },
      { title: 'Valid Anagram Check', diff: 'Easy', companies: ['Amazon', 'Google', 'Flipkart'], trick: 'Use an integer array of size 26 as a frequency counter: increment for s, decrement for t; all counts must be 0.' }
    ]
  },
  'part-5': {
    gfgAnalogy: 'A Linked List is like a treasure hunt or railway train: Each train car (node) holds cargo (data) and a metal coupling chain (pointer) connected to the next car. You cannot jump straight into car #10 from the platform without walking through cars 1 to 9 first (no random access). However, if you want to insert a new restaurant car between car #3 and car #4, you simply disconnect one chain and hook up the new car—no need to shove every other car down the tracks like in an array!',
    gfgSteps: [
      { title: 'Node Structuring', desc: 'Each node allocates memory for its data payload and a reference pointer (next) pointing to the succeeding node in heap memory.' },
      { title: 'Pointer Safe Traversal', desc: 'Always maintain a runner pointer (curr = head). Never reassign head during traversal, otherwise the reference to the list is lost.' },
      { title: 'Insertion Pointer Rewiring', desc: 'To insert newNode after curr: first set newNode.next = curr.next, then update curr.next = newNode (preserves chain).' },
      { title: 'Floyd\'s Cycle Detection', desc: 'Advance slow pointer by 1 step and fast pointer by 2 steps. If they ever collide (slow == fast), a loop exists.' }
    ],
    gfgMustDo: [
      { title: 'Reverse a Linked List (Iterative & Recursive)', diff: 'Easy', companies: ['Amazon', 'Microsoft', 'Google', 'TCS'], trick: 'Maintain three pointers: prev = null, curr = head, next = null. In each step: next = curr.next; curr.next = prev; prev = curr; curr = next.' },
      { title: 'Detect and Remove Loop in Linked List', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Samsung'], trick: 'Use Floyd\'s slow/fast pointers to detect loop. Reset slow to head; advance both by 1 step to find entry point; set prev.next = null.' },
      { title: 'Merge Two Sorted Linked Lists', diff: 'Easy', companies: ['Amazon', 'Microsoft', 'Apple'], trick: 'Create dummy head node. Compare l1.val and l2.val, attach smaller to tail, advance pointer. Attach remaining non-null list.' },
      { title: 'Reverse Nodes in k-Group', diff: 'Hard', companies: ['Amazon', 'Meta', 'Google'], trick: 'Check if at least k nodes exist; reverse k nodes in-place; recursively call for remaining list and connect tails.' }
    ]
  },
  'part-6': {
    gfgAnalogy: 'A Stack is like a stack of clean plates in a buffet cafeteria or the "Undo" (Ctrl+Z) button in MS Word: You can only place a fresh plate on top (Push) and you must take the topmost plate first (Pop). The plate washed first sits at the very bottom and will be used last (Last In, First Out - LIFO). In monotonic stacks, imagine people in a movie theater line: taller people behind you block the view of shorter people ahead of them!',
    gfgSteps: [
      { title: 'LIFO Discipline', desc: 'Insertions (push) and removals (pop) are strictly confined to the top index, executing in O(1) constant time.' },
      { title: 'Stack Overflow / Underflow Checks', desc: 'Before pop/peek, verify !stack.isEmpty() to prevent EmptyStackException; before fixed-array push, verify top < capacity - 1.' },
      { title: 'Expression Evaluation Parsing', desc: 'For infix to postfix: operands go straight to output; operators pushed to stack after popping higher/equal precedence operators.' },
      { title: 'Monotonic Stack Filtering', desc: 'To find Next Greater Element: while stack is non-empty and stack.peek() <= currentElement, pop(). Top of stack is now the next greater!' }
    ],
    gfgMustDo: [
      { title: 'Next Greater Element (NGE)', diff: 'Medium', companies: ['Amazon', 'Flipkart', 'Samsung'], trick: 'Traverse array from right to left using monotonic decreasing stack. Pop all elements <= arr[i]; top is NGE; push arr[i].' },
      { title: 'Largest Rectangle in Histogram', diff: 'Hard', companies: ['Google', 'Amazon', 'Microsoft'], trick: 'Use monotonic stack of bar indices. When a shorter bar is encountered, pop and compute width = right_idx - left_idx - 1.' },
      { title: 'Valid Parentheses Check', diff: 'Easy', companies: ['Google', 'Meta', 'Amazon', 'TCS'], trick: 'Push opening brackets \'(\', \'{\', \'[\'; on closing bracket, check if stack is non-empty and top matches; stack must be empty at end.' },
      { title: 'Min Stack with O(1) Extra Space', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Bloomberg'], trick: 'Store 2*val - minVal when pushing a new minimum so previous minimum can be decoded during pop without auxiliary stack.' }
    ]
  },
  'part-7': {
    gfgAnalogy: 'A Queue is like people standing in line at a cinema ticket counter: The person who arrives first gets served first and leaves first (First In, First Out - FIFO). A Deque (Double-Ended Queue) is like a subway car with open doors at both ends: passengers can board or exit from either front or back. A circular queue is like a revolving carousel at the airport baggage claim—when luggage reaches the end, it wraps around back to the beginning!',
    gfgSteps: [
      { title: 'FIFO Pointers Initialization', desc: 'Maintain front (read position) and rear (write position). Enqueue appends at rear; Dequeue extracts from front.' },
      { title: 'Circular Array Modulo Wrapping', desc: 'Update pointers using modulo arithmetic: rear = (rear + 1) % capacity. Queue is full when (rear + 1) % capacity == front.' },
      { title: 'Deque Bidirectional Operations', desc: 'Provide pushFront, pushBack, popFront, popBack all in guaranteed O(1) time.' },
      { title: 'Monotonic Deque for Sliding Window', desc: 'Maintain deque of indices in decreasing order of values. Remove indices outside window (idx <= i - k) and elements smaller than incoming.' }
    ],
    gfgMustDo: [
      { title: 'Sliding Window Maximum', diff: 'Hard', companies: ['Google', 'Amazon', 'Uber'], trick: 'Maintain monotonic decreasing Deque storing indices: pop back while arr[back] < arr[i], remove front if out of window, front is max.' },
      { title: 'Implement Queue Using Stacks', diff: 'Easy', companies: ['Amazon', 'Microsoft', 'Flipkart'], trick: 'Use two stacks (input & output). Push to inputStack; on pop/peek, if outputStack empty, pour all from input to output.' },
      { title: 'First Non-Repeating Character in Stream', diff: 'Medium', companies: ['Amazon', 'Flipkart'], trick: 'Use Queue and frequency array of size 26. Push char to queue; while queue front has frequency > 1, pop(). Front is first unique.' },
      { title: 'Rotting Oranges (Multi-source BFS)', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Queue all rotten oranges at minute 0. Perform BFS level by level, rotting 4-directional fresh neighbors and incrementing time.' }
    ]
  },
  'part-8': {
    gfgAnalogy: 'Recursion is like Russian Matryoshka nesting dolls: You open a big doll only to find an identical smaller doll inside, opening that reveals an even smaller doll, until you reach the solid tiny wooden doll at the center (the Base Case) that cannot be opened! Backtracking is like exploring a dark hedge maze with a bag of breadcrumbs: you walk down a path leaving breadcrumbs; if you hit a dead end, you step backward (backtrack), pick up your breadcrumbs, and try the alternative turn!',
    gfgSteps: [
      { title: 'Establish Absolute Base Case', desc: 'Identify terminating condition where no further recursion is needed (e.g., n == 0, index == arr.length, or solution found).' },
      { title: 'Recursive Descent (State Choice)', desc: 'Choose an option, push activation frame onto the JVM stack, and invoke recursive call with modified parameters.' },
      { title: 'Decision Evaluation', desc: 'Check if current partial candidate satisfies all problem constraints (e.g., isSafe for N-Queens).' },
      { title: 'State Reversal (The Backtrack Step)', desc: 'After the recursive call returns, undo the modification (e.g., remove last added element, unmark visited boolean) to restore previous state.' }
    ],
    gfgMustDo: [
      { title: 'N-Queens Problem', diff: 'Hard', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Place queens row-by-row. Use boolean arrays/bitmasks for cols, main_diag (row-col), and anti_diag (row+col) for O(1) safety checks.' },
      { title: 'Rat in a Maze Problem', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'Explore 4 directions (D, L, R, U) in lexicographical order. Mark cell visited, recurse, then unmark cell upon return.' },
      { title: 'Subsets / Power Set', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'For each index, branch into two decisions: include nums[i] in current subset or exclude it; backtrack upon return.' },
      { title: 'Sudoku Solver', diff: 'Hard', companies: ['Google', 'Microsoft', 'Uber'], trick: 'Find next empty cell; try digits \'1\' to \'9\'; check 3x3 box, row, col safety; recurse; if no digit works, reset to \'.\' and backtrack.' }
    ]
  },
  'part-9': {
    gfgAnalogy: 'Imagine looking for a friend\'s name in a printed physical phonebook with 1,000 pages: You would never start from page 1 and read every name one-by-one (that is Linear Search, O(N)). Instead, you open right to page 500 in the middle. If the name on page 500 starts with "S" and your friend\'s name is "Gupta", you immediately discard pages 501 through 1000 without looking at a single word! By cutting the search space in half with every flip, you find any name in just 10 flips (log₂ 1000 ≈ 10)!',
    gfgSteps: [
      { title: 'Precondition Verification', desc: 'Confirm monotonic property: either the array is sorted, or the predicate function f(x) produces a monotonic boolean series (TTTTFFFF).' },
      { title: 'Pointers & Mid Calculation', desc: 'Initialize low = 0, high = n - 1. Compute mid = low + (high - low) / 2 to prevent 32-bit integer overflow.' },
      { title: 'Invariant Comparison', desc: 'If arr[mid] == target, return mid. If target < arr[mid], narrow search to left half: high = mid - 1. Else narrow to right: low = mid + 1.' },
      { title: 'Binary Search on Answer Range', desc: 'For optimization problems (e.g., book allocation, painter partition), search over the value domain [minPossibleAnswer, maxPossibleAnswer].' }
    ],
    gfgMustDo: [
      { title: 'Search in Rotated Sorted Array', diff: 'Medium', companies: ['Google', 'Amazon', 'Microsoft'], trick: 'At least one half is always sorted! Check if target falls in sorted range; if yes search there, else search the unsorted half.' },
      { title: 'Find Peak Element', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'Binary search: if nums[mid] < nums[mid+1], a peak must exist to the right (low = mid + 1); else peak is at mid or left (high = mid).' },
      { title: 'Allocate Minimum Number of Pages', diff: 'Hard', companies: ['Google', 'Amazon', 'Flipkart'], trick: 'Binary search on answer range [max(pages), sum(pages)]. Validate feasibility using greedy helper in O(N).' },
      { title: 'First and Last Position of Element in Sorted Array', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Run two binary searches: one with high = mid - 1 on match (first), one with low = mid + 1 on match (last).' }
    ]
  },
  'part-10': {
    gfgAnalogy: 'QuickSort is like a sports coach organizing gym students by height: The coach picks one student as the "Captain" (Pivot), orders everyone shorter than the captain to stand on their left, and everyone taller on their right. The coach then repeats this on both groups. MergeSort is like a university exam office splitting a 1,000-student stack of exams into two piles of 500, giving them to two teaching assistants to sort, and then cleanly zipping the two sorted piles together like a deck of cards!',
    gfgSteps: [
      { title: 'Divide Phase (MergeSort)', desc: 'Split array at mid = (low + high) / 2 into two independent sub-arrays until single-element base cases are reached.' },
      { title: 'Conquer & Merge Phase', desc: 'Merge two sorted halves using two pointers into a temporary buffer in O(N) time and copy back to original array.' },
      { title: 'Partitioning Phase (QuickSort)', desc: 'Select pivot (e.g. high element); rearrange array so elements <= pivot are placed left of pivot index, and > pivot right.' },
      { title: 'Recursive Sort & In-Place Guarantees', desc: 'Recursively invoke QuickSort on left and right partitions. Auxiliary space is O(log N) for recursion stack.' }
    ],
    gfgMustDo: [
      { title: 'Sort an Array of 0s, 1s, and 2s (Dutch National Flag)', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Three pointers (low, mid, high): if 0 swap(low++, mid++); if 1 mid++; if 2 swap(mid, high--). Single pass O(N) time, O(1) space.' },
      { title: 'Merge Sort on Doubly Linked List', diff: 'Medium', companies: ['Amazon', 'Samsung'], trick: 'Find middle with fast/slow pointers; detach lists; recursively sort both halves; merge with pointer rewiring without extra memory.' },
      { title: 'Kth Largest Element in an Array (QuickSelect)', diff: 'Medium', companies: ['Google', 'Meta', 'Amazon'], trick: 'Use QuickSort partition: if pivotIndex == N - k return nums[pivotIndex]; else recurse only into the side containing target (O(N) avg).' },
      { title: 'Count Inversions in an Array', diff: 'Medium', companies: ['Amazon', 'Google', 'Flipkart'], trick: 'Modify MergeSort: during merge step, if arr[i] > arr[j], all remaining elements from i to mid form inversions (count += mid - i + 1).' }
    ]
  },
  'part-11': {
    gfgAnalogy: 'A Hash Table is like a giant gym locker room with 100 lockers where your student ID modulo 100 gives your locker number. Instead of walking past 100 lockers, you jump directly to your locker in O(1) instant time! If two students happen to get the same locker number (a Collision), they either hang their gym bags together on a coat hanger inside that same locker (Separate Chaining) or the second student walks to the very next open empty locker down the hallway (Open Addressing - Linear Probing)!',
    gfgSteps: [
      { title: 'Hash Code Computation', desc: 'Transform variable-length key (string, object) into an integer hash value using polynomial rolling hash.' },
      { title: 'Bucket Index Compression', desc: 'Map large integer into valid table index array bounds: index = (hashCode & 0x7fffffff) % tableCapacity.' },
      { title: 'Collision Resolution (Chaining)', desc: 'If bucket is occupied, traverse linked list (or Red-Black tree when size >= 8 in Java 8+) to find key or append newNode.' },
      { title: 'Load Factor & Dynamic Rehashing', desc: 'When (size / capacity) > 0.75, double the table capacity and rehash all keys to maintain average O(1) lookup.' }
    ],
    gfgMustDo: [
      { title: 'Two Sum (Target Pair Sum)', diff: 'Easy', companies: ['Google', 'Amazon', 'Meta', 'TCS'], trick: 'One-pass hash table: for each element x, check if map.containsKey(target - x); else insert map.put(x, index).' },
      { title: 'Longest Consecutive Sequence in O(N)', diff: 'Medium', companies: ['Google', 'Amazon', 'Microsoft'], trick: 'Insert all into HashSet. Only expand sequence from number x if (x - 1) is NOT in set (ensures each element visited twice).' },
      { title: 'Subarray with 0 Sum', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'Compute running prefix sums. If prefix sum repeats or equals 0, a zero-sum subarray exists between the indices.' },
      { title: 'Design LRU Cache', diff: 'Hard', companies: ['Google', 'Amazon', 'Microsoft', 'Flipkart'], trick: 'Combine HashMap<Integer, Node> with Doubly Linked List for O(1) get and put with instant node detachment and head insertion.' }
    ]
  }
};

module.exports = { GFG_PARTS_1_TO_11 };
