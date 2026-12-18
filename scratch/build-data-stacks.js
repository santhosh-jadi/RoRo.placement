// ==========================================================================
// Generator: js/data-stacks.js (13 Stack & Queue Questions from PDF)
// ==========================================================================

const fs = require('fs');
const path = require('path');

const STACK_PROBLEMS = [
  {
    id: "sq_1",
    section: "stack-queue",
    order: 1,
    title: "Implement stack using array and linked list",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Data Structure Design", "LIFO Mechanism"],
    companies: ["Amazon", "TCS", "Infosys", "Cognizant"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/implement-stack-using-array/1",
    videoUrl: "https://www.youtube.com/embed/sFVxsglODoo",
    visualizationType: "stack",
    description: "Design and implement a Stack data structure with push, pop, top/peek, and isEmpty operations using: (A) A fixed or dynamic array, and (B) A singly linked list.",
    examples: [
      { input: "push(10), push(20), pop(), top()", output: "pop() -> 20, top() -> 10" }
    ],
    bruteForce: {
      intuition: "Insert at index 0 of an array, requiring O(N) shifts on every push.",
      timeComplexity: "O(N) push, O(N) pop",
      spaceComplexity: "O(N)",
      explanation: "Suboptimal index management."
    },
    optimized: {
      intuition: "Array: keep `topIndex = -1`; push increments topIndex; pop decrements topIndex in O(1). Linked List: push at head (newNode.next = head; head = newNode); pop from head in O(1).",
      timeComplexity: "O(1) all operations",
      spaceComplexity: "O(N)",
      explanation: "LIFO guarantees strict O(1) push, pop, and top at the head/boundary."
    },
    solutions: {
      cpp: `class MyStack {
    int topIdx;
    int arr[1000];
public:
    MyStack() { topIdx = -1; }
    void push(int x) { arr[++topIdx] = x; }
    int pop() { return topIdx == -1 ? -1 : arr[topIdx--]; }
    int top() { return topIdx == -1 ? -1 : arr[topIdx]; }
    bool isEmpty() { return topIdx == -1; }
};`,
      java: `public class MyStack {
    private int[] arr;
    private int top;
    public MyStack() { arr = new int[1000]; top = -1; }
    public void push(int x) { arr[++top] = x; }
    public int pop() { return top == -1 ? -1 : arr[top--]; }
    public int top() { return top == -1 ? -1 : arr[top]; }
    public boolean isEmpty() { return top == -1; }
}`,
      python: `class MyStack:
    def __init__(self):
        self.stack = []
    def push(self, x: int) -> None:
        self.stack.append(x)
    def pop(self) -> int:
        return self.stack.pop() if self.stack else -1
    def top(self) -> int:
        return self.stack[-1] if self.stack else -1
    def isEmpty(self) -> bool:
        return len(self.stack) == 0`,
      javascript: `class MyStack {
    constructor() { this.stack = []; }
    push(x) { this.stack.push(x); }
    pop() { return this.stack.length === 0 ? -1 : this.stack.pop(); }
    top() { return this.stack.length === 0 ? -1 : this.stack[this.stack.length - 1]; }
    isEmpty() { return this.stack.length === 0; }
}`
    },
    notes: "In Java, preferred real-world implementation is `java.util.ArrayDeque` instead of `java.util.Stack`."
  },
  {
    id: "sq_2",
    section: "stack-queue",
    order: 2,
    title: "Implement queue using array and linked list",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Data Structure Design", "FIFO Mechanism"],
    companies: ["Amazon", "Microsoft", "Wipro", "TCS"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/implement-queue-using-array/1",
    videoUrl: "https://www.youtube.com/embed/okr-XE8yTO8",
    visualizationType: "stack",
    description: "Design and implement a Queue data structure with enqueue (push), dequeue (pop), front, and isEmpty operations using: (A) Circular array with front and rear pointers, and (B) Singly linked list with head and tail pointers.",
    examples: [
      { input: "enqueue(10), enqueue(20), dequeue(), front()", output: "dequeue() -> 10, front() -> 20" }
    ],
    bruteForce: {
      intuition: "Shift all elements left by 1 position on every dequeue.",
      timeComplexity: "O(N) dequeue",
      spaceComplexity: "O(N)",
      explanation: "Array shifting degrades dequeue to linear time."
    },
    optimized: {
      intuition: "Circular array: rear = (rear + 1) % cap, front = (front + 1) % cap. Linked List: enqueue at tail, dequeue at head in strict O(1).",
      timeComplexity: "O(1) all operations",
      spaceComplexity: "O(N)",
      explanation: "Eliminates all shifting."
    },
    solutions: {
      cpp: `class MyQueue {
    int arr[1000], frontIdx, rearIdx, count;
public:
    MyQueue() { frontIdx = 0; rearIdx = 0; count = 0; }
    void enqueue(int x) { arr[rearIdx++ % 1000] = x; count++; }
    int dequeue() { return count == 0 ? -1 : (count--, arr[frontIdx++ % 1000]); }
    int front() { return count == 0 ? -1 : arr[frontIdx % 1000]; }
    bool isEmpty() { return count == 0; }
};`,
      java: `public class MyQueue {
    private int[] arr;
    private int front, rear, count;
    public MyQueue() { arr = new int[1000]; front = 0; rear = 0; count = 0; }
    public void enqueue(int x) { arr[rear++ % 1000] = x; count++; }
    public int dequeue() { return count == 0 ? -1 : (count-- > 0 ? arr[front++ % 1000] : -1); }
    public int front() { return count == 0 ? -1 : arr[front % 1000]; }
    public boolean isEmpty() { return count == 0; }
}`,
      python: `class MyQueue:
    def __init__(self):
        self.q = collections.deque()
    def enqueue(self, x: int) -> None:
        self.q.append(x)
    def dequeue(self) -> int:
        return self.q.popleft() if self.q else -1
    def front(self) -> int:
        return self.q[0] if self.q else -1
    def isEmpty(self) -> bool:
        return len(self.q) == 0`,
      javascript: `class MyQueue {
    constructor() { this.items = []; this.head = 0; }
    enqueue(x) { this.items.push(x); }
    dequeue() { return this.head >= this.items.length ? -1 : this.items[this.head++]; }
    front() { return this.head >= this.items.length ? -1 : this.items[this.head]; }
    isEmpty() { return this.head >= this.items.length; }
}`
    },
    notes: "Linked list implementation requires maintaining both `head` and `tail` pointers."
  },
  {
    id: "sq_3",
    section: "stack-queue",
    order: 3,
    title: "Implement stack using queues",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Simulation", "Queue Rotation"],
    companies: ["Bloomberg", "Amazon", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/implement-stack-using-queues/",
    videoUrl: "https://www.youtube.com/embed/rW4vm0-DLYc",
    visualizationType: "stack",
    description: "Implement a last-in-first-out (LIFO) stack using only two queues (or a single queue). The implemented stack should support push, pop, top, and empty.",
    examples: [
      { input: "push(1), push(2), top(), pop(), empty()", output: "top() -> 2, pop() -> 2, empty() -> false" }
    ],
    bruteForce: {
      intuition: "Using two queues, transferring elements back and forth on every pop.",
      timeComplexity: "O(N) pop",
      spaceComplexity: "O(N)",
      explanation: "Transfers elements repeatedly."
    },
    optimized: {
      intuition: "Using a single Queue: on push(x), add x to queue, then rotate previous (size - 1) elements by dequeueing and re-enqueueing them behind x.",
      timeComplexity: "O(N) push, O(1) pop, top, empty",
      spaceComplexity: "O(N)",
      explanation: "Maintains top of stack directly at the front of the queue."
    },
    solutions: {
      cpp: `class MyStack {
    queue<int> q;
public:
    void push(int x) {
        q.push(x);
        for (int i = 0; i < (int)q.size() - 1; i++) {
            q.push(q.front()); q.pop();
        }
    }
    int pop() { int v = q.front(); q.pop(); return v; }
    int top() { return q.front(); }
    bool empty() { return q.empty(); }
};`,
      java: `public class MyStack {
    private Queue<Integer> q = new LinkedList<>();
    public void push(int x) {
        q.offer(x);
        for (int i = 0; i < q.size() - 1; i++) {
            q.offer(q.poll());
        }
    }
    public int pop() { return q.poll(); }
    public int top() { return q.peek(); }
    public boolean empty() { return q.isEmpty(); }
}`,
      python: `class MyStack:
    def __init__(self):
        self.q = collections.deque()
    def push(self, x: int) -> None:
        self.q.append(x)
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())
    def pop(self) -> int:
        return self.q.popleft()
    def top(self) -> int:
        return self.q[0]
    def empty(self) -> bool:
        return len(self.q) == 0`,
      javascript: `class MyStack {
    constructor() { this.q = []; }
    push(x) {
        this.q.push(x);
        for (let i = 0; i < this.q.length - 1; i++) {
            this.q.push(this.q.shift());
        }
    }
    pop() { return this.q.shift(); }
    top() { return this.q[0]; }
    empty() { return this.q.length === 0; }
}`
    },
    notes: "Rotating (size - 1) elements reverses FIFO order into LIFO order."
  },
  {
    id: "sq_4",
    section: "stack-queue",
    order: 4,
    title: "Implement queue using stacks",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Amortized Analysis", "Two Stacks Transfer"],
    companies: ["Amazon", "Microsoft", "Apple", "Bloomberg"],
    leetcodeUrl: "https://leetcode.com/problems/implement-queue-using-stacks/",
    videoUrl: "https://www.youtube.com/embed/mDnPZIZOmTU",
    visualizationType: "stack",
    description: "Implement a first-in-first-out (FIFO) queue using only two stacks. The implemented queue should support push, pop, peek, and empty with amortized O(1) operations.",
    examples: [
      { input: "push(1), push(2), peek(), pop(), empty()", output: "peek() -> 1, pop() -> 1, empty() -> false" }
    ],
    bruteForce: {
      intuition: "Transfer all elements between inStack and outStack on every single push.",
      timeComplexity: "O(N) push",
      spaceComplexity: "O(N)",
      explanation: "Transfers elements on every push."
    },
    optimized: {
      intuition: "Lazy Transfer: push always into `inStack`. In pop() and peek(), if `outStack` is empty, pour all elements from `inStack` into `outStack`.",
      timeComplexity: "Amortized O(1) for pop and peek; O(1) push",
      spaceComplexity: "O(N)",
      explanation: "Each element is moved between stacks at most twice across its entire lifetime."
    },
    solutions: {
      cpp: `class MyQueue {
    stack<int> inSt, outSt;
public:
    void push(int x) { inSt.push(x); }
    int pop() { peek(); int v = outSt.top(); outSt.pop(); return v; }
    int peek() {
        if (outSt.empty()) {
            while (!inSt.empty()) { outSt.push(inSt.top()); inSt.pop(); }
        }
        return outSt.top();
    }
    bool empty() { return inSt.empty() && outSt.empty(); }
};`,
      java: `public class MyQueue {
    private Deque<Integer> inSt = new ArrayDeque<>();
    private Deque<Integer> outSt = new ArrayDeque<>();
    public void push(int x) { inSt.push(x); }
    public int pop() { peek(); return outSt.pop(); }
    public int peek() {
        if (outSt.isEmpty()) {
            while (!inSt.isEmpty()) outSt.push(inSt.pop());
        }
        return outSt.peek();
    }
    public boolean empty() { return inSt.isEmpty() && outSt.isEmpty(); }
}`,
      python: `class MyQueue:
    def __init__(self):
        self.in_st = []
        self.out_st = []
    def push(self, x: int) -> None:
        self.in_st.append(x)
    def pop(self) -> int:
        self.peek()
        return self.out_st.pop()
    def peek(self) -> int:
        if not self.out_st:
            while self.in_st:
                self.out_st.append(self.in_st.pop())
        return self.out_st[-1]
    def empty(self) -> bool:
        return not self.in_st and not self.out_st`,
      javascript: `class MyQueue {
    constructor() { this.inSt = []; this.outSt = []; }
    push(x) { this.inSt.push(x); }
    pop() { this.peek(); return this.outSt.pop(); }
    peek() {
        if (this.outSt.length === 0) {
            while (this.inSt.length > 0) this.outSt.push(this.inSt.pop());
        }
        return this.outSt[this.outSt.length - 1];
    }
    empty() { return this.inSt.length === 0 && this.outSt.length === 0; }
}`
    },
    notes: "Prime textbook example of Amortized Analysis in technical interviews."
  },
  {
    id: "sq_5",
    section: "stack-queue",
    order: 5,
    title: "Valid parentheses / balanced brackets",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Stack", "Bracket Matching"],
    companies: ["Amazon", "Google", "Facebook", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/",
    videoUrl: "https://www.youtube.com/embed/WTzjTskDFMg",
    visualizationType: "stack",
    description: "Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.",
    examples: [
      { input: 's = "()"', output: "true" },
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" }
    ],
    bruteForce: {
      intuition: "Repeatedly replace '()', '{}', '[]' with empty string until none remain.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      explanation: "String replacement involves repeated string copying."
    },
    optimized: {
      intuition: "Use a Stack: push corresponding closing brackets for every open bracket. For closing brackets, pop and verify equality.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Single pass. If stack is empty when closing bracket arrives or popped bracket does not match, return false. Return stack.isEmpty() at end."
    },
    solutions: {
      cpp: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(') st.push(')');
        else if (c == '{') st.push('}');
        else if (c == '[') st.push(']');
        else {
            if (st.empty() || st.top() != c) return false;
            st.pop();
        }
    }
    return st.empty();
}`,
      java: `public class Solution {
    public boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') st.push(')');
            else if (c == '{') st.push('}');
            else if (c == '[') st.push(']');
            else {
                if (st.isEmpty() || st.pop() != c) return false;
            }
        }
        return st.isEmpty();
    }
}`,
      python: `def isValid(s: str) -> bool:
    st = []
    mapping = {')': '(', '}': '{', ']': '['}
    for c in s:
        if c in mapping:
            if not st or st.pop() != mapping[c]: return False
        else:
            st.append(c)
    return not st`,
      javascript: `function isValid(s) {
    const st = [];
    for (const c of s) {
        if (c === '(') st.push(')');
        else if (c === '{') st.push('}');
        else if (c === '[') st.push(']');
        else {
            if (st.length === 0 || st.pop() !== c) return false;
        }
    }
    return st.length === 0;
}`
    },
    notes: "Pushing closing brackets on open bracket arrival simplifies pop verification into a single equality comparison."
  },
  {
    id: "sq_6",
    section: "stack-queue",
    order: 6,
    title: "Next Greater Element",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Monotonic Stack", "Right-to-Left Traversal"],
    companies: ["Amazon", "Microsoft", "Adobe", "Flipkart"],
    leetcodeUrl: "https://leetcode.com/problems/next-greater-element-i/",
    videoUrl: "https://www.youtube.com/embed/Du881K7Jtk8",
    visualizationType: "stack",
    description: "Given an array `nums`, find the next greater element for each element. The next greater element of an element `x` is the first greater element to its right. If it does not exist, return `-1`.",
    examples: [
      { input: "nums = [4, 5, 2, 25]", output: "[5, 25, 25, -1]" },
      { input: "nums = [13, 7, 6, 12]", output: "[-1, 12, 12, -1]" }
    ],
    bruteForce: {
      intuition: "For each element, iterate through all elements to its right to find the first larger value.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Quadratic worst-case on descending arrays."
    },
    optimized: {
      intuition: "Monotonic Stack (Decreasing): Traverse from right to left. Pop all elements <= current element. Stack top is the NGE. Push current element.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Every element is pushed and popped at most once across the entire traversal."
    },
    solutions: {
      cpp: `vector<int> nextLargerElement(vector<int>& arr) {
    int n = arr.size();
    vector<int> res(n, -1);
    stack<int> st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && st.top() <= arr[i]) st.pop();
        if (!st.empty()) res[i] = st.top();
        st.push(arr[i]);
    }
    return res;
}`,
      java: `public class Solution {
    public int[] nextGreaterElements(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && st.peek() <= nums[i]) st.pop();
            res[i] = st.isEmpty() ? -1 : st.peek();
            st.push(nums[i]);
        }
        return res;
    }
}`,
      python: `def nextGreaterElements(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [-1] * n
    st = []
    for i in range(n - 1, -1, -1):
        while st and st[-1] <= nums[i]:
            st.pop()
        res[i] = st[-1] if st else -1
        st.append(nums[i])
    return res`,
      javascript: `function nextGreaterElements(nums) {
    const n = nums.length;
    const res = new Array(n).fill(-1);
    const st = [];
    for (let i = n - 1; i >= 0; i--) {
        while (st.length > 0 && st[st.length - 1] <= nums[i]) st.pop();
        res[i] = st.length > 0 ? st[st.length - 1] : -1;
        st.push(nums[i]);
    }
    return res;
}`
    },
    notes: "For circular arrays (LeetCode 503), iterate index from `2*n - 1` down to 0 with `nums[i % n]`."
  },
  {
    id: "sq_7",
    section: "stack-queue",
    order: 7,
    title: "Stock Span Problem",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Monotonic Stack", "Index Subtraction"],
    companies: ["Amazon", "Samsung", "Adobe", "Flipkart"],
    leetcodeUrl: "https://leetcode.com/problems/online-stock-span/",
    videoUrl: "https://www.youtube.com/embed/slYh0ZNEqSw",
    visualizationType: "stack",
    description: "Design an algorithm that collects daily price quotes for some stock and returns the span of that stock's price for the current day. The span is the maximum number of consecutive days for which the stock price was less than or equal to today's price.",
    examples: [
      { input: "prices = [100, 80, 60, 70, 60, 75, 85]", output: "[1, 1, 1, 2, 1, 4, 6]" }
    ],
    bruteForce: {
      intuition: "For each day, scan backwards until finding a price strictly greater than today's.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Repeated backwards scans."
    },
    optimized: {
      intuition: "Monotonic Decreasing Stack storing pairs `(price, span)`. When a new price arrives, pop all prices <= current price and accumulate their spans.",
      timeComplexity: "O(N) total / Amortized O(1) per next() call",
      spaceComplexity: "O(N)",
      explanation: "Each price is pushed and popped at most once."
    },
    solutions: {
      cpp: `class StockSpanner {
    stack<pair<int, int>> st; // price, span
public:
    int next(int price) {
        int span = 1;
        while (!st.empty() && st.top().first <= price) {
            span += st.top().second;
            st.pop();
        }
        st.push({price, span});
        return span;
    }
};`,
      java: `public class StockSpanner {
    private Deque<int[]> st = new ArrayDeque<>();
    public int next(int price) {
        int span = 1;
        while (!st.isEmpty() && st.peek()[0] <= price) {
            span += st.pop()[1];
        }
        st.push(new int[]{price, span});
        return span;
    }
}`,
      python: `class StockSpanner:
    def __init__(self):
        self.st = [] # (price, span)
    def next(self, price: int) -> int:
        span = 1
        while self.st and self.st[-1][0] <= price:
            span += self.st.pop()[1]
        self.st.append((price, span))
        return span`,
      javascript: `class StockSpanner {
    constructor() { this.st = []; }
    next(price) {
        let span = 1;
        while (this.st.length > 0 && this.st[this.st.length - 1][0] <= price) {
            span += this.st.pop()[1];
        }
        this.st.push([price, span]);
        return span;
    }
}`
    },
    notes: "Equivalent to finding the Previous Greater Element index and calculating `todayIndex - pgeIndex`."
  },
  {
    id: "sq_8",
    section: "stack-queue",
    order: 8,
    title: "Min Stack",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Stack", "Auxiliary Tracking", "Value Pairing"],
    companies: ["Amazon", "Microsoft", "Bloomberg", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/min-stack/",
    videoUrl: "https://www.youtube.com/embed/qkLl7nAwDPo",
    visualizationType: "stack",
    description: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time O(1).",
    examples: [
      { input: "push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()", output: "getMin() -> -3, top() -> 0, getMin() -> -2" }
    ],
    bruteForce: {
      intuition: "Iterate through stack to find minimum on each getMin() call.",
      timeComplexity: "O(N) getMin",
      spaceComplexity: "O(1)",
      explanation: "Violates constant time requirement."
    },
    optimized: {
      intuition: "Store each element along with the running minimum at that level: `(val, minSoFar)`.",
      timeComplexity: "O(1) all operations",
      spaceComplexity: "O(N)",
      explanation: "On push(x), minSoFar = Math.min(x, st.peek()[1]). getMin() simply returns st.peek()[1] in O(1)."
    },
    solutions: {
      cpp: `class MinStack {
    stack<pair<int, int>> st;
public:
    void push(int val) {
        int m = st.empty() ? val : min(val, st.top().second);
        st.push({val, m});
    }
    void pop() { st.pop(); }
    int top() { return st.top().first; }
    int getMin() { return st.top().second; }
};`,
      java: `public class MinStack {
    private Deque<int[]> st = new ArrayDeque<>();
    public void push(int val) {
        int m = st.isEmpty() ? val : Math.min(val, st.peek()[1]);
        st.push(new int[]{val, m});
    }
    public void pop() { st.pop(); }
    public int top() { return st.peek()[0]; }
    public int getMin() { return st.peek()[1]; }
}`,
      python: `class MinStack:
    def __init__(self):
        self.st = []
    def push(self, val: int) -> None:
        m = val if not self.st else min(val, self.st[-1][1])
        self.st.append((val, m))
    def pop(self) -> None:
        self.st.pop()
    def top(self) -> int:
        return self.st[-1][0]
    def getMin(self) -> int:
        return self.st[-1][1]`,
      javascript: `class MinStack {
    constructor() { this.st = []; }
    push(val) {
        const m = this.st.length === 0 ? val : Math.min(val, this.st[this.st.length - 1][1]);
        this.st.push([val, m]);
    }
    pop() { this.st.pop(); }
    top() { return this.st[this.st.length - 1][0]; }
    getMin() { return this.st[this.st.length - 1][1]; }
}`
    },
    notes: "Can also be implemented with 2 * val - min trick to achieve 1 integer per node."
  },
  {
    id: "sq_9",
    section: "stack-queue",
    order: 9,
    title: "Evaluate postfix expression",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Stack", "Reverse Polish Notation"],
    companies: ["Amazon", "Google", "LinkedIn", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    videoUrl: "https://www.youtube.com/embed/iu0082c4HDE",
    visualizationType: "stack",
    description: "Evaluate the value of an arithmetic expression in Reverse Polish Notation (Postfix). Valid operators are `+`, `-`, `*`, and `/`. Division truncates toward zero.",
    examples: [
      { input: 'tokens = ["2","1","+","3","*"]', output: "9 ((2 + 1) * 3)" },
      { input: 'tokens = ["4","13","5","/","+"]', output: "6 (4 + (13 / 5))" }
    ],
    bruteForce: {
      intuition: "Search for adjacent operator and operands and reduce recursively.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      explanation: "Suboptimal string manipulation."
    },
    optimized: {
      intuition: "Use an operand stack: push numbers. When an operator is found, pop b (right operand), pop a (left operand), evaluate `a op b`, and push result back.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Single pass evaluation."
    },
    solutions: {
      cpp: `int evalRPN(vector<string>& tokens) {
    stack<long long> st;
    for (string& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            if (t == "+") st.push(a + b);
            else if (t == "-") st.push(a - b);
            else if (t == "*") st.push(a * b);
            else st.push(a / b);
        } else {
            st.push(stoll(t));
        }
    }
    return st.top();
}`,
      java: `public class Solution {
    public int evalRPN(String[] tokens) {
        Deque<Integer> st = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+")) st.push(st.pop() + st.pop());
            else if (t.equals("-")) { int b = st.pop(), a = st.pop(); st.push(a - b); }
            else if (t.equals("*")) st.push(st.pop() * st.pop());
            else if (t.equals("/")) { int b = st.pop(), a = st.pop(); st.push(a / b); }
            else st.push(Integer.parseInt(t));
        }
        return st.pop();
    }
}`,
      python: `def evalRPN(tokens: list[str]) -> int:
    st = []
    for t in tokens:
        if t in "+-*/":
            b, a = st.pop(), st.pop()
            if t == "+": st.append(a + b)
            elif t == "-": st.append(a - b)
            elif t == "*": st.append(a * b)
            else: st.append(int(a / b))
        else:
            st.append(int(t))
    return st[0]`,
      javascript: `function evalRPN(tokens) {
    const st = [];
    for (const t of tokens) {
        if (t === "+" || t === "-" || t === "*" || t === "/") {
            const b = st.pop(), a = st.pop();
            if (t === "+") st.push(a + b);
            else if (t === "-") st.push(a - b);
            else if (t === "*") st.push(a * b);
            else st.push(Math.trunc(a / b));
        } else {
            st.push(Number(t));
        }
    }
    return st[0];
}`
    },
    notes: "Remember that the first popped element is the RIGHT operand: `a - b` and `a / b`."
  },
  {
    id: "sq_10",
    section: "stack-queue",
    order: 10,
    title: "Convert infix to postfix",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Shunting-Yard Algorithm", "Operator Precedence"],
    companies: ["Amazon", "Adobe", "Wipro", "TCS"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1",
    videoUrl: "https://www.youtube.com/embed/vq-nUF0G4fI",
    visualizationType: "stack",
    description: "Given an infix expression in the form of string `str`, convert it to a postfix expression using Dijkstra's Shunting-yard algorithm.",
    examples: [
      { input: 'str = "a+b*(c^d-e)^(f+g*h)-i"', output: '"abcd^e-fgh*+^*+i-"' },
      { input: 'str = "A*(B+C)/D"', output: '"ABC+*D/"' }
    ],
    bruteForce: {
      intuition: "Build expression tree and perform post-order traversal.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Building an explicit AST requires tree allocation."
    },
    optimized: {
      intuition: "Operator stack with precedence mapping: `^: 3`, `*, /: 2`, `+, -: 1`. Output operands; pop higher or equal precedence operators to output before pushing current operator.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Single pass Shunting-yard linear algorithm."
    },
    solutions: {
      cpp: `int prec(char c) {
    if (c == '^') return 3;
    if (c == '/' || c == '*') return 2;
    if (c == '+' || c == '-') return 1;
    return -1;
}
string infixToPostfix(string s) {
    stack<char> st;
    string res = "";
    for (char c : s) {
        if (isalnum(c)) res += c;
        else if (c == '(') st.push('(');
        else if (c == ')') {
            while (!st.empty() && st.top() != '(') { res += st.top(); st.pop(); }
            st.pop();
        } else {
            while (!st.empty() && prec(c) <= prec(st.top()) && (c != '^' || prec(c) < prec(st.top()))) {
                res += st.top(); st.pop();
            }
            st.push(c);
        }
    }
    while (!st.empty()) { res += st.top(); st.pop(); }
    return res;
}`,
      java: `public class Solution {
    private int prec(char c) {
        if (c == '^') return 3;
        if (c == '/' || c == '*') return 2;
        if (c == '+' || c == '-') return 1;
        return -1;
    }
    public String infixToPostfix(String exp) {
        StringBuilder res = new StringBuilder();
        Deque<Character> st = new ArrayDeque<>();
        for (char c : exp.toCharArray()) {
            if (Character.isLetterOrDigit(c)) res.append(c);
            else if (c == '(') st.push('(');
            else if (c == ')') {
                while (!st.isEmpty() && st.peek() != '(') res.append(st.pop());
                st.pop();
            } else {
                while (!st.isEmpty() && prec(c) <= prec(st.peek()) && (c != '^' || prec(c) < prec(st.peek()))) {
                    res.append(st.pop());
                }
                st.push(c);
            }
        }
        while (!st.isEmpty()) res.append(st.pop());
        return res.toString();
    }
}`,
      python: `def infixToPostfix(exp: str) -> str:
    prec = {'^': 3, '*': 2, '/': 2, '+': 1, '-': 1}
    st, res = [], []
    for c in exp:
        if c.isalnum(): res.append(c)
        elif c == '(': st.append(c)
        elif c == ')':
            while st and st[-1] != '(': res.append(st.pop())
            st.pop()
        else:
            while st and st[-1] != '(' and (prec[c] <= prec[st[-1]] if c != '^' else prec[c] < prec[st[-1]]):
                res.append(st.pop())
            st.append(c)
    while st: res.append(st.pop())
    return "".join(res)`,
      javascript: `function infixToPostfix(exp) {
    const prec = c => (c === '^' ? 3 : (c === '*' || c === '/') ? 2 : (c === '+' || c === '-') ? 1 : -1);
    const st = [];
    let res = "";
    for (const c of exp) {
        if (/[a-zA-Z0-9]/.test(c)) res += c;
        else if (c === '(') st.push('(');
        else if (c === ')') {
            while (st.length > 0 && st[st.length - 1] !== '(') res += st.pop();
            st.pop();
        } else {
            while (st.length > 0 && prec(c) <= prec(st[st.length - 1]) && (c !== '^' || prec(c) < prec(st[st.length - 1]))) {
                res += st.pop();
            }
            st.push(c);
        }
    }
    while (st.length > 0) res += st.pop();
    return res;
}`
    },
    notes: "Note that exponentiation `^` is right-associative; it does not pop another `^` from the stack."
  },
  {
    id: "sq_11",
    section: "stack-queue",
    order: 11,
    title: "Largest Rectangle in Histogram",
    difficulty: "Hard",
    priority: "★★★ Must Do",
    patterns: ["Monotonic Increasing Stack", "Boundary Area Calculation"],
    companies: ["Google", "Amazon", "Microsoft", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    videoUrl: "https://www.youtube.com/embed/zx5SwR230L0",
    visualizationType: "stack",
    description: "Given an array of integers `heights` representing the histogram's bar height where the width of each bar is `1`, return the area of the largest rectangle in the histogram.",
    examples: [
      { input: "heights = [2, 1, 5, 6, 2, 3]", output: "10 (Bars [5, 6] with height 5 and width 2)" },
      { input: "heights = [2, 4]", output: "4" }
    ],
    bruteForce: {
      intuition: "For each bar i, scan left and right to find boundaries where bars are >= heights[i].",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      explanation: "Quadratic time on sorted histograms."
    },
    optimized: {
      intuition: "Monotonic Increasing Stack of indices. When current bar is shorter than stack top, pop and calculate area with height = popped bar and width = i - stack.peek() - 1.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Each index pushed and popped at most once."
    },
    solutions: {
      cpp: `int largestRectangleArea(vector<int>& heights) {
    stack<int> st;
    int maxArea = 0, n = heights.size();
    for (int i = 0; i <= n; i++) {
        int h = (i == n) ? 0 : heights[i];
        while (!st.empty() && h < heights[st.top()]) {
            int height = heights[st.top()]; st.pop();
            int width = st.empty() ? i : i - st.top() - 1;
            maxArea = max(maxArea, height * width);
        }
        st.push(i);
    }
    return maxArea;
}`,
      java: `public class Solution {
    public int largestRectangleArea(int[] heights) {
        Deque<Integer> st = new ArrayDeque<>();
        int maxArea = 0, n = heights.length;
        for (int i = 0; i <= n; i++) {
            int h = (i == n) ? 0 : heights[i];
            while (!st.isEmpty() && h < heights[st.peek()]) {
                int height = heights[st.pop()];
                int width = st.isEmpty() ? i : i - st.peek() - 1;
                maxArea = Math.max(maxArea, height * width);
            }
            st.push(i);
        }
        return maxArea;
    }
}`,
      python: `def largestRectangleArea(heights: list[int]) -> int:
    st = []
    maxArea = 0
    heights.append(0)
    for i, h in enumerate(heights):
        while st and h < heights[st[-1]]:
            height = heights[st.pop()]
            width = i if not st else i - st[-1] - 1
            maxArea = max(maxArea, height * width)
        st.append(i)
    return maxArea`,
      javascript: `function largestRectangleArea(heights) {
    const st = [];
    let maxArea = 0;
    const n = heights.length;
    for (let i = 0; i <= n; i++) {
        const h = (i === n) ? 0 : heights[i];
        while (st.length > 0 && h < heights[st[st.length - 1]]) {
            const height = heights[st.pop()];
            const width = st.length === 0 ? i : i - st[st.length - 1] - 1;
            maxArea = Math.max(maxArea, height * width);
        }
        st.push(i);
    }
    return maxArea;
}`
    },
    notes: "Appending a virtual bar of height 0 at index `n` flushes all remaining stack elements."
  },
  {
    id: "sq_12",
    section: "stack-queue",
    order: 12,
    title: "Sliding Window Maximum",
    difficulty: "Hard",
    priority: "★★★ Must Do",
    patterns: ["Monotonic Deque", "Sliding Window"],
    companies: ["Amazon", "Google", "Facebook", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/sliding-window-maximum/",
    videoUrl: "https://www.youtube.com/embed/DfljaUwZsOk",
    visualizationType: "sliding-window",
    description: "You are given an array of integers `nums`, there is a sliding window of size `k` which is moving from the very left of the array to the very right. Return the max sliding window.",
    examples: [
      { input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]" },
      { input: "nums = [1], k = 1", output: "[1]" }
    ],
    bruteForce: {
      intuition: "For each window of size k, scan all k elements to find the maximum.",
      timeComplexity: "O(N * K)",
      spaceComplexity: "O(1)",
      explanation: "Repeated scanning of overlapping windows."
    },
    optimized: {
      intuition: "Monotonic Decreasing Deque of indices: evict expired indices from front (< i - k + 1). Evict smaller elements from rear before inserting. Deque front is window max.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(K)",
      explanation: "Each index is offered and polled from the deque at most once."
    },
    solutions: {
      cpp: `vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < nums.size(); i++) {
        if (!dq.empty() && dq.front() < i - k + 1) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] < nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) res.push_back(nums[dq.front()]);
    }
    return res;
}`,
      java: `public class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() < i - k + 1) dq.pollFirst();
            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
        }
        return res;
    }
}`,
      python: `def maxSlidingWindow(nums: list[int], k: int) -> list[int]:
    dq = collections.deque()
    res = []
    for i, x in enumerate(nums):
        if dq and dq[0] < i - k + 1: dq.popleft()
        while dq and nums[dq[-1]] < x: dq.pop()
        dq.append(i)
        if i >= k - 1: res.append(nums[dq[0]])
    return res`,
      javascript: `function maxSlidingWindow(nums, k) {
    const dq = [];
    const res = [];
    for (let i = 0; i < nums.length; i++) {
        if (dq.length > 0 && dq[0] < i - k + 1) dq.shift();
        while (dq.length > 0 && nums[dq[dq.length - 1]] < nums[i]) dq.pop();
        dq.push(i);
        if (i >= k - 1) res.push(nums[dq[0]]);
    }
    return res;
}`
    },
    notes: "Crucial rule: store indices rather than raw values in the deque to verify expiry."
  },
  {
    id: "sq_13",
    section: "stack-queue",
    order: 13,
    title: "Design a circular queue",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Circular Buffer", "Modulo Indexing"],
    companies: ["Amazon", "Microsoft", "Facebook", "Twitter"],
    leetcodeUrl: "https://leetcode.com/problems/design-circular-queue/",
    videoUrl: "https://www.youtube.com/embed/aBbd4bxfl4Q",
    visualizationType: "stack",
    description: "Design your implementation of the circular queue. The circular queue is a linear data structure in which the operations are performed based on FIFO principle and the last position is connected back to the first position to make a circle.",
    examples: [
      { input: "MyCircularQueue(3), enQueue(1), enQueue(2), enQueue(3), enQueue(4), Rear(), isFull(), deQueue(), enQueue(4), Rear()", output: "[true, true, true, false, 3, true, true, true, 4]" }
    ],
    bruteForce: {
      intuition: "Shift array elements forward on dequeue.",
      timeComplexity: "O(N) dequeue",
      spaceComplexity: "O(K)",
      explanation: "Loses circular buffer advantages."
    },
    optimized: {
      intuition: "Use fixed-size array of capacity K with `head`, `tail`, and `count` variables.",
      timeComplexity: "O(1) all operations",
      spaceComplexity: "O(K)",
      explanation: "tail = (tail + 1) % capacity on enQueue; head = (head + 1) % capacity on deQueue."
    },
    solutions: {
      cpp: `class MyCircularQueue {
    vector<int> data;
    int head, tail, count, cap;
public:
    MyCircularQueue(int k) : data(k), head(0), tail(-1), count(0), cap(k) {}
    bool enQueue(int value) {
        if (isFull()) return false;
        tail = (tail + 1) % cap;
        data[tail] = value;
        count++;
        return true;
    }
    bool deQueue() {
        if (isEmpty()) return false;
        head = (head + 1) % cap;
        count--;
        return true;
    }
    int Front() { return isEmpty() ? -1 : data[head]; }
    int Rear() { return isEmpty() ? -1 : data[tail]; }
    bool isEmpty() { return count == 0; }
    bool isFull() { return count == cap; }
};`,
      java: `public class MyCircularQueue {
    private int[] data;
    private int head, tail, count, cap;
    public MyCircularQueue(int k) {
        data = new int[k];
        cap = k;
        head = 0;
        tail = -1;
        count = 0;
    }
    public boolean enQueue(int value) {
        if (isFull()) return false;
        tail = (tail + 1) % cap;
        data[tail] = value;
        count++;
        return true;
    }
    public boolean deQueue() {
        if (isEmpty()) return false;
        head = (head + 1) % cap;
        count--;
        return true;
    }
    public int Front() { return isEmpty() ? -1 : data[head]; }
    public int Rear() { return isEmpty() ? -1 : data[tail]; }
    public boolean isEmpty() { return count == 0; }
    public boolean isFull() { return count == cap; }
}`,
      python: `class MyCircularQueue:
    def __init__(self, k: int):
        self.data = [0] * k
        self.cap = k
        self.head = 0
        self.tail = -1
        self.count = 0
    def enQueue(self, value: int) -> bool:
        if self.isFull(): return False
        self.tail = (self.tail + 1) % self.cap
        self.data[self.tail] = value
        self.count += 1
        return True
    def deQueue(self) -> bool:
        if self.isEmpty(): return False
        self.head = (self.head + 1) % self.cap
        self.count -= 1
        return True
    def Front(self) -> int:
        return -1 if self.isEmpty() else self.data[self.head]
    def Rear(self) -> int:
        return -1 if self.isEmpty() else self.data[self.tail]
    def isEmpty(self) -> bool:
        return self.count == 0
    def isFull(self) -> bool:
        return self.count == self.cap`,
      javascript: `class MyCircularQueue {
    constructor(k) {
        this.data = new Array(k);
        this.cap = k;
        this.head = 0;
        this.tail = -1;
        this.count = 0;
    }
    enQueue(value) {
        if (this.isFull()) return false;
        this.tail = (this.tail + 1) % this.cap;
        this.data[this.tail] = value;
        this.count++;
        return true;
    }
    deQueue() {
        if (this.isEmpty()) return false;
        this.head = (this.head + 1) % this.cap;
        this.count--;
        return true;
    }
    Front() { return this.isEmpty() ? -1 : this.data[this.head]; }
    Rear() { return this.isEmpty() ? -1 : this.data[this.tail]; }
    isEmpty() { return this.count === 0; }
    isFull() { return this.count === this.cap; }
}`
    },
    notes: "Tracking an explicit `count` variable prevents ambiguity between queue full and queue empty states."
  }
];

const targetPath = path.join(__dirname, '..', 'js', 'data-stacks.js');
const fileContent = `// Section 3: Stack & Queue (13 Questions - From Placement Preparation PDF)\nconst STACK_PROBLEMS = ${JSON.stringify(STACK_PROBLEMS, null, 2)};\n\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = { STACK_PROBLEMS };\n}\n`;

fs.writeFileSync(targetPath, fileContent, 'utf8');
console.log('Successfully wrote js/data-stacks.js with 13 questions!');
