// Section 3: Stack & Queue (13 Questions - From Placement Preparation PDF)
const STACK_PROBLEMS = [
  {
    "id": "sq_1",
    "section": "stack-queue",
    "order": 1,
    "title": "Implement stack using array and linked list",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Data Structure Design",
      "LIFO Mechanism"
    ],
    "companies": [
      "Amazon",
      "TCS",
      "Infosys",
      "Cognizant"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/implement-stack-using-array/1",
    "videoUrl": "https://www.youtube.com/embed/sFVxsglODoo",
    "visualizationType": "stack",
    "description": "Design and implement a Stack data structure with push, pop, top/peek, and isEmpty operations using: (A) A fixed or dynamic array, and (B) A singly linked list.",
    "examples": [
      {
        "input": "push(10), push(20), pop(), top()",
        "output": "pop() -> 20, top() -> 10"
      }
    ],
    "bruteForce": {
      "intuition": "Insert at index 0 of an array, requiring O(N) shifts on every push.",
      "timeComplexity": "O(N) push, O(N) pop",
      "spaceComplexity": "O(N)",
      "explanation": "Suboptimal index management."
    },
    "optimized": {
      "intuition": "Array: keep `topIndex = -1`; push increments topIndex; pop decrements topIndex in O(1). Linked List: push at head (newNode.next = head; head = newNode); pop from head in O(1).",
      "timeComplexity": "O(1) all operations",
      "spaceComplexity": "O(N)",
      "explanation": "LIFO guarantees strict O(1) push, pop, and top at the head/boundary."
    },
    "solutions": {
      "cpp": "class MyStack {\n    int topIdx;\n    int arr[1000];\npublic:\n    MyStack() { topIdx = -1; }\n    void push(int x) { arr[++topIdx] = x; }\n    int pop() { return topIdx == -1 ? -1 : arr[topIdx--]; }\n    int top() { return topIdx == -1 ? -1 : arr[topIdx]; }\n    bool isEmpty() { return topIdx == -1; }\n};",
      "java": "public class MyStack {\n    private int[] arr;\n    private int top;\n    public MyStack() { arr = new int[1000]; top = -1; }\n    public void push(int x) { arr[++top] = x; }\n    public int pop() { return top == -1 ? -1 : arr[top--]; }\n    public int top() { return top == -1 ? -1 : arr[top]; }\n    public boolean isEmpty() { return top == -1; }\n}",
      "python": "class MyStack:\n    def __init__(self):\n        self.stack = []\n    def push(self, x: int) -> None:\n        self.stack.append(x)\n    def pop(self) -> int:\n        return self.stack.pop() if self.stack else -1\n    def top(self) -> int:\n        return self.stack[-1] if self.stack else -1\n    def isEmpty(self) -> bool:\n        return len(self.stack) == 0",
      "javascript": "class MyStack {\n    constructor() { this.stack = []; }\n    push(x) { this.stack.push(x); }\n    pop() { return this.stack.length === 0 ? -1 : this.stack.pop(); }\n    top() { return this.stack.length === 0 ? -1 : this.stack[this.stack.length - 1]; }\n    isEmpty() { return this.stack.length === 0; }\n    empty() { return this.isEmpty(); }\n}"
    },
    "notes": "In Java, preferred real-world implementation is `java.util.ArrayDeque` instead of `java.util.Stack`."
  },
  {
    "id": "sq_2",
    "section": "stack-queue",
    "order": 2,
    "title": "Implement queue using array and linked list",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Data Structure Design",
      "FIFO Mechanism"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Wipro",
      "TCS"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/implement-queue-using-array/1",
    "videoUrl": "https://www.youtube.com/embed/okr-XE8yTO8",
    "visualizationType": "stack",
    "description": "Design and implement a Queue data structure with enqueue (push), dequeue (pop), front, and isEmpty operations using: (A) Circular array with front and rear pointers, and (B) Singly linked list with head and tail pointers.",
    "examples": [
      {
        "input": "enqueue(10), enqueue(20), dequeue(), front()",
        "output": "dequeue() -> 10, front() -> 20"
      }
    ],
    "bruteForce": {
      "intuition": "Shift all elements left by 1 position on every dequeue.",
      "timeComplexity": "O(N) dequeue",
      "spaceComplexity": "O(N)",
      "explanation": "Array shifting degrades dequeue to linear time."
    },
    "optimized": {
      "intuition": "Circular array: rear = (rear + 1) % cap, front = (front + 1) % cap. Linked List: enqueue at tail, dequeue at head in strict O(1).",
      "timeComplexity": "O(1) all operations",
      "spaceComplexity": "O(N)",
      "explanation": "Eliminates all shifting."
    },
    "solutions": {
      "cpp": "class MyQueue {\n    int arr[1000], frontIdx, rearIdx, count;\npublic:\n    MyQueue() { frontIdx = 0; rearIdx = 0; count = 0; }\n    void enqueue(int x) { arr[rearIdx++ % 1000] = x; count++; }\n    int dequeue() { return count == 0 ? -1 : (count--, arr[frontIdx++ % 1000]); }\n    int front() { return count == 0 ? -1 : arr[frontIdx % 1000]; }\n    bool isEmpty() { return count == 0; }\n};",
      "java": "public class MyQueue {\n    private int[] arr;\n    private int front, rear, count;\n    public MyQueue() { arr = new int[1000]; front = 0; rear = 0; count = 0; }\n    public void enqueue(int x) { arr[rear++ % 1000] = x; count++; }\n    public int dequeue() { return count == 0 ? -1 : (count-- > 0 ? arr[front++ % 1000] : -1); }\n    public int front() { return count == 0 ? -1 : arr[front % 1000]; }\n    public boolean isEmpty() { return count == 0; }\n}",
      "python": "class MyQueue:\n    def __init__(self):\n        self.q = collections.deque()\n    def enqueue(self, x: int) -> None:\n        self.q.append(x)\n    def dequeue(self) -> int:\n        return self.q.popleft() if self.q else -1\n    def front(self) -> int:\n        return self.q[0] if self.q else -1\n    def isEmpty(self) -> bool:\n        return len(self.q) == 0",
      "javascript": "class MyQueue {\n    constructor() { this.items = []; this.head = 0; }\n    enqueue(x) { this.items.push(x); }\n    dequeue() { return this.head >= this.items.length ? -1 : this.items[this.head++]; }\n    front() { return this.head >= this.items.length ? -1 : this.items[this.head]; }\n    isEmpty() { return this.head >= this.items.length; }\n    push(x) { this.enqueue(x); }\n    pop() { return this.dequeue(); }\n    peek() { return this.front(); }\n    empty() { return this.isEmpty(); }\n}"
    },
    "notes": "Linked list implementation requires maintaining both `head` and `tail` pointers."
  },
  {
    "id": "sq_3",
    "section": "stack-queue",
    "order": 3,
    "title": "Implement stack using queues",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Simulation",
      "Queue Rotation"
    ],
    "companies": [
      "Bloomberg",
      "Amazon",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/implement-stack-using-queues/",
    "videoUrl": "https://www.youtube.com/embed/rW4vm0-DLYc",
    "visualizationType": "stack",
    "description": "Implement a last-in-first-out (LIFO) stack using only two queues (or a single queue). The implemented stack should support push, pop, top, and empty.",
    "examples": [
      {
        "input": "push(1), push(2), top(), pop(), empty()",
        "output": "top() -> 2, pop() -> 2, empty() -> false"
      }
    ],
    "bruteForce": {
      "intuition": "Using two queues, transferring elements back and forth on every pop.",
      "timeComplexity": "O(N) pop",
      "spaceComplexity": "O(N)",
      "explanation": "Transfers elements repeatedly."
    },
    "optimized": {
      "intuition": "Using a single Queue: on push(x), add x to queue, then rotate previous (size - 1) elements by dequeueing and re-enqueueing them behind x.",
      "timeComplexity": "O(N) push, O(1) pop, top, empty",
      "spaceComplexity": "O(N)",
      "explanation": "Maintains top of stack directly at the front of the queue."
    },
    "solutions": {
      "cpp": "class MyStack {\n    queue<int> q;\npublic:\n    void push(int x) {\n        q.push(x);\n        for (int i = 0; i < (int)q.size() - 1; i++) {\n            q.push(q.front()); q.pop();\n        }\n    }\n    int pop() { int v = q.front(); q.pop(); return v; }\n    int top() { return q.front(); }\n    bool empty() { return q.empty(); }\n};",
      "java": "public class MyStack {\n    private Queue<Integer> q = new LinkedList<>();\n    public void push(int x) {\n        q.offer(x);\n        for (int i = 0; i < q.size() - 1; i++) {\n            q.offer(q.poll());\n        }\n    }\n    public int pop() { return q.poll(); }\n    public int top() { return q.peek(); }\n    public boolean empty() { return q.isEmpty(); }\n}",
      "python": "class MyStack:\n    def __init__(self):\n        self.q = collections.deque()\n    def push(self, x: int) -> None:\n        self.q.append(x)\n        for _ in range(len(self.q) - 1):\n            self.q.append(self.q.popleft())\n    def pop(self) -> int:\n        return self.q.popleft()\n    def top(self) -> int:\n        return self.q[0]\n    def empty(self) -> bool:\n        return len(self.q) == 0",
      "javascript": "class MyStack {\n    constructor() { this.q = []; }\n    push(x) {\n        this.q.push(x);\n        for (let i = 0; i < this.q.length - 1; i++) {\n            this.q.push(this.q.shift());\n        }\n    }\n    pop() { return this.q.shift(); }\n    top() { return this.q[0]; }\n    empty() { return this.q.length === 0; }\n}"
    },
    "notes": "Rotating (size - 1) elements reverses FIFO order into LIFO order."
  },
  {
    "id": "sq_4",
    "section": "stack-queue",
    "order": 4,
    "title": "Implement queue using stacks",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Amortized Analysis",
      "Two Stacks Transfer"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Apple",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "videoUrl": "https://www.youtube.com/embed/mDnPZIZOmTU",
    "visualizationType": "stack",
    "description": "Implement a first-in-first-out (FIFO) queue using only two stacks. The implemented queue should support push, pop, peek, and empty with amortized O(1) operations.",
    "examples": [
      {
        "input": "push(1), push(2), peek(), pop(), empty()",
        "output": "peek() -> 1, pop() -> 1, empty() -> false"
      }
    ],
    "bruteForce": {
      "intuition": "Transfer all elements between inStack and outStack on every single push.",
      "timeComplexity": "O(N) push",
      "spaceComplexity": "O(N)",
      "explanation": "Transfers elements on every push."
    },
    "optimized": {
      "intuition": "Lazy Transfer: push always into `inStack`. In pop() and peek(), if `outStack` is empty, pour all elements from `inStack` into `outStack`.",
      "timeComplexity": "Amortized O(1) for pop and peek; O(1) push",
      "spaceComplexity": "O(N)",
      "explanation": "Each element is moved between stacks at most twice across its entire lifetime."
    },
    "solutions": {
      "cpp": "class MyQueue {\n    stack<int> inSt, outSt;\npublic:\n    void push(int x) { inSt.push(x); }\n    int pop() { peek(); int v = outSt.top(); outSt.pop(); return v; }\n    int peek() {\n        if (outSt.empty()) {\n            while (!inSt.empty()) { outSt.push(inSt.top()); inSt.pop(); }\n        }\n        return outSt.top();\n    }\n    bool empty() { return inSt.empty() && outSt.empty(); }\n};",
      "java": "public class MyQueue {\n    private Deque<Integer> inSt = new ArrayDeque<>();\n    private Deque<Integer> outSt = new ArrayDeque<>();\n    public void push(int x) { inSt.push(x); }\n    public int pop() { peek(); return outSt.pop(); }\n    public int peek() {\n        if (outSt.isEmpty()) {\n            while (!inSt.isEmpty()) outSt.push(inSt.pop());\n        }\n        return outSt.peek();\n    }\n    public boolean empty() { return inSt.isEmpty() && outSt.isEmpty(); }\n}",
      "python": "class MyQueue:\n    def __init__(self):\n        self.in_st = []\n        self.out_st = []\n    def push(self, x: int) -> None:\n        self.in_st.append(x)\n    def pop(self) -> int:\n        self.peek()\n        return self.out_st.pop()\n    def peek(self) -> int:\n        if not self.out_st:\n            while self.in_st:\n                self.out_st.append(self.in_st.pop())\n        return self.out_st[-1]\n    def empty(self) -> bool:\n        return not self.in_st and not self.out_st",
      "javascript": "class MyQueue {\n    constructor() { this.inSt = []; this.outSt = []; }\n    push(x) { this.inSt.push(x); }\n    pop() { this.peek(); return this.outSt.pop(); }\n    peek() {\n        if (this.outSt.length === 0) {\n            while (this.inSt.length > 0) this.outSt.push(this.inSt.pop());\n        }\n        return this.outSt[this.outSt.length - 1];\n    }\n    empty() { return this.inSt.length === 0 && this.outSt.length === 0; }\n}"
    },
    "notes": "Prime textbook example of Amortized Analysis in technical interviews."
  },
  {
    "id": "sq_5",
    "section": "stack-queue",
    "order": 5,
    "title": "Valid parentheses / balanced brackets",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Stack",
      "Bracket Matching"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/valid-parentheses/",
    "videoUrl": "https://www.youtube.com/embed/WTzjTskDFMg",
    "visualizationType": "stack",
    "description": "Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.",
    "examples": [
      {
        "input": "s = \"()\"",
        "output": "true"
      },
      {
        "input": "s = \"()[]{}\"",
        "output": "true"
      },
      {
        "input": "s = \"(]\"",
        "output": "false"
      }
    ],
    "bruteForce": {
      "intuition": "Repeatedly replace '()', '{}', '[]' with empty string until none remain.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(N)",
      "explanation": "String replacement involves repeated string copying."
    },
    "optimized": {
      "intuition": "Use a Stack: push corresponding closing brackets for every open bracket. For closing brackets, pop and verify equality.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Single pass. If stack is empty when closing bracket arrives or popped bracket does not match, return false. Return stack.isEmpty() at end."
    },
    "solutions": {
      "cpp": "bool isValid(string s) {\n    stack<char> st;\n    for (char c : s) {\n        if (c == '(') st.push(')');\n        else if (c == '{') st.push('}');\n        else if (c == '[') st.push(']');\n        else {\n            if (st.empty() || st.top() != c) return false;\n            st.pop();\n        }\n    }\n    return st.empty();\n}",
      "java": "public class Solution {\n    public boolean isValid(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') st.push(')');\n            else if (c == '{') st.push('}');\n            else if (c == '[') st.push(']');\n            else {\n                if (st.isEmpty() || st.pop() != c) return false;\n            }\n        }\n        return st.isEmpty();\n    }\n}",
      "python": "def isValid(s: str) -> bool:\n    st = []\n    mapping = {')': '(', '}': '{', ']': '['}\n    for c in s:\n        if c in mapping:\n            if not st or st.pop() != mapping[c]: return False\n        else:\n            st.append(c)\n    return not st",
      "javascript": "function isValid(s) {\n    const st = [];\n    for (const c of s) {\n        if (c === '(') st.push(')');\n        else if (c === '{') st.push('}');\n        else if (c === '[') st.push(']');\n        else {\n            if (st.length === 0 || st.pop() !== c) return false;\n        }\n    }\n    return st.length === 0;\n}"
    },
    "notes": "Pushing closing brackets on open bracket arrival simplifies pop verification into a single equality comparison."
  },
  {
    "id": "sq_6",
    "section": "stack-queue",
    "order": 6,
    "title": "Next Greater Element",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Monotonic Stack",
      "Right-to-Left Traversal"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Adobe",
      "Flipkart"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/next-greater-element-i/",
    "videoUrl": "https://www.youtube.com/embed/Du881K7Jtk8",
    "visualizationType": "stack",
    "description": "Given an array `nums`, find the next greater element for each element. The next greater element of an element `x` is the first greater element to its right. If it does not exist, return `-1`.",
    "examples": [
      {
        "input": "nums = [4, 5, 2, 25]",
        "output": "[5, 25, 25, -1]"
      },
      {
        "input": "nums = [13, 7, 6, 12]",
        "output": "[-1, 12, 12, -1]"
      }
    ],
    "bruteForce": {
      "intuition": "For each element, iterate through all elements to its right to find the first larger value.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Quadratic worst-case on descending arrays."
    },
    "optimized": {
      "intuition": "Monotonic Stack (Decreasing): Traverse from right to left. Pop all elements <= current element. Stack top is the NGE. Push current element.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Every element is pushed and popped at most once across the entire traversal."
    },
    "solutions": {
      "cpp": "vector<int> nextLargerElement(vector<int>& arr) {\n    int n = arr.size();\n    vector<int> res(n, -1);\n    stack<int> st;\n    for (int i = n - 1; i >= 0; i--) {\n        while (!st.empty() && st.top() <= arr[i]) st.pop();\n        if (!st.empty()) res[i] = st.top();\n        st.push(arr[i]);\n    }\n    return res;\n}",
      "java": "public class Solution {\n    public int[] nextGreaterElements(int[] nums) {\n        int n = nums.length;\n        int[] res = new int[n];\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = n - 1; i >= 0; i--) {\n            while (!st.isEmpty() && st.peek() <= nums[i]) st.pop();\n            res[i] = st.isEmpty() ? -1 : st.peek();\n            st.push(nums[i]);\n        }\n        return res;\n    }\n}",
      "python": "def nextGreaterElements(nums: list[int]) -> list[int]:\n    n = len(nums)\n    res = [-1] * n\n    st = []\n    for i in range(n - 1, -1, -1):\n        while st and st[-1] <= nums[i]:\n            st.pop()\n        res[i] = st[-1] if st else -1\n        st.append(nums[i])\n    return res",
      "javascript": "function nextGreaterElements(nums) {\n    const n = nums.length;\n    const res = new Array(n).fill(-1);\n    const st = [];\n    for (let i = n - 1; i >= 0; i--) {\n        while (st.length > 0 && st[st.length - 1] <= nums[i]) st.pop();\n        res[i] = st.length > 0 ? st[st.length - 1] : -1;\n        st.push(nums[i]);\n    }\n    return res;\n}"
    },
    "notes": "For circular arrays (LeetCode 503), iterate index from `2*n - 1` down to 0 with `nums[i % n]`."
  },
  {
    "id": "sq_7",
    "section": "stack-queue",
    "order": 7,
    "title": "Stock Span Problem",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Monotonic Stack",
      "Index Subtraction"
    ],
    "companies": [
      "Amazon",
      "Samsung",
      "Adobe",
      "Flipkart"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/online-stock-span/",
    "videoUrl": "https://www.youtube.com/embed/slYh0ZNEqSw",
    "visualizationType": "stack",
    "description": "Design an algorithm that collects daily price quotes for some stock and returns the span of that stock's price for the current day. The span is the maximum number of consecutive days for which the stock price was less than or equal to today's price.",
    "examples": [
      {
        "input": "prices = [100, 80, 60, 70, 60, 75, 85]",
        "output": "[1, 1, 1, 2, 1, 4, 6]"
      }
    ],
    "bruteForce": {
      "intuition": "For each day, scan backwards until finding a price strictly greater than today's.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Repeated backwards scans."
    },
    "optimized": {
      "intuition": "Monotonic Decreasing Stack storing pairs `(price, span)`. When a new price arrives, pop all prices <= current price and accumulate their spans.",
      "timeComplexity": "O(N) total / Amortized O(1) per next() call",
      "spaceComplexity": "O(N)",
      "explanation": "Each price is pushed and popped at most once."
    },
    "solutions": {
      "cpp": "class StockSpanner {\n    stack<pair<int, int>> st; // price, span\npublic:\n    int next(int price) {\n        int span = 1;\n        while (!st.empty() && st.top().first <= price) {\n            span += st.top().second;\n            st.pop();\n        }\n        st.push({price, span});\n        return span;\n    }\n};",
      "java": "public class StockSpanner {\n    private Deque<int[]> st = new ArrayDeque<>();\n    public int next(int price) {\n        int span = 1;\n        while (!st.isEmpty() && st.peek()[0] <= price) {\n            span += st.pop()[1];\n        }\n        st.push(new int[]{price, span});\n        return span;\n    }\n}",
      "python": "class StockSpanner:\n    def __init__(self):\n        self.st = [] # (price, span)\n    def next(self, price: int) -> int:\n        span = 1\n        while self.st and self.st[-1][0] <= price:\n            span += self.st.pop()[1]\n        self.st.append((price, span))\n        return span",
      "javascript": "class StockSpanner {\n    constructor() { this.st = []; }\n    next(price) {\n        let span = 1;\n        while (this.st.length > 0 && this.st[this.st.length - 1][0] <= price) {\n            span += this.st.pop()[1];\n        }\n        this.st.push([price, span]);\n        return span;\n    }\n}"
    },
    "notes": "Equivalent to finding the Previous Greater Element index and calculating `todayIndex - pgeIndex`."
  },
  {
    "id": "sq_8",
    "section": "stack-queue",
    "order": 8,
    "title": "Min Stack",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Stack",
      "Auxiliary Tracking",
      "Value Pairing"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Bloomberg",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/min-stack/",
    "videoUrl": "https://www.youtube.com/embed/qkLl7nAwDPo",
    "visualizationType": "stack",
    "description": "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time O(1).",
    "examples": [
      {
        "input": "push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()",
        "output": "getMin() -> -3, top() -> 0, getMin() -> -2"
      }
    ],
    "bruteForce": {
      "intuition": "Iterate through stack to find minimum on each getMin() call.",
      "timeComplexity": "O(N) getMin",
      "spaceComplexity": "O(1)",
      "explanation": "Violates constant time requirement."
    },
    "optimized": {
      "intuition": "Store each element along with the running minimum at that level: `(val, minSoFar)`.",
      "timeComplexity": "O(1) all operations",
      "spaceComplexity": "O(N)",
      "explanation": "On push(x), minSoFar = Math.min(x, st.peek()[1]). getMin() simply returns st.peek()[1] in O(1)."
    },
    "solutions": {
      "cpp": "class MinStack {\n    stack<pair<int, int>> st;\npublic:\n    void push(int val) {\n        int m = st.empty() ? val : min(val, st.top().second);\n        st.push({val, m});\n    }\n    void pop() { st.pop(); }\n    int top() { return st.top().first; }\n    int getMin() { return st.top().second; }\n};",
      "java": "public class MinStack {\n    private Deque<int[]> st = new ArrayDeque<>();\n    public void push(int val) {\n        int m = st.isEmpty() ? val : Math.min(val, st.peek()[1]);\n        st.push(new int[]{val, m});\n    }\n    public void pop() { st.pop(); }\n    public int top() { return st.peek()[0]; }\n    public int getMin() { return st.peek()[1]; }\n}",
      "python": "class MinStack:\n    def __init__(self):\n        self.st = []\n    def push(self, val: int) -> None:\n        m = val if not self.st else min(val, self.st[-1][1])\n        self.st.append((val, m))\n    def pop(self) -> None:\n        self.st.pop()\n    def top(self) -> int:\n        return self.st[-1][0]\n    def getMin(self) -> int:\n        return self.st[-1][1]",
      "javascript": "class MinStack {\n    constructor() { this.st = []; }\n    push(val) {\n        const m = this.st.length === 0 ? val : Math.min(val, this.st[this.st.length - 1][1]);\n        this.st.push([val, m]);\n    }\n    pop() { this.st.pop(); }\n    top() { return this.st[this.st.length - 1][0]; }\n    getMin() { return this.st[this.st.length - 1][1]; }\n}"
    },
    "notes": "Can also be implemented with 2 * val - min trick to achieve 1 integer per node."
  },
  {
    "id": "sq_9",
    "section": "stack-queue",
    "order": 9,
    "title": "Evaluate postfix expression",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Stack",
      "Reverse Polish Notation"
    ],
    "companies": [
      "Amazon",
      "Google",
      "LinkedIn",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    "videoUrl": "https://www.youtube.com/embed/iu0082c4HDE",
    "visualizationType": "stack",
    "description": "Evaluate the value of an arithmetic expression in Reverse Polish Notation (Postfix). Valid operators are `+`, `-`, `*`, and `/`. Division truncates toward zero.",
    "examples": [
      {
        "input": "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]",
        "output": "9 ((2 + 1) * 3)"
      },
      {
        "input": "tokens = [\"4\",\"13\",\"5\",\"/\",\"+\"]",
        "output": "6 (4 + (13 / 5))"
      }
    ],
    "bruteForce": {
      "intuition": "Search for adjacent operator and operands and reduce recursively.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(N)",
      "explanation": "Suboptimal string manipulation."
    },
    "optimized": {
      "intuition": "Use an operand stack: push numbers. When an operator is found, pop b (right operand), pop a (left operand), evaluate `a op b`, and push result back.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Single pass evaluation."
    },
    "solutions": {
      "cpp": "int evalRPN(vector<string>& tokens) {\n    stack<long long> st;\n    for (string& t : tokens) {\n        if (t == \"+\" || t == \"-\" || t == \"*\" || t == \"/\") {\n            long long b = st.top(); st.pop();\n            long long a = st.top(); st.pop();\n            if (t == \"+\") st.push(a + b);\n            else if (t == \"-\") st.push(a - b);\n            else if (t == \"*\") st.push(a * b);\n            else st.push(a / b);\n        } else {\n            st.push(stoll(t));\n        }\n    }\n    return st.top();\n}",
      "java": "public class Solution {\n    public int evalRPN(String[] tokens) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (String t : tokens) {\n            if (t.equals(\"+\")) st.push(st.pop() + st.pop());\n            else if (t.equals(\"-\")) { int b = st.pop(), a = st.pop(); st.push(a - b); }\n            else if (t.equals(\"*\")) st.push(st.pop() * st.pop());\n            else if (t.equals(\"/\")) { int b = st.pop(), a = st.pop(); st.push(a / b); }\n            else st.push(Integer.parseInt(t));\n        }\n        return st.pop();\n    }\n}",
      "python": "def evalRPN(tokens: list[str]) -> int:\n    st = []\n    for t in tokens:\n        if t in \"+-*/\":\n            b, a = st.pop(), st.pop()\n            if t == \"+\": st.append(a + b)\n            elif t == \"-\": st.append(a - b)\n            elif t == \"*\": st.append(a * b)\n            else: st.append(int(a / b))\n        else:\n            st.append(int(t))\n    return st[0]",
      "javascript": "function evalRPN(tokens) {\n    const st = [];\n    for (const t of tokens) {\n        if (t === \"+\" || t === \"-\" || t === \"*\" || t === \"/\") {\n            const b = st.pop(), a = st.pop();\n            if (t === \"+\") st.push(a + b);\n            else if (t === \"-\") st.push(a - b);\n            else if (t === \"*\") st.push(a * b);\n            else st.push(Math.trunc(a / b));\n        } else {\n            st.push(Number(t));\n        }\n    }\n    return st[0];\n}"
    },
    "notes": "Remember that the first popped element is the RIGHT operand: `a - b` and `a / b`."
  },
  {
    "id": "sq_10",
    "section": "stack-queue",
    "order": 10,
    "title": "Convert infix to postfix",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Shunting-Yard Algorithm",
      "Operator Precedence"
    ],
    "companies": [
      "Amazon",
      "Adobe",
      "Wipro",
      "TCS"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1",
    "videoUrl": "https://www.youtube.com/embed/vq-nUF0G4fI",
    "visualizationType": "stack",
    "description": "Given an infix expression in the form of string `str`, convert it to a postfix expression using Dijkstra's Shunting-yard algorithm.",
    "examples": [
      {
        "input": "str = \"a+b*(c^d-e)^(f+g*h)-i\"",
        "output": "\"abcd^e-fgh*+^*+i-\""
      },
      {
        "input": "str = \"A*(B+C)/D\"",
        "output": "\"ABC+*D/\""
      }
    ],
    "bruteForce": {
      "intuition": "Build expression tree and perform post-order traversal.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Building an explicit AST requires tree allocation."
    },
    "optimized": {
      "intuition": "Operator stack with precedence mapping: `^: 3`, `*, /: 2`, `+, -: 1`. Output operands; pop higher or equal precedence operators to output before pushing current operator.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Single pass Shunting-yard linear algorithm."
    },
    "solutions": {
      "cpp": "int prec(char c) {\n    if (c == '^') return 3;\n    if (c == '/' || c == '*') return 2;\n    if (c == '+' || c == '-') return 1;\n    return -1;\n}\nstring infixToPostfix(string s) {\n    stack<char> st;\n    string res = \"\";\n    for (char c : s) {\n        if (isalnum(c)) res += c;\n        else if (c == '(') st.push('(');\n        else if (c == ')') {\n            while (!st.empty() && st.top() != '(') { res += st.top(); st.pop(); }\n            st.pop();\n        } else {\n            while (!st.empty() && prec(c) <= prec(st.top()) && (c != '^' || prec(c) < prec(st.top()))) {\n                res += st.top(); st.pop();\n            }\n            st.push(c);\n        }\n    }\n    while (!st.empty()) { res += st.top(); st.pop(); }\n    return res;\n}",
      "java": "public class Solution {\n    private int prec(char c) {\n        if (c == '^') return 3;\n        if (c == '/' || c == '*') return 2;\n        if (c == '+' || c == '-') return 1;\n        return -1;\n    }\n    public String infixToPostfix(String exp) {\n        StringBuilder res = new StringBuilder();\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : exp.toCharArray()) {\n            if (Character.isLetterOrDigit(c)) res.append(c);\n            else if (c == '(') st.push('(');\n            else if (c == ')') {\n                while (!st.isEmpty() && st.peek() != '(') res.append(st.pop());\n                st.pop();\n            } else {\n                while (!st.isEmpty() && prec(c) <= prec(st.peek()) && (c != '^' || prec(c) < prec(st.peek()))) {\n                    res.append(st.pop());\n                }\n                st.push(c);\n            }\n        }\n        while (!st.isEmpty()) res.append(st.pop());\n        return res.toString();\n    }\n}",
      "python": "def infixToPostfix(exp: str) -> str:\n    prec = {'^': 3, '*': 2, '/': 2, '+': 1, '-': 1}\n    st, res = [], []\n    for c in exp:\n        if c.isalnum(): res.append(c)\n        elif c == '(': st.append(c)\n        elif c == ')':\n            while st and st[-1] != '(': res.append(st.pop())\n            st.pop()\n        else:\n            while st and st[-1] != '(' and (prec[c] <= prec[st[-1]] if c != '^' else prec[c] < prec[st[-1]]):\n                res.append(st.pop())\n            st.append(c)\n    while st: res.append(st.pop())\n    return \"\".join(res)",
      "javascript": "function infixToPostfix(exp) {\n    const prec = c => (c === '^' ? 3 : (c === '*' || c === '/') ? 2 : (c === '+' || c === '-') ? 1 : -1);\n    const st = [];\n    let res = \"\";\n    for (const c of exp) {\n        if (/[a-zA-Z0-9]/.test(c)) res += c;\n        else if (c === '(') st.push('(');\n        else if (c === ')') {\n            while (st.length > 0 && st[st.length - 1] !== '(') res += st.pop();\n            st.pop();\n        } else {\n            while (st.length > 0 && prec(c) <= prec(st[st.length - 1]) && (c !== '^' || prec(c) < prec(st[st.length - 1]))) {\n                res += st.pop();\n            }\n            st.push(c);\n        }\n    }\n    while (st.length > 0) res += st.pop();\n    return res;\n}"
    },
    "notes": "Note that exponentiation `^` is right-associative; it does not pop another `^` from the stack."
  },
  {
    "id": "sq_11",
    "section": "stack-queue",
    "order": 11,
    "title": "Largest Rectangle in Histogram",
    "difficulty": "Hard",
    "priority": "★★★ Must Do",
    "patterns": [
      "Monotonic Increasing Stack",
      "Boundary Area Calculation"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    "videoUrl": "https://www.youtube.com/embed/zx5SwR230L0",
    "visualizationType": "stack",
    "description": "Given an array of integers `heights` representing the histogram's bar height where the width of each bar is `1`, return the area of the largest rectangle in the histogram.",
    "examples": [
      {
        "input": "heights = [2, 1, 5, 6, 2, 3]",
        "output": "10 (Bars [5, 6] with height 5 and width 2)"
      },
      {
        "input": "heights = [2, 4]",
        "output": "4"
      }
    ],
    "bruteForce": {
      "intuition": "For each bar i, scan left and right to find boundaries where bars are >= heights[i].",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Quadratic time on sorted histograms."
    },
    "optimized": {
      "intuition": "Monotonic Increasing Stack of indices. When current bar is shorter than stack top, pop and calculate area with height = popped bar and width = i - stack.peek() - 1.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Each index pushed and popped at most once."
    },
    "solutions": {
      "cpp": "int largestRectangleArea(vector<int>& heights) {\n    stack<int> st;\n    int maxArea = 0, n = heights.size();\n    for (int i = 0; i <= n; i++) {\n        int h = (i == n) ? 0 : heights[i];\n        while (!st.empty() && h < heights[st.top()]) {\n            int height = heights[st.top()]; st.pop();\n            int width = st.empty() ? i : i - st.top() - 1;\n            maxArea = max(maxArea, height * width);\n        }\n        st.push(i);\n    }\n    return maxArea;\n}",
      "java": "public class Solution {\n    public int largestRectangleArea(int[] heights) {\n        Deque<Integer> st = new ArrayDeque<>();\n        int maxArea = 0, n = heights.length;\n        for (int i = 0; i <= n; i++) {\n            int h = (i == n) ? 0 : heights[i];\n            while (!st.isEmpty() && h < heights[st.peek()]) {\n                int height = heights[st.pop()];\n                int width = st.isEmpty() ? i : i - st.peek() - 1;\n                maxArea = Math.max(maxArea, height * width);\n            }\n            st.push(i);\n        }\n        return maxArea;\n    }\n}",
      "python": "def largestRectangleArea(heights: list[int]) -> int:\n    st = []\n    maxArea = 0\n    heights.append(0)\n    for i, h in enumerate(heights):\n        while st and h < heights[st[-1]]:\n            height = heights[st.pop()]\n            width = i if not st else i - st[-1] - 1\n            maxArea = max(maxArea, height * width)\n        st.append(i)\n    return maxArea",
      "javascript": "function largestRectangleArea(heights) {\n    const st = [];\n    let maxArea = 0;\n    const n = heights.length;\n    for (let i = 0; i <= n; i++) {\n        const h = (i === n) ? 0 : heights[i];\n        while (st.length > 0 && h < heights[st[st.length - 1]]) {\n            const height = heights[st.pop()];\n            const width = st.length === 0 ? i : i - st[st.length - 1] - 1;\n            maxArea = Math.max(maxArea, height * width);\n        }\n        st.push(i);\n    }\n    return maxArea;\n}"
    },
    "notes": "Appending a virtual bar of height 0 at index `n` flushes all remaining stack elements."
  },
  {
    "id": "sq_12",
    "section": "stack-queue",
    "order": 12,
    "title": "Sliding Window Maximum",
    "difficulty": "Hard",
    "priority": "★★★ Must Do",
    "patterns": [
      "Monotonic Deque",
      "Sliding Window"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/sliding-window-maximum/",
    "videoUrl": "https://www.youtube.com/embed/DfljaUwZsOk",
    "visualizationType": "sliding-window",
    "description": "You are given an array of integers `nums`, there is a sliding window of size `k` which is moving from the very left of the array to the very right. Return the max sliding window.",
    "examples": [
      {
        "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
        "output": "[3,3,5,5,6,7]"
      },
      {
        "input": "nums = [1], k = 1",
        "output": "[1]"
      }
    ],
    "bruteForce": {
      "intuition": "For each window of size k, scan all k elements to find the maximum.",
      "timeComplexity": "O(N * K)",
      "spaceComplexity": "O(1)",
      "explanation": "Repeated scanning of overlapping windows."
    },
    "optimized": {
      "intuition": "Monotonic Decreasing Deque of indices: evict expired indices from front (< i - k + 1). Evict smaller elements from rear before inserting. Deque front is window max.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(K)",
      "explanation": "Each index is offered and polled from the deque at most once."
    },
    "solutions": {
      "cpp": "vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n    deque<int> dq;\n    vector<int> res;\n    for (int i = 0; i < nums.size(); i++) {\n        if (!dq.empty() && dq.front() < i - k + 1) dq.pop_front();\n        while (!dq.empty() && nums[dq.back()] < nums[i]) dq.pop_back();\n        dq.push_back(i);\n        if (i >= k - 1) res.push_back(nums[dq.front()]);\n    }\n    return res;\n}",
      "java": "public class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        int n = nums.length;\n        int[] res = new int[n - k + 1];\n        Deque<Integer> dq = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() < i - k + 1) dq.pollFirst();\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast();\n            dq.offerLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return res;\n    }\n}",
      "python": "def maxSlidingWindow(nums: list[int], k: int) -> list[int]:\n    dq = collections.deque()\n    res = []\n    for i, x in enumerate(nums):\n        if dq and dq[0] < i - k + 1: dq.popleft()\n        while dq and nums[dq[-1]] < x: dq.pop()\n        dq.append(i)\n        if i >= k - 1: res.append(nums[dq[0]])\n    return res",
      "javascript": "function maxSlidingWindow(nums, k) {\n    const dq = [];\n    const res = [];\n    for (let i = 0; i < nums.length; i++) {\n        if (dq.length > 0 && dq[0] < i - k + 1) dq.shift();\n        while (dq.length > 0 && nums[dq[dq.length - 1]] < nums[i]) dq.pop();\n        dq.push(i);\n        if (i >= k - 1) res.push(nums[dq[0]]);\n    }\n    return res;\n}"
    },
    "notes": "Crucial rule: store indices rather than raw values in the deque to verify expiry."
  },
  {
    "id": "sq_13",
    "section": "stack-queue",
    "order": 13,
    "title": "Design a circular queue",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Circular Buffer",
      "Modulo Indexing"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Facebook",
      "Twitter"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/design-circular-queue/",
    "videoUrl": "https://www.youtube.com/embed/aBbd4bxfl4Q",
    "visualizationType": "stack",
    "description": "Design your implementation of the circular queue. The circular queue is a linear data structure in which the operations are performed based on FIFO principle and the last position is connected back to the first position to make a circle.",
    "examples": [
      {
        "input": "MyCircularQueue(3), enQueue(1), enQueue(2), enQueue(3), enQueue(4), Rear(), isFull(), deQueue(), enQueue(4), Rear()",
        "output": "[true, true, true, false, 3, true, true, true, 4]"
      }
    ],
    "bruteForce": {
      "intuition": "Shift array elements forward on dequeue.",
      "timeComplexity": "O(N) dequeue",
      "spaceComplexity": "O(K)",
      "explanation": "Loses circular buffer advantages."
    },
    "optimized": {
      "intuition": "Use fixed-size array of capacity K with `head`, `tail`, and `count` variables.",
      "timeComplexity": "O(1) all operations",
      "spaceComplexity": "O(K)",
      "explanation": "tail = (tail + 1) % capacity on enQueue; head = (head + 1) % capacity on deQueue."
    },
    "solutions": {
      "cpp": "class MyCircularQueue {\n    vector<int> data;\n    int head, tail, count, cap;\npublic:\n    MyCircularQueue(int k) : data(k), head(0), tail(-1), count(0), cap(k) {}\n    bool enQueue(int value) {\n        if (isFull()) return false;\n        tail = (tail + 1) % cap;\n        data[tail] = value;\n        count++;\n        return true;\n    }\n    bool deQueue() {\n        if (isEmpty()) return false;\n        head = (head + 1) % cap;\n        count--;\n        return true;\n    }\n    int Front() { return isEmpty() ? -1 : data[head]; }\n    int Rear() { return isEmpty() ? -1 : data[tail]; }\n    bool isEmpty() { return count == 0; }\n    bool isFull() { return count == cap; }\n};",
      "java": "public class MyCircularQueue {\n    private int[] data;\n    private int head, tail, count, cap;\n    public MyCircularQueue(int k) {\n        data = new int[k];\n        cap = k;\n        head = 0;\n        tail = -1;\n        count = 0;\n    }\n    public boolean enQueue(int value) {\n        if (isFull()) return false;\n        tail = (tail + 1) % cap;\n        data[tail] = value;\n        count++;\n        return true;\n    }\n    public boolean deQueue() {\n        if (isEmpty()) return false;\n        head = (head + 1) % cap;\n        count--;\n        return true;\n    }\n    public int Front() { return isEmpty() ? -1 : data[head]; }\n    public int Rear() { return isEmpty() ? -1 : data[tail]; }\n    public boolean isEmpty() { return count == 0; }\n    public boolean isFull() { return count == cap; }\n}",
      "python": "class MyCircularQueue:\n    def __init__(self, k: int):\n        self.data = [0] * k\n        self.cap = k\n        self.head = 0\n        self.tail = -1\n        self.count = 0\n    def enQueue(self, value: int) -> bool:\n        if self.isFull(): return False\n        self.tail = (self.tail + 1) % self.cap\n        self.data[self.tail] = value\n        self.count += 1\n        return True\n    def deQueue(self) -> bool:\n        if self.isEmpty(): return False\n        self.head = (self.head + 1) % self.cap\n        self.count -= 1\n        return True\n    def Front(self) -> int:\n        return -1 if self.isEmpty() else self.data[self.head]\n    def Rear(self) -> int:\n        return -1 if self.isEmpty() else self.data[self.tail]\n    def isEmpty(self) -> bool:\n        return self.count == 0\n    def isFull(self) -> bool:\n        return self.count == self.cap",
      "javascript": "class MyCircularQueue {\n    constructor(k) {\n        this.data = new Array(k);\n        this.cap = k;\n        this.head = 0;\n        this.tail = -1;\n        this.count = 0;\n    }\n    enQueue(value) {\n        if (this.isFull()) return false;\n        this.tail = (this.tail + 1) % this.cap;\n        this.data[this.tail] = value;\n        this.count++;\n        return true;\n    }\n    deQueue() {\n        if (this.isEmpty()) return false;\n        this.head = (this.head + 1) % this.cap;\n        this.count--;\n        return true;\n    }\n    Front() { return this.isEmpty() ? -1 : this.data[this.head]; }\n    Rear() { return this.isEmpty() ? -1 : this.data[this.tail]; }\n    isEmpty() { return this.count === 0; }\n    isFull() { return this.count === this.cap; }\n}"
    },
    "notes": "Tracking an explicit `count` variable prevents ambiguity between queue full and queue empty states."
  }
];

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.STACK_PROBLEMS = STACK_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.STACK_PROBLEMS = STACK_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { STACK_PROBLEMS };
}
