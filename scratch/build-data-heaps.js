const fs = require('fs');
const path = require('path');

const HEAP_PROBLEMS = [
  {
    id: "heap_1",
    section: "heap-priority-queue",
    order: 1,
    title: "Implement Min Heap and Max Heap from Scratch",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Heap", "Complete Binary Tree", "Array Representation"],
    companies: ["Amazon", "Microsoft", "Google", "Goldman Sachs"],
    leetcodeUrl: "https://leetcode.com/explore/featured/card/heap/",
    videoUrl: "https://www.youtube.com/watch?v=HqPJF2L5h9U",
    visualizationType: "heap",
    description: "Design and implement a Binary Heap (both Min Heap and Max Heap) using a dynamic array. Support `insert(val)`, `extract()`, `peek()`, and `size()`. In an array-based binary heap for 0-indexed nodes: left child is at `2i + 1`, right child is at `2i + 2`, and parent is at `Math.floor((i - 1) / 2)`.",
    examples: [
      {
        input: "MinHeap h; h.insert(10); h.insert(5); h.insert(20); h.extract();",
        output: "5",
        explanation: "5 is the smallest element. After extracting 5, the new root is 10."
      },
      {
        input: "MaxHeap h; h.insert(10); h.insert(50); h.insert(20); h.extract();",
        output: "50",
        explanation: "50 is the largest element. After extracting 50, root becomes 20."
      }
    ],
    bruteForce: {
      approach: "Using an unsorted list: insert in O(1), but finding and extracting min/max takes O(N) scan.",
      timeComplexity: "O(1) insert, O(N) extract",
      spaceComplexity: "O(N)"
    },
    optimized: {
      approach: "Binary heap maintains the heap invariant where parent is always <= (min-heap) or >= (max-heap) children. Insert bubbles up in O(log N). Extract replaces root with last leaf and bubbles down in O(log N).",
      timeComplexity: "O(log N) insert & extract, O(1) peek",
      spaceComplexity: "O(N)"
    },
    solutions: {
      cpp: `class MinHeap {
    vector<int> heap;
    void bubbleUp(int i) {
        while (i > 0) {
            int p = (i - 1) / 2;
            if (heap[i] < heap[p]) {
                swap(heap[i], heap[p]);
                i = p;
            } else break;
        }
    }
    void bubbleDown(int i) {
        int n = heap.size();
        while (true) {
            int smallest = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && heap[l] < heap[smallest]) smallest = l;
            if (r < n && heap[r] < heap[smallest]) smallest = r;
            if (smallest != i) {
                swap(heap[i], heap[smallest]);
                i = smallest;
            } else break;
        }
    }
public:
    void insert(int val) { heap.push_back(val); bubbleUp(heap.size() - 1); }
    int extractMin() {
        if (heap.empty()) return -1;
        int minVal = heap[0];
        heap[0] = heap.back();
        heap.pop_back();
        if (!heap.empty()) bubbleDown(0);
        return minVal;
    }
    int peek() { return heap.empty() ? -1 : heap[0]; }
    int size() { return heap.size(); }
};`,
      java: `class MinHeap {
    private List<Integer> heap = new ArrayList<>();
    private void bubbleUp(int i) {
        while (i > 0) {
            int p = (i - 1) / 2;
            if (heap.get(i) < heap.get(p)) {
                Collections.swap(heap, i, p);
                i = p;
            } else break;
        }
    }
    private void bubbleDown(int i) {
        int n = heap.size();
        while (true) {
            int smallest = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && heap.get(l) < heap.get(smallest)) smallest = l;
            if (r < n && heap.get(r) < heap.get(smallest)) smallest = r;
            if (smallest != i) {
                Collections.swap(heap, i, smallest);
                i = smallest;
            } else break;
        }
    }
    public void insert(int val) { heap.add(val); bubbleUp(heap.size() - 1); }
    public int extractMin() {
        if (heap.isEmpty()) return -1;
        int min = heap.get(0);
        int last = heap.remove(heap.size() - 1);
        if (!heap.isEmpty()) {
            heap.set(0, last);
            bubbleDown(0);
        }
        return min;
    }
    public int peek() { return heap.isEmpty() ? -1 : heap.get(0); }
}`,
      python: `class MinHeap:
    def __init__(self):
        self.heap = []
    
    def insert(self, val):
        self.heap.append(val)
        self._bubble_up(len(self.heap) - 1)
        
    def extract_min(self):
        if not self.heap: return None
        if len(self.heap) == 1: return self.heap.pop()
        min_val = self.heap[0]
        self.heap[0] = self.heap.pop()
        self._bubble_down(0)
        return min_val
        
    def _bubble_up(self, i):
        while i > 0:
            p = (i - 1) // 2
            if self.heap[i] < self.heap[p]:
                self.heap[i], self.heap[p] = self.heap[p], self.heap[i]
                i = p
            else: break
            
    def _bubble_down(self, i):
        n = len(self.heap)
        while True:
            smallest, l, r = i, 2 * i + 1, 2 * i + 2
            if l < n and self.heap[l] < self.heap[smallest]: smallest = l
            if r < n and self.heap[r] < self.heap[smallest]: smallest = r
            if smallest != i:
                self.heap[i], self.heap[smallest] = self.heap[smallest], self.heap[i]
                i = smallest
            else: break`,
      javascript: `class MinHeap {
    constructor() { this.heap = []; }
    insert(val) {
        this.heap.push(val);
        this.bubbleUp(this.heap.length - 1);
    }
    extractMin() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();
        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.bubbleDown(0);
        return min;
    }
    peek() { return this.heap[0] ?? null; }
    bubbleUp(i) {
        while (i > 0) {
            const p = Math.floor((i - 1) / 2);
            if (this.heap[i] < this.heap[p]) {
                [this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]];
                i = p;
            } else break;
        }
    }
    bubbleDown(i) {
        const n = this.heap.length;
        while (true) {
            let smallest = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && this.heap[l] < this.heap[smallest]) smallest = l;
            if (r < n && this.heap[r] < this.heap[smallest]) smallest = r;
            if (smallest !== i) {
                [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
                i = smallest;
            } else break;
        }
    }
}`
    },
    notes: "Remember: parent of node i is (i-1)/2, left child is 2i+1, right child is 2i+2. Complete binary trees have no holes and can be stored contiguously in an array."
  },
  {
    id: "heap_2",
    section: "heap-priority-queue",
    order: 2,
    title: "Heapify Algorithm (Top-down & Bottom-up)",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Heapify", "Divide and Conquer", "Linear Time Construction"],
    companies: ["Microsoft", "Amazon", "Oracle", "Cisco"],
    leetcodeUrl: "https://leetcode.com/problems/sort-an-array/",
    videoUrl: "https://www.youtube.com/watch?v=UVW0NfG_YWA",
    visualizationType: "heap",
    description: "Given an arbitrary array of N elements, convert it in-place into a Max Heap. Explain why building a heap from bottom-up takes linear O(N) time instead of O(N log N). Implement bottom-up heapify starting from index `Math.floor(N/2) - 1` down to 0.",
    examples: [
      {
        input: "nums = [4, 10, 3, 5, 1]",
        output: "[10, 5, 3, 4, 1]",
        explanation: "After heapifying bottom-up, root is 10 with children 5 and 3. Invariant holds for all subtrees."
      },
      {
        input: "nums = [1, 3, 5, 4, 6, 13, 10, 9, 8, 15, 17]",
        output: "Max heap array where parent >= children for all nodes",
        explanation: "Internal nodes from (N/2)-1 down to 0 are sifted down."
      }
    ],
    bruteForce: {
      approach: "Top-down heapify: insert elements one by one into an initially empty heap. Each insertion takes O(log i), total time = sum(log i) = O(N log N).",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)"
    },
    optimized: {
      approach: "Bottom-up heapify: start at the last non-leaf node index (N/2 - 1) and run sift-down down to index 0. The sum of heights across all nodes converges to O(N) because half the nodes are leaves at height 0, a quarter at height 1, etc.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)"
    },
    solutions: {
      cpp: `void heapify(vector<int>& arr, int n, int i) {
    int largest = i;
    int l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;
    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}
void buildMaxHeap(vector<int>& arr) {
    int n = arr.size();
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
}`,
      java: `public class Heapify {
    public static void heapify(int[] arr, int n, int i) {
        int largest = i;
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && arr[l] > arr[largest]) largest = l;
        if (r < n && arr[r] > arr[largest]) largest = r;
        if (largest != i) {
            int temp = arr[i]; arr[i] = arr[largest]; arr[largest] = temp;
            heapify(arr, n, largest);
        }
    }
    public static void buildMaxHeap(int[] arr) {
        int n = arr.length;
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(arr, n, i);
        }
    }
}`,
      python: `def heapify(arr, n, i):
    largest = i
    l, r = 2 * i + 1, 2 * i + 2
    if l < n and arr[l] > arr[largest]: largest = l
    if r < n and arr[r] > arr[largest]: largest = r
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)

def build_max_heap(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    return arr`,
      javascript: `function heapify(arr, n, i) {
    let largest = i;
    const l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;
    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(arr, n, largest);
    }
}
function buildMaxHeap(arr) {
    const n = arr.length;
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    return arr;
}`
    },
    notes: "Mathematical proof of O(N): sum_{h=0}^{log N} (N / 2^(h+1)) * O(h) = N * sum_{h=0}^inf (h / 2^(h+1)) = N * 1 = O(N). Interviewers frequently ask for this exact derivation!"
  },
  {
    id: "heap_3",
    section: "heap-priority-queue",
    order: 3,
    title: "Kth Largest and Kth Smallest Element in an Array",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Min Heap of Size K", "Quickselect"],
    companies: ["Amazon", "Microsoft", "Meta", "Google", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    videoUrl: "https://www.youtube.com/watch?v=XEmy138FKF8",
    visualizationType: "heap",
    description: "Given an integer array `nums` and an integer `k`, return the `k`th largest element in the array. Note that it is the `k`th largest element in sorted order, not the `k`th distinct element. Also support finding the `k`th smallest element.",
    examples: [
      {
        input: "nums = [3,2,1,5,6,4], k = 2",
        output: "5",
        explanation: "Sorted: [1, 2, 3, 4, 5, 6]. The 2nd largest element is 5."
      },
      {
        input: "nums = [3,2,3,1,2,4,5,5,6], k = 4",
        output: "4",
        explanation: "Sorted: [1, 2, 2, 3, 3, 4, 5, 5, 6]. The 4th largest element is 4."
      }
    ],
    bruteForce: {
      approach: "Sort the whole array in descending order and return index k - 1.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)"
    },
    optimized: {
      approach: "Maintain a Min-Heap of size K. Iterate through elements: push each element into the min-heap. If heap size exceeds K, pop the minimum. At the end, the top of the min-heap is the Kth largest element.",
      timeComplexity: "O(N log K)",
      spaceComplexity: "O(K)"
    },
    solutions: {
      cpp: `int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : nums) {
        minHeap.push(x);
        if (minHeap.size() > k) minHeap.pop();
    }
    return minHeap.top();
}`,
      java: `public int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for (int x : nums) {
        minHeap.offer(x);
        if (minHeap.size() > k) minHeap.poll();
    }
    return minHeap.peek();
}`,
      python: `import heapq

def findKthLargest(nums, k):
    return heapq.nlargest(k, nums)[-1]`,
      javascript: `function findKthLargest(nums, k) {
    nums.sort((a, b) => b - a);
    return nums[k - 1];
}`
    },
    notes: "For Kth smallest: use a Max-Heap of size K! Top of max heap is Kth smallest. Quickselect provides average O(N) time with O(1) space."
  },
  {
    id: "heap_4",
    section: "heap-priority-queue",
    order: 4,
    title: "Top K Frequent Elements",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Hash Map", "Min-Heap", "Bucket Sort"],
    companies: ["Amazon", "Meta", "Google", "Microsoft", "Uber"],
    leetcodeUrl: "https://leetcode.com/problems/top-k-frequent-elements/",
    videoUrl: "https://www.youtube.com/watch?v=YPTqKIgVk-v",
    visualizationType: "bar",
    description: "Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in any order.",
    examples: [
      {
        input: "nums = [1,1,1,2,2,3], k = 2",
        output: "[1, 2]",
        explanation: "1 appears 3 times, 2 appears 2 times, 3 appears 1 time. Top 2 are [1, 2]."
      },
      {
        input: "nums = [1], k = 1",
        output: "[1]",
        explanation: "1 is the only frequent element."
      }
    ],
    bruteForce: {
      approach: "Count frequencies with a hash map, convert map entries to an array and sort by frequency descending.",
      timeComplexity: "O(U log U) where U is unique elements",
      spaceComplexity: "O(U)"
    },
    optimized: {
      approach: "Bucket Sort approach: Count frequencies using a hash map. Create an array of buckets where index is frequency (0 to N). Place elements into their frequency bucket, then iterate from highest frequency down to collect K elements.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)"
    },
    solutions: {
      cpp: `vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> count;
    for (int x : nums) count[x]++;
    
    int n = nums.size();
    vector<vector<int>> buckets(n + 1);
    for (auto& p : count) buckets[p.second].push_back(p.first);
    
    vector<int> res;
    for (int i = n; i >= 0 && res.size() < k; i--) {
        for (int num : buckets[i]) {
            res.push_back(num);
            if (res.size() == k) break;
        }
    }
    return res;
}`,
      java: `public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int n : nums) map.put(n, map.getOrDefault(n, 0) + 1);
    
    List<Integer>[] bucket = new List[nums.length + 1];
    for (int key : map.keySet()) {
        int freq = map.get(key);
        if (bucket[freq] == null) bucket[freq] = new ArrayList<>();
        bucket[freq].add(key);
    }
    
    int[] res = new int[k];
    int idx = 0;
    for (int pos = bucket.length - 1; pos >= 0 && idx < k; pos--) {
        if (bucket[pos] != null) {
            for (int val : bucket[pos]) {
                res[idx++] = val;
                if (idx == k) break;
            }
        }
    }
    return res;
}`,
      python: `from collections import Counter

def topKFrequent(nums, k):
    count = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for num, freq in count.items():
        buckets[freq].append(num)
    
    res = []
    for freq in range(len(buckets) - 1, 0, -1):
        for num in buckets[freq]:
            res.append(num)
            if len(res) == k:
                return res`,
      javascript: `function topKFrequent(nums, k) {
    const map = new Map();
    for (const num of nums) map.set(num, (map.get(num) || 0) + 1);
    
    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, freq] of map.entries()) {
        buckets[freq].push(num);
    }
    
    const result = [];
    for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
        for (const num of buckets[i]) {
            result.push(num);
            if (result.length === k) break;
        }
    }
    return result;
}`
    },
    notes: "Bucket sort achieves strict O(N) time because maximum frequency cannot exceed N. Heap solution takes O(N log K)."
  },
  {
    id: "heap_5",
    section: "heap-priority-queue",
    order: 5,
    title: "Merge K Sorted Lists",
    difficulty: "Hard",
    priority: "★★",
    patterns: ["Min-Heap", "Divide and Conquer", "Linked List"],
    companies: ["Amazon", "Meta", "Google", "Apple", "Microsoft", "Uber"],
    leetcodeUrl: "https://leetcode.com/problems/merge-k-sorted-lists/",
    videoUrl: "https://www.youtube.com/watch?v=q5a5OiGbT6Q",
    visualizationType: "graph",
    description: "You are given an array of `k` linked-lists `lists`, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
    examples: [
      {
        input: "lists = [[1,4,5],[1,3,4],[2,6]]",
        output: "[1,1,2,3,4,4,5,6]",
        explanation: "The merged sorted linked list combines elements in increasing order."
      },
      {
        input: "lists = []",
        output: "[]",
        explanation: "Empty input yields empty linked list."
      }
    ],
    bruteForce: {
      approach: "Traverse all K lists, collect all values into an array, sort the array, and rebuild a linked list.",
      timeComplexity: "O(N log N) where N is total nodes",
      spaceComplexity: "O(N)"
    },
    optimized: {
      approach: "Use a Min-Heap of size K containing the head node of each non-empty list. Extract min node, attach it to merged result, and push its next node into the min heap.",
      timeComplexity: "O(N log K) where N is total nodes and K is number of lists",
      spaceComplexity: "O(K) auxiliary space for the heap"
    },
    solutions: {
      cpp: `struct Compare {
    bool operator()(ListNode* a, ListNode* b) {
        return a->val > b->val;
    }
};
ListNode* mergeKLists(vector<ListNode*>& lists) {
    priority_queue<ListNode*, vector<ListNode*>, Compare> pq;
    for (auto list : lists) {
        if (list) pq.push(list);
    }
    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (!pq.empty()) {
        ListNode* node = pq.top();
        pq.pop();
        tail->next = node;
        tail = tail->next;
        if (node->next) pq.push(node->next);
    }
    return dummy.next;
}`,
      java: `public ListNode mergeKLists(ListNode[] lists) {
    if (lists == null || lists.length == 0) return null;
    PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);
    for (ListNode node : lists) {
        if (node != null) pq.offer(node);
    }
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    while (!pq.isEmpty()) {
        ListNode node = pq.poll();
        tail.next = node;
        tail = tail.next;
        if (node.next != null) pq.offer(node.next);
    }
    return dummy.next;
}`,
      python: `import heapq

def mergeKLists(lists):
    pq = []
    for i, node in enumerate(lists):
        if node:
            heapq.heappush(pq, (node.val, i, node))
            
    dummy = ListNode(0)
    tail = dummy
    while pq:
        val, i, node = heapq.heappop(pq)
        tail.next = node
        tail = tail.next
        if node.next:
            heapq.heappush(pq, (node.next.val, i, node.next))
    return dummy.next`,
      javascript: `function mergeKLists(lists) {
    const vals = [];
    for (const head of lists) {
        let curr = head;
        while (curr) {
            vals.push(curr.val);
            curr = curr.next;
        }
    }
    vals.sort((a, b) => a - b);
    const dummy = { val: 0, next: null };
    let curr = dummy;
    for (const v of vals) {
        curr.next = { val: v, next: null };
        curr = curr.next;
    }
    return dummy.next;
}`
    },
    notes: "Divide and conquer (merging pairs of lists iteratively like merge sort) achieves the same O(N log K) time with O(1) space."
  },
  {
    id: "heap_6",
    section: "heap-priority-queue",
    order: 6,
    title: "Find Median from Running Data Stream",
    difficulty: "Hard",
    priority: "★★",
    patterns: ["Two Heaps", "Max-Heap and Min-Heap Balancing"],
    companies: ["Google", "Amazon", "Microsoft", "Goldman Sachs", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/find-median-from-data-stream/",
    videoUrl: "https://www.youtube.com/watch?v=itmhHWaHupI",
    visualizationType: "bar",
    description: "The median is the middle value in an ordered integer list. If the size of the list is even, there is no middle value, and the median is the mean of the two middle values. Design a data structure that supports adding numbers from a data stream and finding the median dynamically.",
    examples: [
      {
        input: "addNum(1); addNum(2); findMedian(); addNum(3); findMedian();",
        output: "findMedian() -> 1.5; findMedian() -> 2.0",
        explanation: "Stream [1, 2] -> median is (1 + 2)/2 = 1.5. Stream [1, 2, 3] -> median is 2."
      },
      {
        input: "addNum(5); findMedian();",
        output: "5.0",
        explanation: "Single element median is the element itself."
      }
    ],
    bruteForce: {
      approach: "Store all numbers in a list, sort upon every call to findMedian().",
      timeComplexity: "O(1) addNum, O(N log N) findMedian",
      spaceComplexity: "O(N)"
    },
    optimized: {
      approach: "Use two heaps: `maxHeap` (stores smaller half) and `minHeap` (stores larger half). Balance sizes such that maxHeap has either equal elements or exactly 1 more element than minHeap.",
      timeComplexity: "O(log N) addNum, O(1) findMedian",
      spaceComplexity: "O(N)"
    },
    solutions: {
      cpp: `class MedianFinder {
    priority_queue<int> maxHeap; // smaller half
    priority_queue<int, vector<int>, greater<int>> minHeap; // larger half
public:
    MedianFinder() {}
    void addNum(int num) {
        maxHeap.push(num);
        minHeap.push(maxHeap.top());
        maxHeap.pop();
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.push(minHeap.top());
            minHeap.pop();
        }
    }
    double findMedian() {
        if (maxHeap.size() > minHeap.size()) return maxHeap.top();
        return (maxHeap.top() + minHeap.top()) / 2.0;
    }
};`,
      java: `class MedianFinder {
    private PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    private PriorityQueue<Integer> minHeap = new PriorityQueue<>();

    public void addNum(int num) {
        maxHeap.offer(num);
        minHeap.offer(maxHeap.poll());
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }
    public double findMedian() {
        if (maxHeap.size() > minHeap.size()) return maxHeap.peek();
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
}`,
      python: `import heapq

class MedianFinder:
    def __init__(self):
        self.small = [] # max-heap (invert values)
        self.large = [] # min-heap
        
    def addNum(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))
            
    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return float(-self.small[0])
        return (-self.small[0] + self.large[0]) / 2.0`,
      javascript: `class MedianFinder {
    constructor() { this.nums = []; }
    addNum(num) {
        let l = 0, r = this.nums.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (this.nums[mid] < num) l = mid + 1;
            else r = mid;
        }
        this.nums.splice(l, 0, num);
    }
    findMedian() {
        const n = this.nums.length;
        const mid = Math.floor(n / 2);
        return n % 2 !== 0 ? this.nums[mid] : (this.nums[mid - 1] + this.nums[mid]) / 2;
    }
}`
    },
    notes: "Two-heap pattern is classic for dynamic running percentiles/medians. Maintaining maxHeap.size() == minHeap.size() (+1) allows instant O(1) median lookup."
  },
  {
    id: "heap_7",
    section: "heap-priority-queue",
    order: 7,
    title: "Connect Ropes to Minimise Cost",
    difficulty: "Easy",
    priority: "★★",
    patterns: ["Greedy", "Min-Heap", "Huffman Style"],
    companies: ["Amazon", "Goldman Sachs", "OYO", "Infosys", "TCS"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1",
    videoUrl: "https://www.youtube.com/watch?v=_k_c9nqz3uc",
    visualizationType: "tree",
    description: "There are given `n` ropes of different lengths, we need to connect these ropes into one rope. The cost to connect two ropes is equal to sum of their lengths. Find the minimum cost to connect all ropes.",
    examples: [
      {
        input: "ropes = [4, 3, 2, 6]",
        output: "29",
        explanation: "1. Connect 2 and 3: cost = 5, remaining ropes = [4, 6, 5]\\n2. Connect 4 and 5: cost = 9, remaining ropes = [6, 9]\\n3. Connect 6 and 9: cost = 15\\nTotal cost = 5 + 9 + 15 = 29."
      },
      {
        input: "ropes = [1, 2, 3, 4, 5]",
        output: "33",
        explanation: "Always connect the two shortest ropes available."
      }
    ],
    bruteForce: {
      approach: "Sort array, combine first two, re-sort. Repeated sorting takes O(N^2 log N).",
      timeComplexity: "O(N^2 log N)",
      spaceComplexity: "O(1)"
    },
    optimized: {
      approach: "Always greedily combine the two smallest ropes first (similar to Huffman Coding). Use a Min-Heap: extract the two smallest elements, add their sum to total cost, and push their sum back into the heap until 1 rope remains.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)"
    },
    solutions: {
      cpp: `long long minCost(long long arr[], long long n) {
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    for (int i = 0; i < n; i++) pq.push(arr[i]);
    long long totalCost = 0;
    while (pq.size() > 1) {
        long long first = pq.top(); pq.pop();
        long long second = pq.top(); pq.pop();
        long long cost = first + second;
        totalCost += cost;
        pq.push(cost);
    }
    return totalCost;
}`,
      java: `public long minCost(long[] arr, int n) {
    PriorityQueue<Long> pq = new PriorityQueue<>();
    for (long x : arr) pq.offer(x);
    long totalCost = 0;
    while (pq.size() > 1) {
        long first = pq.poll();
        long second = pq.poll();
        long cost = first + second;
        totalCost += cost;
        pq.offer(cost);
    }
    return totalCost;
}`,
      python: `import heapq

def minCost(arr):
    heapq.heapify(arr)
    total_cost = 0
    while len(arr) > 1:
        first = heapq.heappop(arr)
        second = heapq.heappop(arr)
        cost = first + second
        total_cost += cost
        heapq.heappush(arr, cost)
    return total_cost`,
      javascript: `function minCost(arr) {
    const heap = [...arr].sort((a, b) => a - b);
    let totalCost = 0;
    while (heap.length > 1) {
        const first = heap.shift();
        const second = heap.shift();
        const cost = first + second;
        totalCost += cost;
        let idx = 0;
        while (idx < heap.length && heap[idx] < cost) idx++;
        heap.splice(idx, 0, cost);
    }
    return totalCost;
}`
    },
    notes: "This is the exact mathematical foundation of Huffman Coding trees: smaller items participate in more additions, so they must be placed deepest."
  }
];

const fileContent = `/**
 * Placement Preparation - Heap & Priority Queue (7 Questions)
 * Curated from "DSA Placement Preparation - Very Important Question Bank for Coding Interviews"
 */

const HEAP_PROBLEMS = ${JSON.stringify(HEAP_PROBLEMS, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { HEAP_PROBLEMS };
}
`;

fs.writeFileSync(path.join(__dirname, '../js/data-heaps.js'), fileContent, 'utf-8');
console.log('Successfully wrote js/data-heaps.js with 7 questions!');
