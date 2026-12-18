// ==========================================================================
// DSA Study Guide - Parts 6 to 11
// ==========================================================================

const parts6to11 = [
  {
    partNumber: '6',
    id: 'part-6',
    title: 'Stacks, Infix-to-Postfix & Monotonic Stack Applications',
    badgeClass: 'badge-purple',
    badgeText: 'LIFO Structure',
    definition: 'A Stack is an abstract linear data structure operating under the Last-In, First-Out (LIFO) discipline. Monotonic Stacks maintain elements in strictly increasing or decreasing order to resolve nearest greater/smaller element queries in amortized O(1) time per element.',
    whyNeeded: 'Crucial for nested state evaluation (parentheses matching, expression parsers, compiler syntax trees, browser history) and eliminating O(N^2) brute-force searches for span and histogram problems.',
    terminology: 'Push (O(1) insertion at top), Pop (O(1) removal of topmost element), Peek/Top (inspecting top without removal), Monotonic Stack (stack ordered monotonically to identify boundaries), Infix to Postfix (Shunting-yard operator precedence algorithm).',
    asciiTitle: 'LIFO CALL STACK & MONOTONIC STACK (NEXT GREATER ELEMENT)',
    asciiArt: `
  LIFO Stack Operations:
             Push(30)               Pop() -> Returns 30
           ┌──────────┐            ┌──────────┐
    Top ──>│    30    │            │          │
           ├──────────┤     Top ──>├──────────┤
           │    20    │            │    20    │
           ├──────────┤            ├──────────┤
           │    10    │            │    10    │
           └──────────┘            └──────────┘

  Monotonic Decreasing Stack for Next Greater Element (Right):
  Input Array: [ 2,  1,  5,  6,  2,  3 ]
  Scanning Right-to-Left:
    When element X arrives, POP all stack items <= X.
    Top of stack is now the strictly Next Greater Element!
    Then push X onto stack.`,
    operations: {
      before: `
Processing Element 5 in Array [2, 1, 5, 2]:
  Current Stack (top to bottom): [ 1, 2 ]
  New Element: 5`,
      beforeDesc: 'Before monotonic push: Stack top has smaller elements (1, 2) that can never be next greater for any future left element.',
      after: `
After Monotonic Eviction & Push:
  Pop 1 (1 <= 5)
  Pop 2 (2 <= 5)
  Stack is now empty -> NGE for 5 is -1.
  Push 5 -> Stack: [ 5 ]
  Every element is pushed & popped at most ONCE -> O(N) Total Time!`,
      afterDesc: 'After eviction: Stack maintains strictly decreasing order; amortized O(1) per element.'
    },
    pseudocode: `// Next Greater Element (Monotonic Decreasing Stack)
function nextGreaterElement(arr):
    res = array of size N filled with -1
    stack = empty Stack
    for i = N-1 down to 0:
        while not stack.isEmpty() and stack.peek() <= arr[i]:
            stack.pop()
        if not stack.isEmpty():
            res[i] = stack.peek()
        stack.push(arr[i])
    return res`,
    javaCode: `import java.util.ArrayDeque;
import java.util.Deque;

public class StackMastery {
    // 1. Next Greater Element I (LeetCode 496 / 503)
    public int[] nextGreaterElements(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        Deque<Integer> stack = new ArrayDeque<>(); // Preferred over java.util.Stack

        for (int i = n - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= nums[i]) {
                stack.pop();
            }
            res[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(nums[i]);
        }
        return res;
    }

    // 2. Largest Rectangle in Histogram (LeetCode 84 - O(N) Monotonic Stack)
    public int largestRectangleArea(int[] heights) {
        Deque<Integer> stack = new ArrayDeque<>();
        int maxArea = 0, n = heights.length;

        for (int i = 0; i <= n; i++) {
            int currentHeight = (i == n) ? 0 : heights[i];
            while (!stack.isEmpty() && currentHeight < heights[stack.peek()]) {
                int h = heights[stack.pop()];
                int width = stack.isEmpty() ? i : i - stack.peek() - 1;
                maxArea = Math.max(maxArea, h * width);
            }
            stack.push(i);
        }
        return maxArea;
    }
}`,
    dryRun: {
      headers: ['Index i', 'nums[i]', 'Popped Elements', 'Stack Top (NGE)', 'Stack State (Post-Push)'],
      rows: [
        ['3 (Val 2)', '2', 'None', '-1 (Empty)', '[ 2 ]'],
        ['2 (Val 5)', '5', 'Pop 2', '-1 (Empty)', '[ 5 ]'],
        ['1 (Val 1)', '1', 'None', '5', '[ 1, 5 ]'],
        ['0 (Val 2)', '2', 'Pop 1', '5', '[ 2, 5 ]']
      ]
    },
    complexities: {
      best: 'O(1) Push/Pop/Peek',
      avg: 'O(N) Full Array Processing',
      worst: 'O(N) Monotonic Stack Traversal',
      space: 'O(N) Auxiliary Space'
    },
    pitfalls: [
      'Using legacy java.util.Stack: Inherits from Vector and synchronizes on every method call. Always prefer java.util.ArrayDeque for single-threaded performance.',
      'Empty stack pop: Calling pop() or peek() on an empty stack throws java.util.NoSuchElementException or EmptyStackException. Always guard with !stack.isEmpty().',
      'Circular array NGE: To handle circular wrap-around, run the loop for 2*N - 1 indices using modulo index (i % n).'
    ],
    exam: {
      twoMark: {
        q: 'Why is ArrayDeque preferred over java.util.Stack in Java?',
        a: 'java.util.Stack extends Vector, making all methods synchronized with severe thread-lock performance overhead. ArrayDeque is not synchronized, cache-friendly, and provides faster O(1) push, pop, and peek operations.'
      },
      fiveMark: {
        q: 'Convert infix expression A + B * (C ^ D - E) to postfix using Shunting-yard algorithm.',
        a: 'Operator precedences: ^ (highest, right-associative), *, / (mid), +, - (lowest). 1) Output A; push +. 2) Push *. 3) Push (. 4) Output C; push ^. 5) Output D; pop ^ to output; push -. 6) Output E. 7) Pop - to output; pop (. 8) Pop * to output. 9) Pop + to output. Resulting postfix: A B C D ^ E - * +'
      },
      tenMark: {
        q: 'Explain the Largest Rectangle in Histogram algorithm using a monotonic stack. Analyze its time and space complexity with a step-by-step trace for heights = [2, 1, 5, 6, 2, 3].',
        a: 'The algorithm maintains a monotonically increasing stack of indices. When the current bar is shorter than the bar at stack.peek(), we have found the right boundary for the bar on top of the stack. We pop it, and its left boundary is the new stack top (or 0 if stack is empty). Width = right - left - 1. For [2, 1, 5, 6, 2, 3]: Push 0 (h=2). Bar 1 (h=1) pops 0 -> area = 2 * 1 = 2. Push 1 (h=1), 2 (h=5), 3 (h=6). Bar 4 (h=2) pops 3 (h=6) -> area = 6 * (4-2-1) = 6; pops 2 (h=5) -> area = 5 * (4-1-1) = 10. Max area is 10. Each index is pushed and popped exactly once, yielding O(N) Time and O(N) Space.'
      }
    },
    interview: {
      q1: 'How can you implement a stack that supports push, pop, top, and retrieving the minimum element in O(1) time?',
      a1: 'Maintain two stacks (or a single stack of paired values/deltas): the main stack and a minStack. On push(x), push x to the main stack and Math.min(x, minStack.peek()) to minStack. On pop(), pop from both. getMin() simply returns minStack.peek() in O(1) time.'
    ,
      q2: 'How do you evaluate a Reverse Polish Notation (Postfix) expression in O(N)?',
      a2: 'Iterate through tokens. If token is an operand, push to stack. If token is an operator (+, -, *, /), pop right operand b, pop left operand a, apply operator (a op b), and push result back to stack. At the end, the stack top contains the final value.'
    },
    revision: [
      'Stack is LIFO; prefer java.util.ArrayDeque over java.util.Stack.',
      'Monotonic stack gives nearest smaller/greater elements in O(N) total time.',
      'Histogram largest rectangle achieves O(N) by storing index boundaries.',
      'MinStack stores value alongside running minimum for O(1) getMin().'
    ]
  },
  {
    partNumber: '7',
    id: 'part-7',
    title: 'Queues, Circular Queue, Deque & Sliding Window Maximum',
    badgeClass: 'badge-info',
    badgeText: 'FIFO Structure',
    definition: 'A Queue is an abstract data structure adhering to the First-In, First-Out (FIFO) principle. A Circular Queue connects the last position back to the first using modulo arithmetic to prevent memory drift. A Double-Ended Queue (Deque) permits O(1) insertion and deletion at both ends.',
    whyNeeded: 'Essential for asynchronous buffering (printer spoolers, message brokers like Kafka/RabbitMQ), Breadth-First Search (BFS) graph traversals, and monotonic deque sliding window maximums.',
    terminology: 'Enqueue/Offer (insert at rear), Dequeue/Poll (remove from front), Front/Head (oldest element), Rear/Tail (newest element), Modulo Arithmetic ((rear + 1) % capacity), Monotonic Deque (deque with ordered elements).',
    asciiTitle: 'CIRCULAR QUEUE MODULO BUFFER & MONOTONIC DEQUE',
    asciiArt: `
  Circular Queue Buffer (Capacity = 5):
                  Index 0
               ┌──────────┐
      Index 4  │    10    │  Index 1
    ┌──────────┼──────────┼──────────┐
    │  [null]  │  Front   │    20    │
    └──────────┼──────────┼──────────┘
      Index 3  │    30    │  Index 2
               └──────────┘
                  Rear
    Enqueue: rear = (rear + 1) % Capacity
    Dequeue: front = (front + 1) % Capacity
    Full Condition: (rear + 1) % Capacity == front

  Monotonic Deque (Sliding Window Maximum of size K):
  Front ◄── [ Index of Max Element ] ── [ Smaller Candidates ] ──► Rear
  New element coming in: Evict from REAR all elements <= new element.
  Old element leaving window: If front == window_start, evict from FRONT.`,
    operations: {
      before: `
Circular Queue Enqueue 40:
  Capacity: 5, Size: 3
  Array: [ 10 | 20 | 30 | -- | -- ]
           Front          Rear
  rear = 2`,
      beforeDesc: 'Before enqueue: Rear pointer is at index 2.',
      after: `
After Enqueue 40:
  rear = (2 + 1) % 5 = 3
  Array: [ 10 | 20 | 30 | 40 | -- ]
           Front               Rear
  O(1) execution without shifting any elements!`,
      afterDesc: 'After enqueue: Rear advances to index 3 with zero data shifting.'
    },
    pseudocode: `// Monotonic Deque: Sliding Window Maximum of size K
function maxSlidingWindow(nums, K):
    deque = empty Deque (stores indices)
    res = list
    for i = 0 to nums.length - 1:
        // 1. Remove indices outside current window [i - K + 1, i]
        if not deque.isEmpty() and deque.peekFirst() <= i - K:
            deque.pollFirst()
        // 2. Remove all elements smaller than current element from rear
        while not deque.isEmpty() and nums[deque.peekLast()] <= nums[i]:
            deque.pollLast()
        // 3. Add current index
        deque.offerLast(i)
        // 4. Record max once first window is formed
        if i >= K - 1:
            res.add(nums[deque.peekFirst()])
    return res`,
    javaCode: `import java.util.ArrayDeque;
import java.util.Deque;

public class QueueMastery {
    // 1. Array-based Circular Queue Implementation (LeetCode 622)
    static class MyCircularQueue {
        private final int[] data;
        private int head, tail, count, capacity;

        public MyCircularQueue(int k) {
            this.capacity = k;
            this.data = new int[k];
            this.head = 0;
            this.tail = -1;
            this.count = 0;
        }

        public boolean enQueue(int value) {
            if (isFull()) return false;
            tail = (tail + 1) % capacity;
            data[tail] = value;
            count++;
            return true;
        }

        public boolean deQueue() {
            if (isEmpty()) return false;
            head = (head + 1) % capacity;
            count--;
            return true;
        }

        public int Front() { return isEmpty() ? -1 : data[head]; }
        public int Rear() { return isEmpty() ? -1 : data[tail]; }
        public boolean isEmpty() { return count == 0; }
        public boolean isFull() { return count == capacity; }
    }

    // 2. Sliding Window Maximum in O(N) using Deque (LeetCode 239)
    public int[] maxSlidingWindow(int[] nums, int k) {
        if (nums == null || k <= 0) return new int[0];
        int n = nums.length;
        int[] result = new int[n - k + 1];
        Deque<Integer> deque = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            // Evict expired elements
            if (!deque.isEmpty() && deque.peekFirst() < i - k + 1) {
                deque.pollFirst();
            }
            // Maintain decreasing monotonic order
            while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i]) {
                deque.pollLast();
            }
            deque.offerLast(i);
            if (i >= k - 1) {
                result[i - k + 1] = nums[deque.peekFirst()];
            }
        }
        return result;
    }
}`,
    dryRun: {
      headers: ['Index i', 'nums[i]', 'Window Elements', 'Deque State (Indices)', 'Window Max (Front)'],
      rows: [
        ['0', '1', '[1]', '[ 0 (Val 1) ]', '-'],
        ['1', '3', '[1, 3]', '[ 1 (Val 3) ] (0 popped)', '-'],
        ['2', '-1', '[1, 3, -1]', '[ 1, 2 ]', '3 (Output[0])'],
        ['3', '-3', '[3, -1, -3]', '[ 1, 2, 3 ]', '3 (Output[1])'],
        ['4', '5', '[-1, -3, 5]', '[ 4 (Val 5) ] (1 expired, 2&3 popped)', '5 (Output[2])']
      ]
    },
    complexities: {
      best: 'O(1) Enqueue/Dequeue',
      avg: 'O(N) Sliding Window',
      worst: 'O(N) Amortized Deque',
      space: 'O(K) Aux Space for Deque'
    },
    pitfalls: [
      'Linear Queue memory waste: A naive array queue that increments head without modulo arithmetic runs out of space even if previous elements were dequeued.',
      'Storing values instead of indices in Deque: Always store indices in the monotonic deque so you can verify whether an element has expired from the sliding window (deque.peekFirst() < i - k + 1).',
      'Queue.remove() vs Queue.poll(): remove() throws NoSuchElementException on empty queue; poll() returns null safely.'
    ],
    exam: {
      twoMark: {
        q: 'Write the conditions for Queue Full and Queue Empty in a circular queue of size N.',
        a: 'Empty condition: count == 0 (or front == rear when using pointer convention). Full condition: count == N (or (rear + 1) % N == front when leaving one empty slot).'
      },
      fiveMark: {
        q: 'Explain the working of Double-Ended Queue (Deque) and implement a Queue using two Stacks.',
        a: 'A Deque allows insertion and removal at both ends in O(1). To implement a Queue using two Stacks (inStack, outStack): Enqueue pushes to inStack (O(1)). Dequeue checks if outStack is empty; if so, it pops all elements from inStack and pushes them to outStack (reversing order to FIFO). Then pops from outStack. Amortized cost per operation is O(1).'
      },
      tenMark: {
        q: 'Solve the Sliding Window Maximum problem using a Monotonic Deque. Prove why its overall time complexity is O(N) rather than O(N * K).',
        a: 'The Monotonic Deque stores indices of elements in decreasing order of values. As index i moves from 0 to N-1: 1) We pop elements from the front if their index <= i - k (outside window). 2) We pop from the rear all elements whose values are smaller than nums[i] since they can never be the maximum in any future window containing nums[i]. 3) We push index i to the rear. 4) The front of the deque is the maximum of the window. Complexity: Although inner while loops exist, each element is added to the deque exactly once and removed from the deque at most once. Total deque operations = 2*N, yielding strictly O(N) Time and O(K) Space.'
      }
    },
    interview: {
      q1: 'How do you implement a Stack using only Queues?',
      a1: 'Using one Queue: on push(x), enqueue x, then rotate the previous (size - 1) elements by dequeueing and re-enqueueing them behind x. Thus, x becomes the front of the queue, and pop() is a direct dequeue() in O(1) time. Push takes O(N).'
    ,
      q2: 'What is the difference between ArrayBlockingQueue and ConcurrentLinkedQueue in concurrent Java systems?',
      a2: 'ArrayBlockingQueue is a bounded, blocking queue backed by an array using a single ReentrantLock with condition variables. ConcurrentLinkedQueue is an unbounded, non-blocking, lock-free queue using Michael & Scott\'s compare-and-swap (CAS) atomic operations.'
    },
    revision: [
      'Circular queue uses (idx + 1) % capacity to reuse vacated slots.',
      'Monotonic deque yields O(N) sliding window maximum by discarding dominated elements.',
      'Queue using 2 stacks achieves amortized O(1) push and pop.',
      'Always store indices rather than values in sliding window deques.'
    ]
  },
  {
    partNumber: '8',
    id: 'part-8',
    title: 'Recursion, Backtracking, Subsets & N-Queens',
    badgeClass: 'badge-purple',
    badgeText: 'Combinatorial Search',
    definition: 'Recursion solves problems by dividing them into smaller instances of the identical problem until reaching a terminal base case. Backtracking is an algorithmic paradigm that systematically searches the solution space tree, pruning invalid branches (dead ends) through state undoing (backtracking).',
    whyNeeded: 'Essential for exploring combinatorial explosion problem domains (subsets, permutations, combinations, Sudoku, pathfinding) where iterative loops cannot dynamically adjust nesting depth.',
    terminology: 'Base Case (terminating condition), Recurrence Relation (mathematical breakdown), State Space Tree (graph of decision paths), Pruning (cutting off unpromising subtrees early), Backtracking Step (restoring previous state upon returning from recursion).',
    asciiTitle: 'RECURSION DECISION TREE & N-QUEENS BACKTRACKING PRUNING',
    asciiArt: `
  Combinatorial Decision Tree for Subsets of [1, 2]:
                         []
                     /        \\
              Include 1        Exclude 1
                [1]               []
              /     \\           /    \\
         Inc 2     Exc 2     Inc 2   Exc 2
         [1,2]      [1]       [2]     []  <-- All 2^N subsets collected!

  N-Queens Backtracking Pruning (4x4 Board):
  Row 0: Place Q at (0, 0)
  Row 1: (1, 0) Under attack! Prune.
         (1, 1) Under diagonal attack! Prune.
         (1, 2) Safe! Place Q at (1, 2)
  Row 2: (2, 0) Under attack! Prune.
         All columns in Row 2 attacked -> DEAD END!
         BACKTRACK: Undo Q at (1, 2), try (1, 3)...`,
    operations: {
      before: `
State Before Backtracking:
  Current Board: Row 0 has Q at col 1; Row 1 has Q at col 3
  Attacked Columns Set: { 1, 3 }
  Attacked Diagonals Set: { -1, 2 }`,
      beforeDesc: 'Before recursion: Current candidate choices are marked in shared tracking sets.',
      after: `
State After Backtrack (Undoing Decision):
  Row 2 exploration failed completely.
  board[1][3] = '.'   // Reset board
  cols.remove(3)      // Unmark sets
  diags.remove(2)
  State restored back to Row 0, ready to explore next choice!`,
      afterDesc: 'After backtracking: State is meticulously restored to evaluate alternate decision branches.'
    },
    pseudocode: `// Universal Backtracking Template
function backtrack(state, choices):
    if isSolution(state):
        add state to results
        return
    for choice in choices:
        if isValid(choice, state):
            apply(choice, state)      // MAKE CHOICE
            backtrack(state, choices) // RECURSE
            undo(choice, state)       // BACKTRACK / RESTORE STATE`,
    javaCode: `import java.util.ArrayList;
import java.util.List;

public class BacktrackingMastery {
    // 1. Generate All Subsets (LeetCode 78) - O(2^N)
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> results = new ArrayList<>();
        backtrackSubsets(0, nums, new ArrayList<>(), results);
        return results;
    }

    private void backtrackSubsets(int start, int[] nums, List<Integer> current, List<List<Integer>> results) {
        results.add(new ArrayList<>(current)); // Deep copy snapshot
        for (int i = start; i < nums.length; i++) {
            current.add(nums[i]);                         // Choose
            backtrackSubsets(i + 1, nums, current, results); // Explore
            current.remove(current.size() - 1);           // Un-choose (Backtrack)
        }
    }

    // 2. N-Queens Solver (LeetCode 51)
    public int totalNQueens(int n) {
        boolean[] cols = new boolean[n];
        boolean[] diag1 = new boolean[2 * n]; // r - c + n
        boolean[] diag2 = new boolean[2 * n]; // r + c
        return solveNQueens(0, n, cols, diag1, diag2);
    }

    private int solveNQueens(int row, int n, boolean[] cols, boolean[] d1, boolean[] d2) {
        if (row == n) return 1;
        int count = 0;
        for (int col = 0; col < n; col++) {
            int id1 = row - col + n;
            int id2 = row + col;
            if (!cols[col] && !d1[id1] && !d2[id2]) {
                cols[col] = d1[id1] = d2[id2] = true; // Place Queen
                count += solveNQueens(row + 1, n, cols, d1, d2);
                cols[col] = d1[id1] = d2[id2] = false; // Backtrack
            }
        }
        return count;
    }
}`,
    dryRun: {
      headers: ['Call Level (row)', 'Col Attempted', 'Conflict Check', 'Action', 'Return Count'],
      rows: [
        ['0', '0', 'None', 'Place Q(0,0), recurse to row 1', 'Pending'],
        ['1', '0', 'Col 0 conflict', 'Prune immediately', '0'],
        ['1', '1', 'Diag (0-0=0, 1-1=0) conflict', 'Prune immediately', '0'],
        ['1', '2', 'Safe!', 'Place Q(1,2), recurse to row 2', '0 (Dead end)'],
        ['Backtrack to 1', '3', 'Safe!', 'Place Q(1,3), recurse to row 2', '1 solution found']
      ]
    },
    complexities: {
      best: 'O(N) Linear recursion',
      avg: 'O(2^N) Subsets / O(N!) Permutations',
      worst: 'O(N!) N-Queens Branching',
      space: 'O(N) Auxiliary Call Stack'
    },
    pitfalls: [
      'Forgetting to create deep copy: results.add(current) adds reference to mutable list; upon backtracking, all entries become empty! Always do results.add(new ArrayList<>(current)).',
      'Forgetting to un-choose: Failing to remove the last added element leaves dirty state for sibling recursion calls.',
      'Missing base case return: Causes infinite recursive loops terminating in StackOverflowError.'
    ],
    exam: {
      twoMark: {
        q: 'What is state space tree pruning in backtracking?',
        a: 'Pruning is the process of applying bounding functions (constraints) to prematurely terminate the exploration of a subtree that cannot lead to a feasible or optimal solution, dramatically reducing computational complexity.'
      },
      fiveMark: {
        q: 'Compare Backtracking with Branch and Bound and Dynamic Programming.',
        a: 'Backtracking uses Depth-First Search (DFS) to explore all potential combinatorial candidates, undoing state upon failure. Branch and Bound uses Breadth-First Search (BFS) with priority queues to solve optimization problems by bounding costs. Dynamic Programming solves overlapping subproblems with optimal substructure by caching results in tables without recomputation.'
      },
      tenMark: {
        q: 'Formulate the N-Queens problem. Write a complete backtracking algorithm in Java and analyze its time complexity.',
        a: 'The N-Queens problem requires placing N non-attacking queens on an N×N chessboard (no two queens share the same row, column, or diagonal). We place one queen per row. For row r and col c: Column conflict checked via boolean[N]; major diagonal (\\) has constant (r - c + N); minor diagonal (/) has constant (r + c). Algorithm tries all valid cols for row r, marks arrays, calls r+1, and unmarks upon return. Time complexity is bounded by O(N!) because the first queen has N choices, second has N-2, third N-4, etc. Auxiliary Space is O(N) for recursion stack and lookup boolean arrays.'
      }
    },
    interview: {
      q1: 'How do you handle duplicates when generating subsets from an array with duplicate numbers (Subsets II)?',
      a1: 'Sort the array first. In the loop, skip duplicates at the same tree depth: if (i > start && nums[i] == nums[i - 1]) continue. This guarantees that duplicate elements are only considered in sequential depths, eliminating identical duplicate subsets.'
    ,
      q2: 'What is the time complexity of solving a 9x9 Sudoku using backtracking?',
      a2: 'In the worst case, each empty cell has up to 9 possibilities, giving O(9^(number of blank cells)). In practice, Sudoku constraints prune >99.99% of branches, executing in under 5 milliseconds on modern CPUs.'
    },
    revision: [
      'Universal backtracking pattern: Choose -> Recurse -> Un-choose (Restore).',
      'Always add a deep copy: results.add(new ArrayList<>(current)).',
      'Handle duplicates by sorting and skipping: if (i > start && arr[i] == arr[i-1]) continue.',
      'N-Queens diagonals: Major = row - col + N, Minor = row + col.'
    ]
  },
  {
    partNumber: '9',
    id: 'part-9',
    title: 'Searching Algorithms: Binary Search & Binary Search on Answer',
    badgeClass: 'badge-success',
    badgeText: 'Divide & Conquer Search',
    definition: 'Binary Search is an optimal logarithmic searching technique applicable to monotonic search spaces. Binary Search on Answer extends this paradigm to optimization problems by turning "find the optimal value" into "is value X feasible?" via a monotonic predicate check.',
    whyNeeded: 'Reduces search time from O(N) linear scan to O(log N). For N = 10^18, binary search finds the target in only ~60 operations, transforming intractable problems into instantaneous lookups.',
    terminology: 'Monotonicity (order-preserving property f(x) <= f(x+1)), Lower Bound (first index >= target), Upper Bound (first index > target), Invariant ([left, right] search boundaries), Predicate Function (boolean feasible(mid)).',
    asciiTitle: 'BINARY SEARCH HALVING & MONOTONIC PREDICATE FEASIBILITY',
    asciiArt: `
  Classic Binary Search on Sorted Array:
    Array:   [ 2,  5,  8, 12, 16, 23, 38, 56, 72, 91 ]
    Search: Target = 23
    Step 1: low = 0, high = 9 -> mid = (0 + 9)/2 = 4 (Val 16)
            16 < 23 -> Discard left half! low = mid + 1 = 5
    Step 2: low = 5, high = 9 -> mid = (5 + 9)/2 = 7 (Val 56)
            56 > 23 -> Discard right half! high = mid - 1 = 6
    Step 3: low = 5, high = 6 -> mid = 5 (Val 23) -> Found at index 5!

  Binary Search on Answer (Monotonic Predicate Function):
    Can we ship all packages within D days with capacity C?
    Capacity C:   ... 10   11   12   13   14   15   16 ...
    feasible(C):      F    F    F    T    T    T    T
                                     ▲
                           Optimal Minimum Capacity!`,
    operations: {
      before: `
Search in Rotated Sorted Array: [ 4, 5, 6, 7, 0, 1, 2 ], Target = 0
  left = 0 (Val 4), right = 6 (Val 2)
  mid = 3 (Val 7)`,
      beforeDesc: 'Before step: Array is rotated at pivot; at least one half is guaranteed to be strictly sorted.',
      after: `
Identify Sorted Half:
  nums[left] <= nums[mid] (4 <= 7) -> Left half [4..7] is SORTED!
  Is target (0) inside [4..7]? No (0 < 4).
  Therefore, target MUST lie in right half!
  Set left = mid + 1 = 4. Search space halved in O(log N)!`,
      afterDesc: 'After step: Subproblem reduced by half by checking boundary of the sorted partition.'
    },
    pseudocode: `// Binary Search on Answer Template: Minimum Feasible Capacity
function minFeasibleCapacity(low, high):
    ans = high
    while low <= high:
        mid = low + (high - low) / 2
        if isValid(mid): // Monotonic check
            ans = mid    // Record feasible answer
            high = mid - 1 // Try smaller value
        else:
            low = mid + 1  // Must increase capacity
    return ans`,
    javaCode: `public class BinarySearchMastery {
    // 1. Search in Rotated Sorted Array (LeetCode 33) - O(log N)
    public int searchRotated(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;

            // Check if left half is sorted
            if (nums[left] <= nums[mid]) {
                if (target >= nums[left] && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else { // Right half is sorted
                if (target > nums[mid] && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        return -1;
    }

    // 2. Capacity To Ship Packages Within D Days (LeetCode 1011 - BS on Answer)
    public int shipWithinDays(int[] weights, int days) {
        int left = 0, right = 0;
        for (int w : weights) {
            left = Math.max(left, w); // Min capacity must be at least max single weight
            right += w;              // Max capacity is sum of all weights
        }

        int result = right;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (canShip(weights, days, mid)) {
                result = mid;       // Feasible, attempt smaller capacity
                right = mid - 1;
            } else {
                left = mid + 1;     // Infeasible, increase capacity
            }
        }
        return result;
    }

    private boolean canShip(int[] weights, int days, int capacity) {
        int daysNeeded = 1, currentLoad = 0;
        for (int w : weights) {
            if (currentLoad + w > capacity) {
                daysNeeded++;
                currentLoad = 0;
            }
            currentLoad += w;
        }
        return daysNeeded <= days;
    }
}`,
    dryRun: {
      headers: ['Iteration', 'Left', 'Right', 'Mid Capacity', 'canShip(mid)?', 'Next Action'],
      rows: [
        ['1', '10 (Max)', '55 (Sum)', '32', 'Yes (2 days <= 5)', 'res = 32, right = 31'],
        ['2', '10', '31', '20', 'Yes (3 days <= 5)', 'res = 20, right = 19'],
        ['3', '10', '19', '14', 'No (6 days > 5)', 'left = mid + 1 = 15'],
        ['4', '15', '19', '17', 'Yes (4 days <= 5)', 'res = 17, right = 16'],
        ['5', '15', '16', '15', 'Yes (5 days <= 5)', 'res = 15, right = 14 (Terminates)']
      ]
    },
    complexities: {
      best: 'O(1) Target at initial mid',
      avg: 'O(log N) Classic BS',
      worst: 'O(log(Sum) * N) BS on Answer',
      space: 'O(1) Auxiliary Space'
    },
    pitfalls: [
      'Integer overflow bug: Writing mid = (left + right) / 2 overflows 32-bit signed integer when left + right > 2^31 - 1. Always use mid = left + (right - left) / 2.',
      'Infinite while loop on boundary updates: If you write left = mid instead of left = mid + 1 with while (left < right), the loop can spin endlessly when right - left == 1.',
      'Applying binary search on unsorted data without monotonicity: Always establish a monotonic invariant before attempting binary search.'
    ],
    exam: {
      twoMark: {
        q: 'What is the precondition required to apply Binary Search on an array?',
        a: 'The array must be sorted in monotonic order (either non-decreasing or non-increasing), or the problem domain must exhibit a monotonic boolean predicate function (False followed by True).'
      },
      fiveMark: {
        q: 'Explain the difference between Lower Bound and Upper Bound binary search with an example.',
        a: 'Lower Bound finds the first index where arr[i] >= target. Upper Bound finds the first index where arr[i] > target. For arr = [1, 2, 4, 4, 4, 6, 7] and target = 4: Lower Bound returns index 2 (first 4); Upper Bound returns index 5 (value 6). Number of occurrences = Upper Bound - Lower Bound = 5 - 2 = 3.'
      },
      tenMark: {
        q: 'Detail the Binary Search on Answer paradigm. Formulate and solve the "Aggressive Cows" / "Book Allocation" problem with complexity analysis.',
        a: 'BS on Answer applies when finding the optimal value X (minimized maximum or maximized minimum) across an answer range [low, high] where a monotonic predicate function isValid(X) holds. In Aggressive Cows: We want to place C cows in N stalls such that the minimum distance between any two cows is maximized. Search range: low = 1, high = max(stall) - min(stall). For a candidate distance mid: greedily place cows from left to right if stall[i] - stall[last] >= mid. If we can place >= C cows, distance mid is feasible; record mid and search right (low = mid + 1). If not, search left (high = mid - 1). Time Complexity: O(N log(high - low)) where check function is O(N). Auxiliary Space is O(1).'
      }
    },
    interview: {
      q1: 'How do you find the peak element in an unsorted array where arr[i] != arr[i+1] in O(log N)?',
      a1: 'Use binary search. Compute mid. If arr[mid] < arr[mid + 1], an increasing slope exists, guaranteeing that a peak lies to the right (left = mid + 1). Otherwise, a decreasing slope or peak is at mid, so a peak lies to the left or at mid (right = mid). Terminates when left == right.'
    ,
      q2: 'How do you find the square root of an integer N using binary search without using Math.sqrt()?',
      a2: 'Search range [1, N]. Compute mid = left + (right - left) / 2. To avoid overflow, compare mid with N / mid. If mid <= N / mid, record mid as potential ans and search right (left = mid + 1). Else search left (right = mid - 1). Runs in O(log N) time and O(1) space.'
    },
    revision: [
      'Always compute mid safely: mid = left + (right - left) / 2.',
      'Search in rotated sorted array: one half is always strictly sorted; check boundaries.',
      'BS on Answer turns optimization into monotonic boolean feasibility check.',
      'Aggressive Cows & Book Allocation take O(N log(Max - Min)) time.'
    ]
  },
  {
    partNumber: '10',
    id: 'part-10',
    title: 'Sorting Algorithms: Merge, Quick, Heap & Counting Sort',
    badgeClass: 'badge-info',
    badgeText: 'Ordering Foundations',
    definition: 'Sorting algorithms arrange elements of a dataset into a specified order (ascending or descending). Comparison-based sorts possess a theoretical lower bound of Ω(N log N), while non-comparison sorts (Counting, Radix) achieve linear O(N + K) time by leveraging value range constraints.',
    whyNeeded: 'Unlocks efficient downstream algorithms (Binary Search, Two Pointers, Greedy intervals, Kruskal\'s MST) and facilitates database index lookups and duplicate elimination.',
    terminology: 'Stability (preserves relative order of equal keys), In-Place (requires O(1) auxiliary memory beyond the original array), Divide & Conquer (partitioning problem into smaller independent subproblems), Comparison Lower Bound (proven via decision trees: height >= log2(N!) = Ω(N log N)).',
    asciiTitle: 'SORTING ALGORITHM TAXONOMY & QUICK SORT PARTITION',
    asciiArt: `
  Lomuto Partition Scheme for QuickSort:
    Pivot = arr[high] = 4
    Array:   [ 2,  8,  7,  1,  3,  5,  6,  4 ]
               ▲                       ▲   ▲
               i                      j   pivot
    Scan j from low to high-1:
      If arr[j] < pivot: i++; swap(arr[i], arr[j])
    Finally: swap(arr[i+1], arr[high]) -> Pivot placed at its EXACT sorted position!

  Algorithm Complexity & Characteristic Matrix:
  ┌──────────────┬────────────┬────────────┬────────────┬─────────────┬───────────┐
  │ Algorithm    │ Best Time  │ Avg Time   │ Worst Time │ Aux Space   │ Stable?   │
  ├──────────────┼────────────┼────────────┼────────────┼─────────────┼───────────┤
  │ Merge Sort   │ O(N log N) │ O(N log N) │ O(N log N) │ O(N)        │ YES       │
  │ Quick Sort   │ O(N log N) │ O(N log N) │ O(N^2)     │ O(log N)    │ NO        │
  │ Heap Sort    │ O(N log N) │ O(N log N) │ O(N log N) │ O(1)        │ NO        │
  │ Insertion    │ O(N)       │ O(N^2)     │ O(N^2)     │ O(1)        │ YES       │
  │ Counting     │ O(N + K)   │ O(N + K)   │ O(N + K)   │ O(K)        │ YES       │
  └──────────────┴────────────┴────────────┴────────────┴─────────────┴───────────┘`,
    operations: {
      before: `
Merge Step in Merge Sort:
  Left Subarray:  [ 2, 5, 8 ] (Sorted)
  Right Subarray: [ 1, 3, 9 ] (Sorted)
  i = 0, j = 0, k = 0`,
      beforeDesc: 'Before merge: Two divided halves are independently sorted.',
      after: `
After Two-Pointer Merge into Temp Array:
  Compare arr[i] vs arr[j]:
  1 < 2 -> Take 1; 2 < 3 -> Take 2; 3 < 5 -> Take 3...
  Merged Array: [ 1, 2, 3, 5, 8, 9 ]
  Time: O(N), Auxiliary Space: O(N)`,
      afterDesc: 'After merge: Both halves combined into unified sorted order preserving stability.'
    },
    pseudocode: `// Merge Sort Implementation
function mergeSort(arr, left, right):
    if left < right:
        mid = left + (right - left) / 2
        mergeSort(arr, left, mid)
        mergeSort(arr, mid + 1, right)
        merge(arr, left, mid, right)`,
    javaCode: `public class SortingMastery {
    // 1. Merge Sort - Guaranteed O(N log N) Stable
    public static void mergeSort(int[] arr, int left, int right) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }

    private static void merge(int[] arr, int left, int mid, int right) {
        int n1 = mid - left + 1, n2 = right - mid;
        int[] L = new int[n1], R = new int[n2];

        for (int i = 0; i < n1; i++) L[i] = arr[left + i];
        for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

        int i = 0, j = 0, k = left;
        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) arr[k++] = L[i++]; // '<=' ensures STABILITY
            else arr[k++] = R[j++];
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
    }

    // 2. In-Place QuickSort with Randomized Pivot
    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = randomizedPartition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }

    private static int randomizedPartition(int[] arr, int low, int high) {
        int randIdx = low + (int)(Math.random() * (high - low + 1));
        swap(arr, randIdx, high);
        int pivot = arr[high], i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                swap(arr, i, j);
            }
        }
        swap(arr, i + 1, high);
        return i + 1;
    }

    private static void swap(int[] arr, int i, int j) {
        int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
}`,
    dryRun: {
      headers: ['Level', 'Subarray Range', 'Left Array', 'Right Array', 'Merged Result'],
      rows: [
        ['Level 3', '[0..1]', '[ 38 ]', '[ 27 ]', '[ 27, 38 ]'],
        ['Level 3', '[2..3]', '[ 43 ]', '[ 3 ]', '[ 3, 43 ]'],
        ['Level 2', '[0..3]', '[ 27, 38 ]', '[ 3, 43 ]', '[ 3, 27, 38, 43 ]'],
        ['Level 2', '[4..5]', '[ 9 ]', '[ 82 ]', '[ 9, 82 ]'],
        ['Level 1', '[0..6] (Final)', '[ 3, 27, 38, 43 ]', '[ 9, 10, 82 ]', '[ 3, 9, 10, 27, 38, 43, 82 ]']
      ]
    },
    complexities: {
      best: 'O(N) Insertion/Counting',
      avg: 'O(N log N) Merge/Quick',
      worst: 'O(N^2) Unbalanced Quick',
      space: 'O(N) Merge / O(1) Heap'
    },
    pitfalls: [
      'QuickSort worst-case on already sorted arrays: Choosing arr[high] deterministically causes O(N^2) recursion depth. Always pick randomized pivots or median-of-three.',
      'Counting Sort memory explosion: If max value K = 10^9, allocating int[K] causes OutOfMemoryError. Only use Counting Sort when range K <= 10^6.',
      'Breaking stability in Merge Sort: Using L[i] < R[j] instead of L[i] <= R[j] makes Merge Sort unstable.'
    ],
    exam: {
      twoMark: {
        q: 'Why can no comparison-based sorting algorithm run faster than Ω(N log N)?',
        a: 'Any comparison sort can be modeled as a decision tree with N! leaf outcomes (all permutations). A binary tree with L leaves has minimum height h >= log2(N!). By Stirling\'s approximation, log2(N!) = Ω(N log N). Hence worst-case requires at least Ω(N log N) comparisons.'
      },
      fiveMark: {
        q: 'Trace QuickSort partition on array [35, 12, 45, 23, 67, 18, 50] with 50 as pivot.',
        a: 'Array: [35, 12, 45, 23, 67, 18, 50], pivot = 50. Index i = -1. j=0 (35 < 50): i=0, swap(arr[0], arr[0]). j=1 (12 < 50): i=1, swap(arr[1], arr[1]). j=2 (45 < 50): i=2, swap(arr[2], arr[2]). j=3 (23 < 50): i=3, swap(arr[3], arr[3]). j=4 (67 >= 50): no swap. j=5 (18 < 50): i=4, swap(arr[4], arr[5]) -> 18 and 67 swapped. Finally swap arr[i+1=5] with pivot: arr = [35, 12, 45, 23, 18, 50, 67]. Pivot 50 is placed at index 5.'
      },
      tenMark: {
        q: 'Derive the time recurrence relation for Merge Sort using the Master Theorem. Explain why Arrays.sort() in Java uses Dual-Pivot Quicksort for primitives and Timsort for objects.',
        a: 'Merge sort recurrence: T(N) = 2T(N/2) + O(N). Here a=2, b=2, d=1. log_b(a) = log_2(2) = 1 = d. By Master Theorem Case 2, T(N) = Θ(N log N). In Java, Arrays.sort(int[]) uses Dual-Pivot Quicksort because primitives have no concept of stability, and QuickSort is cache-friendly, highly localized, and requires no auxiliary heap allocation. For Objects, Arrays.sort(Object[]) uses Timsort (adaptive hybrid of Merge Sort & Insertion Sort) because object sorting MUST be stable (preserving previous sort keys) and takes advantage of existing natural runs in real-world data in O(N) best-case time.'
      }
    },
    interview: {
      q1: 'What is QuickSelect and how does it find the K-th smallest element in O(N) average time?',
      a1: 'QuickSelect runs QuickSort\'s partition. If pivot index pi == k - 1, it returns arr[pi]. If pi > k - 1, it recurses only into the left partition; else only into the right. Recurrence T(N) = T(N/2) + O(N) = O(N + N/2 + N/4 + ...) = O(2N) = O(N) average time.'
    ,
      q2: 'What is an Inversion Count and how can it be calculated in O(N log N) using Merge Sort?',
      a2: 'An inversion is a pair (i, j) such that i < j and arr[i] > arr[j]. During the merge step of Merge Sort, when arr[mid + 1 + j] < arr[left + i], all remaining elements from left + i to mid are strictly greater, contributing (mid - left - i + 1) inversions in O(1). Total inversions accumulated in O(N log N).'
    },
    revision: [
      'Comparison sort lower bound is Ω(N log N).',
      'Merge Sort is always O(N log N) and stable, but requires O(N) extra space.',
      'QuickSort is in-place O(N log N) average, but O(N^2) worst without random pivot.',
      'Java: Primitives use Dual-Pivot Quicksort; Objects use stable Timsort.'
    ]
  },
  {
    partNumber: '11',
    id: 'part-11',
    title: 'Hashing, Hash Tables & Collision Resolution Strategies',
    badgeClass: 'badge-purple',
    badgeText: 'Key-Value Mapping',
    definition: 'Hashing maps keys of arbitrary size to fixed-size integer indices via a deterministic mathematical hash function. Hash tables achieve expected O(1) lookup, insertion, and deletion by resolving hash collisions through Separate Chaining (linked lists / red-black trees) or Open Addressing (probing).',
    whyNeeded: 'Serves as the principal data structure for instant O(1) lookups, caching engines (Redis, Memcached), deduplication, frequency counting, and symbol tables in compilers.',
    terminology: 'Hash Function (deterministic mapping), Load Factor (α = N / M ratio of keys to buckets), Separate Chaining (bucket heads to linked lists), Open Addressing (Linear Probing h(k, i) = (h(k) + i) % M, Quadratic, Double Hashing), Tombstones (markers for deleted slots in open addressing).',
    asciiTitle: 'HASH TABLE INTERNAL BUCKETS & COLLISION RESOLUTION',
    asciiArt: `
  HashMap Bucket Array (Capacity M = 8):
  Bucket Index:
    [ 0 ] ──> null
    [ 1 ] ──> [ Key: "Alice", Val: 95 ] ──> [ Key: "Eve", Val: 88 ] (Chaining)
    [ 2 ] ──> null
    [ 3 ] ──> [ Key: "Bob", Val: 74 ]
    ...
  Java 8 Treeification:
    When a bucket chain length >= 8 and table capacity >= 64,
    the linked list transforms into a Red-Black Tree, reducing
    worst-case lookup from O(N) to O(log N)!

  Open Addressing (Linear Probing with Tombstones):
    Insert Key X (h(X) = 3):
    Slot 3 occupied -> Probe 4 -> Occupied -> Probe 5 (Empty) -> Place X at 5!
    Deletion: Replace with TOMBSTONE (dummy) so probe chain is not broken!`,
    operations: {
      before: `
Two Sum Problem via Brute Force vs Hash Map:
  Array: [ 2, 7, 11, 15 ], Target = 9
  Naive Nested Loops: Check every pair (i, j) -> O(N^2)`,
      beforeDesc: 'Before hashing: Finding complement (Target - num) requires scanning remaining elements in O(N).',
      after: `
Hash Map 1-Pass Lookup:
  i = 0 (Val 2): Complement 9 - 2 = 7. Map: { 2: 0 }
  i = 1 (Val 7): Complement 9 - 7 = 2. Found in Map at index 0!
  Return indices [ 0, 1 ] in O(N) Time and O(N) Space!`,
      afterDesc: 'After hashing: Instant O(1) expected complement lookup eliminates nested iteration.'
    },
    pseudocode: `// HashMap Separate Chaining Insert
function put(key, value):
    index = hash(key) % capacity
    curr = bucket[index]
    while curr != null:
        if curr.key.equals(key):
            curr.value = value // Update existing key
            return
        curr = curr.next
    newNode = Node(key, value, next = bucket[index])
    bucket[index] = newNode
    size++
    if size / capacity > LOAD_FACTOR:
        rehash(capacity * 2)`,
    javaCode: `import java.util.HashMap;
import java.util.Map;

public class HashingMastery {
    // 1. Two Sum in O(N) Time and O(N) Space (LeetCode 1)
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[]{map.get(complement), i};
            }
            map.put(nums[i], i);
        }
        return new int[]{-1, -1};
    }

    // 2. Subarray Sum Equals K (LeetCode 560 - Prefix Sum + HashMap)
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixMap = new HashMap<>();
        prefixMap.put(0, 1); // Base case: 0 sum seen once
        int currentSum = 0, count = 0;

        for (int num : nums) {
            currentSum += num;
            if (prefixMap.containsKey(currentSum - k)) {
                count += prefixMap.get(currentSum - k);
            }
            prefixMap.put(currentSum, prefixMap.getOrDefault(currentSum, 0) + 1);
        }
        return count;
    }
}`,
    dryRun: {
      headers: ['Index i', 'num', 'currentSum', 'Looking for (Sum - K)', 'Found in Map?', 'Total Count'],
      rows: [
        ['0', '1', '1', '1 - 2 = -1', 'No', '0'],
        ['1', '1', '2', '2 - 2 = 0', 'Yes (count=1 for sum 0)', '1'],
        ['2', '1', '3', '3 - 2 = 1', 'Yes (count=1 for sum 1)', '2']
      ]
    },
    complexities: {
      best: 'O(1) Get / Put',
      avg: 'O(1) Expected Time',
      worst: 'O(N) Collision Degeneration (O(log N) in Java 8)',
      space: 'O(N) Auxiliary Space'
    },
    pitfalls: [
      'Overriding equals() without hashCode(): If two objects are equal according to equals(), they MUST have the same hashCode(). Violating this causes map.get() to return null for identical keys.',
      'Mutating a key after insertion: Modifying an object\'s fields used in hashCode() changes its hash bucket, causing it to become permanently unretrievable in the map.',
      'Assuming HashMap maintains order: HashMap has NO iteration ordering guarantee. Use LinkedHashMap for insertion order, or TreeMap for sorted key order.'
    ],
    exam: {
      twoMark: {
        q: 'What is a collision in a hash table and why is it theoretically unavoidable?',
        a: 'A collision occurs when two distinct keys k1 != k2 produce the same hash bucket index h(k1) == h(k2). It is unavoidable due to the Pigeonhole Principle: the set of possible keys is infinite while the table size is finite.'
      },
      fiveMark: {
        q: 'Differentiate between Separate Chaining and Open Addressing with linear probing.',
        a: 'Separate Chaining stores colliding elements in an auxiliary linked list (or balanced tree) outside the primary array table; table never runs out of space, and deletion is straightforward. Open Addressing stores all elements directly within the primary array slots; upon collision, it probes alternate slots ((h(k) + i) % M). Requires load factor < 1.0, suffers from primary clustering, and requires tombstones for deletion.'
      },
      tenMark: {
        q: 'Explain the internal architecture of java.util.HashMap in Java 8. Detail bucket indexing, load factor, resizing (rehashing), and treeification.',
        a: 'Java 8 HashMap uses an array of Node<K,V>[] buckets. Index calculation: hash = (key.hashCode()) ^ (hash >>> 16) (XOR shift spreads entropy into low bits), and index = hash & (capacity - 1) (fast bitwise modulo when capacity is power of 2). Default capacity is 16, default load factor is 0.75. When size > capacity * load_factor, table doubles and rehashes elements without recalculating modulo. Treeification: If a bucket\'s chain exceeds 8 nodes and total capacity >= 64, the chain is converted into a Red-Black Tree (TreeNode<K,V>), improving worst-case search from O(N) to O(log N). If node count falls below 6 during resize, it un-treeifies back to a linked list.'
      }
    },
    interview: {
      q1: 'How does ConcurrentHashMap achieve thread-safety without locking the entire map like Hashtable?',
      a1: 'Java 8 ConcurrentHashMap eliminates table-level locking. It uses Compare-And-Swap (CAS) atomic operations for empty bucket insertions and fine-grained synchronized blocks on the head node of individual buckets only. Reads (get) are completely lock-free via volatile value pointers.'
    ,
      q2: 'How do you design an LRU Cache with O(1) get and put in Java?',
      a2: 'Combine a HashMap<K, Node> with a Doubly Linked List having dummy head and dummy tail. map.get(k) finds the node in O(1) and moves it to head. put(k, v) adds or updates node at head. If capacity is exceeded, remove the node before dummy tail (LRU) from both list and map in O(1).'
    },
    revision: [
      'HashMap operations are expected O(1) average time.',
      'Java 8 treeifies chains of length >= 8 into Red-Black trees (O(log N)).',
      'Always override hashCode() whenever you override equals().',
      'Prefix Sum + HashMap resolves subarray sum problems in O(N).'
    ]
  }
];

module.exports = { parts6to11 };
