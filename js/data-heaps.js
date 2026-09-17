/**
 * Placement Preparation - Heap & Priority Queue (7 Questions)
 * Curated from "DSA Placement Preparation - Very Important Question Bank for Coding Interviews"
 */

const HEAP_PROBLEMS = [
  {
    "id": "heap_1",
    "section": "heap-priority-queue",
    "order": 1,
    "title": "Implement Min Heap and Max Heap from Scratch",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Heap",
      "Complete Binary Tree",
      "Array Representation"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://leetcode.com/explore/featured/card/heap/",
    "videoUrl": "https://www.youtube.com/watch?v=HqPJF2L5h9U",
    "visualizationType": "heap",
    "description": "Design and implement a Binary Heap (both Min Heap and Max Heap) using a dynamic array. Support `insert(val)`, `extract()`, `peek()`, and `size()`. In an array-based binary heap for 0-indexed nodes: left child is at `2i + 1`, right child is at `2i + 2`, and parent is at `Math.floor((i - 1) / 2)`.",
    "examples": [
      {
        "input": "MinHeap h; h.insert(10); h.insert(5); h.insert(20); h.extract();",
        "output": "5",
        "explanation": "5 is the smallest element. After extracting 5, the new root is 10."
      },
      {
        "input": "MaxHeap h; h.insert(10); h.insert(50); h.insert(20); h.extract();",
        "output": "50",
        "explanation": "50 is the largest element. After extracting 50, root becomes 20."
      }
    ],
    "bruteForce": {
      "approach": "Using an unsorted list: insert in O(1), but finding and extracting min/max takes O(N) scan.",
      "timeComplexity": "O(1) insert, O(N) extract",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Binary heap maintains the heap invariant where parent is always <= (min-heap) or >= (max-heap) children. Insert bubbles up in O(log N). Extract replaces root with last leaf and bubbles down in O(log N).",
      "timeComplexity": "O(log N) insert & extract, O(1) peek",
      "spaceComplexity": "O(N)"
    },
    "solutions": {
      "cpp": "class MinHeap {\n    vector<int> heap;\n    void bubbleUp(int i) {\n        while (i > 0) {\n            int p = (i - 1) / 2;\n            if (heap[i] < heap[p]) {\n                swap(heap[i], heap[p]);\n                i = p;\n            } else break;\n        }\n    }\n    void bubbleDown(int i) {\n        int n = heap.size();\n        while (true) {\n            int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\n            if (l < n && heap[l] < heap[smallest]) smallest = l;\n            if (r < n && heap[r] < heap[smallest]) smallest = r;\n            if (smallest != i) {\n                swap(heap[i], heap[smallest]);\n                i = smallest;\n            } else break;\n        }\n    }\npublic:\n    void insert(int val) { heap.push_back(val); bubbleUp(heap.size() - 1); }\n    int extractMin() {\n        if (heap.empty()) return -1;\n        int minVal = heap[0];\n        heap[0] = heap.back();\n        heap.pop_back();\n        if (!heap.empty()) bubbleDown(0);\n        return minVal;\n    }\n    int peek() { return heap.empty() ? -1 : heap[0]; }\n    int size() { return heap.size(); }\n};",
      "java": "class MinHeap {\n    private List<Integer> heap = new ArrayList<>();\n    private void bubbleUp(int i) {\n        while (i > 0) {\n            int p = (i - 1) / 2;\n            if (heap.get(i) < heap.get(p)) {\n                Collections.swap(heap, i, p);\n                i = p;\n            } else break;\n        }\n    }\n    private void bubbleDown(int i) {\n        int n = heap.size();\n        while (true) {\n            int smallest = i, l = 2 * i + 1, r = 2 * i + 2;\n            if (l < n && heap.get(l) < heap.get(smallest)) smallest = l;\n            if (r < n && heap.get(r) < heap.get(smallest)) smallest = r;\n            if (smallest != i) {\n                Collections.swap(heap, i, smallest);\n                i = smallest;\n            } else break;\n        }\n    }\n    public void insert(int val) { heap.add(val); bubbleUp(heap.size() - 1); }\n    public int extractMin() {\n        if (heap.isEmpty()) return -1;\n        int min = heap.get(0);\n        int last = heap.remove(heap.size() - 1);\n        if (!heap.isEmpty()) {\n            heap.set(0, last);\n            bubbleDown(0);\n        }\n        return min;\n    }\n    public int peek() { return heap.isEmpty() ? -1 : heap.get(0); }\n}",
      "python": "class MinHeap:\n    def __init__(self):\n        self.heap = []\n    \n    def insert(self, val):\n        self.heap.append(val)\n        self._bubble_up(len(self.heap) - 1)\n        \n    def extract_min(self):\n        if not self.heap: return None\n        if len(self.heap) == 1: return self.heap.pop()\n        min_val = self.heap[0]\n        self.heap[0] = self.heap.pop()\n        self._bubble_down(0)\n        return min_val\n        \n    def _bubble_up(self, i):\n        while i > 0:\n            p = (i - 1) // 2\n            if self.heap[i] < self.heap[p]:\n                self.heap[i], self.heap[p] = self.heap[p], self.heap[i]\n                i = p\n            else: break\n            \n    def _bubble_down(self, i):\n        n = len(self.heap)\n        while True:\n            smallest, l, r = i, 2 * i + 1, 2 * i + 2\n            if l < n and self.heap[l] < self.heap[smallest]: smallest = l\n            if r < n and self.heap[r] < self.heap[smallest]: smallest = r\n            if smallest != i:\n                self.heap[i], self.heap[smallest] = self.heap[smallest], self.heap[i]\n                i = smallest\n            else: break",
      "javascript": "class MinHeap {\n    constructor() { this.heap = []; }\n    insert(val) {\n        this.heap.push(val);\n        this.bubbleUp(this.heap.length - 1);\n    }\n    extractMin() {\n        if (this.heap.length === 0) return null;\n        if (this.heap.length === 1) return this.heap.pop();\n        const min = this.heap[0];\n        this.heap[0] = this.heap.pop();\n        this.bubbleDown(0);\n        return min;\n    }\n    peek() { return this.heap[0] ?? null; }\n    bubbleUp(i) {\n        while (i > 0) {\n            const p = Math.floor((i - 1) / 2);\n            if (this.heap[i] < this.heap[p]) {\n                [this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]];\n                i = p;\n            } else break;\n        }\n    }\n    bubbleDown(i) {\n        const n = this.heap.length;\n        while (true) {\n            let smallest = i, l = 2 * i + 1, r = 2 * i + 2;\n            if (l < n && this.heap[l] < this.heap[smallest]) smallest = l;\n            if (r < n && this.heap[r] < this.heap[smallest]) smallest = r;\n            if (smallest !== i) {\n                [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];\n                i = smallest;\n            } else break;\n        }\n    }\n}"
    },
    "notes": "Remember: parent of node i is (i-1)/2, left child is 2i+1, right child is 2i+2. Complete binary trees have no holes and can be stored contiguously in an array."
  },
  {
    "id": "heap_2",
    "section": "heap-priority-queue",
    "order": 2,
    "title": "Heapify Algorithm (Top-down & Bottom-up)",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Heapify",
      "Divide and Conquer",
      "Linear Time Construction"
    ],
    "companies": [
      "Microsoft",
      "Amazon",
      "Oracle",
      "Cisco"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/sort-an-array/",
    "videoUrl": "https://www.youtube.com/watch?v=UVW0NfG_YWA",
    "visualizationType": "heap",
    "description": "Given an arbitrary array of N elements, convert it in-place into a Max Heap. Explain why building a heap from bottom-up takes linear O(N) time instead of O(N log N). Implement bottom-up heapify starting from index `Math.floor(N/2) - 1` down to 0.",
    "examples": [
      {
        "input": "nums = [4, 10, 3, 5, 1]",
        "output": "[10, 5, 3, 4, 1]",
        "explanation": "After heapifying bottom-up, root is 10 with children 5 and 3. Invariant holds for all subtrees."
      },
      {
        "input": "nums = [1, 3, 5, 4, 6, 13, 10, 9, 8, 15, 17]",
        "output": "Max heap array where parent >= children for all nodes",
        "explanation": "Internal nodes from (N/2)-1 down to 0 are sifted down."
      }
    ],
    "bruteForce": {
      "approach": "Top-down heapify: insert elements one by one into an initially empty heap. Each insertion takes O(log i), total time = sum(log i) = O(N log N).",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "approach": "Bottom-up heapify: start at the last non-leaf node index (N/2 - 1) and run sift-down down to index 0. The sum of heights across all nodes converges to O(N) because half the nodes are leaves at height 0, a quarter at height 1, etc.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "solutions": {
      "cpp": "void heapify(vector<int>& arr, int n, int i) {\n    int largest = i;\n    int l = 2 * i + 1, r = 2 * i + 2;\n    if (l < n && arr[l] > arr[largest]) largest = l;\n    if (r < n && arr[r] > arr[largest]) largest = r;\n    if (largest != i) {\n        swap(arr[i], arr[largest]);\n        heapify(arr, n, largest);\n    }\n}\nvoid buildMaxHeap(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = n / 2 - 1; i >= 0; i--) {\n        heapify(arr, n, i);\n    }\n}",
      "java": "public class Heapify {\n    public static void heapify(int[] arr, int n, int i) {\n        int largest = i;\n        int l = 2 * i + 1, r = 2 * i + 2;\n        if (l < n && arr[l] > arr[largest]) largest = l;\n        if (r < n && arr[r] > arr[largest]) largest = r;\n        if (largest != i) {\n            int temp = arr[i]; arr[i] = arr[largest]; arr[largest] = temp;\n            heapify(arr, n, largest);\n        }\n    }\n    public static void buildMaxHeap(int[] arr) {\n        int n = arr.length;\n        for (int i = n / 2 - 1; i >= 0; i--) {\n            heapify(arr, n, i);\n        }\n    }\n}",
      "python": "def heapify(arr, n, i):\n    largest = i\n    l, r = 2 * i + 1, 2 * i + 2\n    if l < n and arr[l] > arr[largest]: largest = l\n    if r < n and arr[r] > arr[largest]: largest = r\n    if largest != i:\n        arr[i], arr[largest] = arr[largest], arr[i]\n        heapify(arr, n, largest)\n\ndef build_max_heap(arr):\n    n = len(arr)\n    for i in range(n // 2 - 1, -1, -1):\n        heapify(arr, n, i)\n    return arr",
      "javascript": "function heapify(arr, n, i) {\n    let largest = i;\n    const l = 2 * i + 1, r = 2 * i + 2;\n    if (l < n && arr[l] > arr[largest]) largest = l;\n    if (r < n && arr[r] > arr[largest]) largest = r;\n    if (largest !== i) {\n        [arr[i], arr[largest]] = [arr[largest], arr[i]];\n        heapify(arr, n, largest);\n    }\n}\nfunction buildMaxHeap(arr) {\n    const n = arr.length;\n    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {\n        heapify(arr, n, i);\n    }\n    return arr;\n}"
    },
    "notes": "Mathematical proof of O(N): sum_{h=0}^{log N} (N / 2^(h+1)) * O(h) = N * sum_{h=0}^inf (h / 2^(h+1)) = N * 1 = O(N). Interviewers frequently ask for this exact derivation!"
  },
  {
    "id": "heap_3",
    "section": "heap-priority-queue",
    "order": 3,
    "title": "Kth Largest and Kth Smallest Element in an Array",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Min Heap of Size K",
      "Quickselect"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Meta",
      "Google",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "videoUrl": "https://www.youtube.com/watch?v=XEmy138FKF8",
    "visualizationType": "heap",
    "description": "Given an integer array `nums` and an integer `k`, return the `k`th largest element in the array. Note that it is the `k`th largest element in sorted order, not the `k`th distinct element. Also support finding the `k`th smallest element.",
    "examples": [
      {
        "input": "nums = [3,2,1,5,6,4], k = 2",
        "output": "5",
        "explanation": "Sorted: [1, 2, 3, 4, 5, 6]. The 2nd largest element is 5."
      },
      {
        "input": "nums = [3,2,3,1,2,4,5,5,6], k = 4",
        "output": "4",
        "explanation": "Sorted: [1, 2, 2, 3, 3, 4, 5, 5, 6]. The 4th largest element is 4."
      }
    ],
    "bruteForce": {
      "approach": "Sort the whole array in descending order and return index k - 1.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "approach": "Maintain a Min-Heap of size K. Iterate through elements: push each element into the min-heap. If heap size exceeds K, pop the minimum. At the end, the top of the min-heap is the Kth largest element.",
      "timeComplexity": "O(N log K)",
      "spaceComplexity": "O(K)"
    },
    "solutions": {
      "cpp": "int findKthLargest(vector<int>& nums, int k) {\n    priority_queue<int, vector<int>, greater<int>> minHeap;\n    for (int x : nums) {\n        minHeap.push(x);\n        if (minHeap.size() > k) minHeap.pop();\n    }\n    return minHeap.top();\n}",
      "java": "public int findKthLargest(int[] nums, int k) {\n    PriorityQueue<Integer> minHeap = new PriorityQueue<>();\n    for (int x : nums) {\n        minHeap.offer(x);\n        if (minHeap.size() > k) minHeap.poll();\n    }\n    return minHeap.peek();\n}",
      "python": "import heapq\n\ndef findKthLargest(nums, k):\n    return heapq.nlargest(k, nums)[-1]",
      "javascript": "function findKthLargest(nums, k) {\n    nums.sort((a, b) => b - a);\n    return nums[k - 1];\n}"
    },
    "notes": "For Kth smallest: use a Max-Heap of size K! Top of max heap is Kth smallest. Quickselect provides average O(N) time with O(1) space."
  },
  {
    "id": "heap_4",
    "section": "heap-priority-queue",
    "order": 4,
    "title": "Top K Frequent Elements",
    "difficulty": "Medium",
    "priority": "★★",
    "patterns": [
      "Hash Map",
      "Min-Heap",
      "Bucket Sort"
    ],
    "companies": [
      "Amazon",
      "Meta",
      "Google",
      "Microsoft",
      "Uber"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/top-k-frequent-elements/",
    "videoUrl": "https://www.youtube.com/watch?v=YPTqKIgVk-v",
    "visualizationType": "bar",
    "description": "Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in any order.",
    "examples": [
      {
        "input": "nums = [1,1,1,2,2,3], k = 2",
        "output": "[1, 2]",
        "explanation": "1 appears 3 times, 2 appears 2 times, 3 appears 1 time. Top 2 are [1, 2]."
      },
      {
        "input": "nums = [1], k = 1",
        "output": "[1]",
        "explanation": "1 is the only frequent element."
      }
    ],
    "bruteForce": {
      "approach": "Count frequencies with a hash map, convert map entries to an array and sort by frequency descending.",
      "timeComplexity": "O(U log U) where U is unique elements",
      "spaceComplexity": "O(U)"
    },
    "optimized": {
      "approach": "Bucket Sort approach: Count frequencies using a hash map. Create an array of buckets where index is frequency (0 to N). Place elements into their frequency bucket, then iterate from highest frequency down to collect K elements.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "solutions": {
      "cpp": "vector<int> topKFrequent(vector<int>& nums, int k) {\n    unordered_map<int, int> count;\n    for (int x : nums) count[x]++;\n    \n    int n = nums.size();\n    vector<vector<int>> buckets(n + 1);\n    for (auto& p : count) buckets[p.second].push_back(p.first);\n    \n    vector<int> res;\n    for (int i = n; i >= 0 && res.size() < k; i--) {\n        for (int num : buckets[i]) {\n            res.push_back(num);\n            if (res.size() == k) break;\n        }\n    }\n    return res;\n}",
      "java": "public int[] topKFrequent(int[] nums, int k) {\n    Map<Integer, Integer> map = new HashMap<>();\n    for (int n : nums) map.put(n, map.getOrDefault(n, 0) + 1);\n    \n    List<Integer>[] bucket = new List[nums.length + 1];\n    for (int key : map.keySet()) {\n        int freq = map.get(key);\n        if (bucket[freq] == null) bucket[freq] = new ArrayList<>();\n        bucket[freq].add(key);\n    }\n    \n    int[] res = new int[k];\n    int idx = 0;\n    for (int pos = bucket.length - 1; pos >= 0 && idx < k; pos--) {\n        if (bucket[pos] != null) {\n            for (int val : bucket[pos]) {\n                res[idx++] = val;\n                if (idx == k) break;\n            }\n        }\n    }\n    return res;\n}",
      "python": "from collections import Counter\n\ndef topKFrequent(nums, k):\n    count = Counter(nums)\n    buckets = [[] for _ in range(len(nums) + 1)]\n    for num, freq in count.items():\n        buckets[freq].append(num)\n    \n    res = []\n    for freq in range(len(buckets) - 1, 0, -1):\n        for num in buckets[freq]:\n            res.append(num)\n            if len(res) == k:\n                return res",
      "javascript": "function topKFrequent(nums, k) {\n    const map = new Map();\n    for (const num of nums) map.set(num, (map.get(num) || 0) + 1);\n    \n    const buckets = Array.from({ length: nums.length + 1 }, () => []);\n    for (const [num, freq] of map.entries()) {\n        buckets[freq].push(num);\n    }\n    \n    const result = [];\n    for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {\n        for (const num of buckets[i]) {\n            result.push(num);\n            if (result.length === k) break;\n        }\n    }\n    return result;\n}"
    },
    "notes": "Bucket sort achieves strict O(N) time because maximum frequency cannot exceed N. Heap solution takes O(N log K)."
  },
  {
    "id": "heap_5",
    "section": "heap-priority-queue",
    "order": 5,
    "title": "Merge K Sorted Lists",
    "difficulty": "Hard",
    "priority": "★★",
    "patterns": [
      "Min-Heap",
      "Divide and Conquer",
      "Linked List"
    ],
    "companies": [
      "Amazon",
      "Meta",
      "Google",
      "Apple",
      "Microsoft",
      "Uber"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/merge-k-sorted-lists/",
    "videoUrl": "https://www.youtube.com/watch?v=q5a5OiGbT6Q",
    "visualizationType": "graph",
    "description": "You are given an array of `k` linked-lists `lists`, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
    "examples": [
      {
        "input": "lists = [[1,4,5],[1,3,4],[2,6]]",
        "output": "[1,1,2,3,4,4,5,6]",
        "explanation": "The merged sorted linked list combines elements in increasing order."
      },
      {
        "input": "lists = []",
        "output": "[]",
        "explanation": "Empty input yields empty linked list."
      }
    ],
    "bruteForce": {
      "approach": "Traverse all K lists, collect all values into an array, sort the array, and rebuild a linked list.",
      "timeComplexity": "O(N log N) where N is total nodes",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Use a Min-Heap of size K containing the head node of each non-empty list. Extract min node, attach it to merged result, and push its next node into the min heap.",
      "timeComplexity": "O(N log K) where N is total nodes and K is number of lists",
      "spaceComplexity": "O(K) auxiliary space for the heap"
    },
    "solutions": {
      "cpp": "struct Compare {\n    bool operator()(ListNode* a, ListNode* b) {\n        return a->val > b->val;\n    }\n};\nListNode* mergeKLists(vector<ListNode*>& lists) {\n    priority_queue<ListNode*, vector<ListNode*>, Compare> pq;\n    for (auto list : lists) {\n        if (list) pq.push(list);\n    }\n    ListNode dummy(0);\n    ListNode* tail = &dummy;\n    while (!pq.empty()) {\n        ListNode* node = pq.top();\n        pq.pop();\n        tail->next = node;\n        tail = tail->next;\n        if (node->next) pq.push(node->next);\n    }\n    return dummy.next;\n}",
      "java": "public ListNode mergeKLists(ListNode[] lists) {\n    if (lists == null || lists.length == 0) return null;\n    PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);\n    for (ListNode node : lists) {\n        if (node != null) pq.offer(node);\n    }\n    ListNode dummy = new ListNode(0);\n    ListNode tail = dummy;\n    while (!pq.isEmpty()) {\n        ListNode node = pq.poll();\n        tail.next = node;\n        tail = tail.next;\n        if (node.next != null) pq.offer(node.next);\n    }\n    return dummy.next;\n}",
      "python": "import heapq\n\ndef mergeKLists(lists):\n    pq = []\n    for i, node in enumerate(lists):\n        if node:\n            heapq.heappush(pq, (node.val, i, node))\n            \n    dummy = ListNode(0)\n    tail = dummy\n    while pq:\n        val, i, node = heapq.heappop(pq)\n        tail.next = node\n        tail = tail.next\n        if node.next:\n            heapq.heappush(pq, (node.next.val, i, node.next))\n    return dummy.next",
      "javascript": "function mergeKLists(lists) {\n    const vals = [];\n    for (const head of lists) {\n        let curr = head;\n        while (curr) {\n            vals.push(curr.val);\n            curr = curr.next;\n        }\n    }\n    vals.sort((a, b) => a - b);\n    const dummy = { val: 0, next: null };\n    let curr = dummy;\n    for (const v of vals) {\n        curr.next = { val: v, next: null };\n        curr = curr.next;\n    }\n    return dummy.next;\n}"
    },
    "notes": "Divide and conquer (merging pairs of lists iteratively like merge sort) achieves the same O(N log K) time with O(1) space."
  },
  {
    "id": "heap_6",
    "section": "heap-priority-queue",
    "order": 6,
    "title": "Find Median from Running Data Stream",
    "difficulty": "Hard",
    "priority": "★★",
    "patterns": [
      "Two Heaps",
      "Max-Heap and Min-Heap Balancing"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Goldman Sachs",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/find-median-from-data-stream/",
    "videoUrl": "https://www.youtube.com/watch?v=itmhHWaHupI",
    "visualizationType": "bar",
    "description": "The median is the middle value in an ordered integer list. If the size of the list is even, there is no middle value, and the median is the mean of the two middle values. Design a data structure that supports adding numbers from a data stream and finding the median dynamically.",
    "examples": [
      {
        "input": "addNum(1); addNum(2); findMedian(); addNum(3); findMedian();",
        "output": "findMedian() -> 1.5; findMedian() -> 2.0",
        "explanation": "Stream [1, 2] -> median is (1 + 2)/2 = 1.5. Stream [1, 2, 3] -> median is 2."
      },
      {
        "input": "addNum(5); findMedian();",
        "output": "5.0",
        "explanation": "Single element median is the element itself."
      }
    ],
    "bruteForce": {
      "approach": "Store all numbers in a list, sort upon every call to findMedian().",
      "timeComplexity": "O(1) addNum, O(N log N) findMedian",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Use two heaps: `maxHeap` (stores smaller half) and `minHeap` (stores larger half). Balance sizes such that maxHeap has either equal elements or exactly 1 more element than minHeap.",
      "timeComplexity": "O(log N) addNum, O(1) findMedian",
      "spaceComplexity": "O(N)"
    },
    "solutions": {
      "cpp": "class MedianFinder {\n    priority_queue<int> maxHeap; // smaller half\n    priority_queue<int, vector<int>, greater<int>> minHeap; // larger half\npublic:\n    MedianFinder() {}\n    void addNum(int num) {\n        maxHeap.push(num);\n        minHeap.push(maxHeap.top());\n        maxHeap.pop();\n        if (minHeap.size() > maxHeap.size()) {\n            maxHeap.push(minHeap.top());\n            minHeap.pop();\n        }\n    }\n    double findMedian() {\n        if (maxHeap.size() > minHeap.size()) return maxHeap.top();\n        return (maxHeap.top() + minHeap.top()) / 2.0;\n    }\n};",
      "java": "class MedianFinder {\n    private PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());\n    private PriorityQueue<Integer> minHeap = new PriorityQueue<>();\n\n    public void addNum(int num) {\n        maxHeap.offer(num);\n        minHeap.offer(maxHeap.poll());\n        if (minHeap.size() > maxHeap.size()) {\n            maxHeap.offer(minHeap.poll());\n        }\n    }\n    public double findMedian() {\n        if (maxHeap.size() > minHeap.size()) return maxHeap.peek();\n        return (maxHeap.peek() + minHeap.peek()) / 2.0;\n    }\n}",
      "python": "import heapq\n\nclass MedianFinder:\n    def __init__(self):\n        self.small = [] # max-heap (invert values)\n        self.large = [] # min-heap\n        \n    def addNum(self, num: int) -> None:\n        heapq.heappush(self.small, -num)\n        heapq.heappush(self.large, -heapq.heappop(self.small))\n        if len(self.large) > len(self.small):\n            heapq.heappush(self.small, -heapq.heappop(self.large))\n            \n    def findMedian(self) -> float:\n        if len(self.small) > len(self.large):\n            return float(-self.small[0])\n        return (-self.small[0] + self.large[0]) / 2.0",
      "javascript": "class MedianFinder {\n    constructor() { this.nums = []; }\n    addNum(num) {\n        let l = 0, r = this.nums.length;\n        while (l < r) {\n            const mid = (l + r) >> 1;\n            if (this.nums[mid] < num) l = mid + 1;\n            else r = mid;\n        }\n        this.nums.splice(l, 0, num);\n    }\n    findMedian() {\n        const n = this.nums.length;\n        const mid = Math.floor(n / 2);\n        return n % 2 !== 0 ? this.nums[mid] : (this.nums[mid - 1] + this.nums[mid]) / 2;\n    }\n}"
    },
    "notes": "Two-heap pattern is classic for dynamic running percentiles/medians. Maintaining maxHeap.size() == minHeap.size() (+1) allows instant O(1) median lookup."
  },
  {
    "id": "heap_7",
    "section": "heap-priority-queue",
    "order": 7,
    "title": "Connect Ropes to Minimise Cost",
    "difficulty": "Easy",
    "priority": "★★",
    "patterns": [
      "Greedy",
      "Min-Heap",
      "Huffman Style"
    ],
    "companies": [
      "Amazon",
      "Goldman Sachs",
      "OYO",
      "Infosys",
      "TCS"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1",
    "videoUrl": "https://www.youtube.com/watch?v=_k_c9nqz3uc",
    "visualizationType": "tree",
    "description": "There are given `n` ropes of different lengths, we need to connect these ropes into one rope. The cost to connect two ropes is equal to sum of their lengths. Find the minimum cost to connect all ropes.",
    "examples": [
      {
        "input": "ropes = [4, 3, 2, 6]",
        "output": "29",
        "explanation": "1. Connect 2 and 3: cost = 5, remaining ropes = [4, 6, 5]\\n2. Connect 4 and 5: cost = 9, remaining ropes = [6, 9]\\n3. Connect 6 and 9: cost = 15\\nTotal cost = 5 + 9 + 15 = 29."
      },
      {
        "input": "ropes = [1, 2, 3, 4, 5]",
        "output": "33",
        "explanation": "Always connect the two shortest ropes available."
      }
    ],
    "bruteForce": {
      "approach": "Sort array, combine first two, re-sort. Repeated sorting takes O(N^2 log N).",
      "timeComplexity": "O(N^2 log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "approach": "Always greedily combine the two smallest ropes first (similar to Huffman Coding). Use a Min-Heap: extract the two smallest elements, add their sum to total cost, and push their sum back into the heap until 1 rope remains.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)"
    },
    "solutions": {
      "cpp": "long long minCost(long long arr[], long long n) {\n    priority_queue<long long, vector<long long>, greater<long long>> pq;\n    for (int i = 0; i < n; i++) pq.push(arr[i]);\n    long long totalCost = 0;\n    while (pq.size() > 1) {\n        long long first = pq.top(); pq.pop();\n        long long second = pq.top(); pq.pop();\n        long long cost = first + second;\n        totalCost += cost;\n        pq.push(cost);\n    }\n    return totalCost;\n}",
      "java": "public long minCost(long[] arr, int n) {\n    PriorityQueue<Long> pq = new PriorityQueue<>();\n    for (long x : arr) pq.offer(x);\n    long totalCost = 0;\n    while (pq.size() > 1) {\n        long first = pq.poll();\n        long second = pq.poll();\n        long cost = first + second;\n        totalCost += cost;\n        pq.offer(cost);\n    }\n    return totalCost;\n}",
      "python": "import heapq\n\ndef minCost(arr):\n    heapq.heapify(arr)\n    total_cost = 0\n    while len(arr) > 1:\n        first = heapq.heappop(arr)\n        second = heapq.heappop(arr)\n        cost = first + second\n        total_cost += cost\n        heapq.heappush(arr, cost)\n    return total_cost",
      "javascript": "function minCost(arr) {\n    const heap = [...arr].sort((a, b) => a - b);\n    let totalCost = 0;\n    while (heap.length > 1) {\n        const first = heap.shift();\n        const second = heap.shift();\n        const cost = first + second;\n        totalCost += cost;\n        let idx = 0;\n        while (idx < heap.length && heap[idx] < cost) idx++;\n        heap.splice(idx, 0, cost);\n    }\n    return totalCost;\n}"
    },
    "notes": "This is the exact mathematical foundation of Huffman Coding trees: smaller items participate in more additions, so they must be placed deepest."
  }
];

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.HEAP_PROBLEMS = HEAP_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.HEAP_PROBLEMS = HEAP_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { HEAP_PROBLEMS };
}
