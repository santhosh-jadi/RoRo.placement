// Section 2: Linked List (12 Questions - From Placement Preparation PDF)
const LINKEDLIST_PROBLEMS = [
  {
    "id": "ll_1",
    "section": "linked-lists",
    "order": 1,
    "title": "Reverse a singly linked list (iterative and recursive)",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "In-Place Pointer Redirection",
      "Recursion Unwinding"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Apple",
      "Google",
      "Facebook"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/reverse-linked-list/",
    "videoUrl": "https://www.youtube.com/embed/G0_I-ZF0S38",
    "visualizationType": "linked-list",
    "description": "Given the `head` of a singly linked list, reverse the list, and return the reversed list. Implement both iterative and recursive solutions.",
    "examples": [
      {
        "input": "head = [1, 2, 3, 4, 5]",
        "output": "[5, 4, 3, 2, 1]"
      },
      {
        "input": "head = [1, 2]",
        "output": "[2, 1]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ],
    "bruteForce": {
      "intuition": "Traverse list and push values onto a Stack, then create new nodes by popping from Stack.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Allocates auxiliary stack memory."
    },
    "optimized": {
      "intuition": "Maintain three pointers (prev, curr, nextTemp) to reverse pointers in-place with O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1) Iterative (O(N) Recursive Call Stack)",
      "explanation": "nextTemp = curr.next; curr.next = prev; prev = curr; curr = nextTemp; until curr == null. Return prev."
    },
    "solutions": {
      "cpp": "ListNode* reverseList(ListNode* head) {\n    ListNode *prev = nullptr, *curr = head;\n    while (curr) {\n        ListNode* nextTemp = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = nextTemp;\n    }\n    return prev;\n}",
      "java": "public class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null, curr = head;\n        while (curr != null) {\n            ListNode nextTemp = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = nextTemp;\n        }\n        return prev;\n    }\n}",
      "python": "def reverseList(head: Optional[ListNode]) -> Optional[ListNode]:\n    prev, curr = None, head\n    while curr:\n        next_temp = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_temp\n    return prev",
      "javascript": "function reverseList(head) {\n    let prev = null, curr = head;\n    while (curr) {\n        const nextTemp = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = nextTemp;\n    }\n    return prev;\n}"
    },
    "notes": "Recursive version: head.next.next = head; head.next = null; return newHead."
  },
  {
    "id": "ll_2",
    "section": "linked-lists",
    "order": 2,
    "title": "Find the middle node",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers",
      "Fast & Slow Pointers"
    ],
    "companies": [
      "Amazon",
      "Adobe",
      "Qualcomm",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/middle-of-the-linked-list/",
    "videoUrl": "https://www.youtube.com/embed/A2_ldqM4QcY",
    "visualizationType": "fast-slow",
    "description": "Given the `head` of a singly linked list, return the middle node of the linked list. If there are two middle nodes (even length), return the second middle node.",
    "examples": [
      {
        "input": "head = [1, 2, 3, 4, 5]",
        "output": "[3, 4, 5]"
      },
      {
        "input": "head = [1, 2, 3, 4, 5, 6]",
        "output": "[4, 5, 6]"
      }
    ],
    "bruteForce": {
      "intuition": "First pass: count length L. Second pass: advance L / 2 steps from head.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Requires two full list traversals."
    },
    "optimized": {
      "intuition": "Tortoise and Hare: slow pointer moves 1 step, fast pointer moves 2 steps in a single pass.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "When fast reaches the end (fast == null or fast.next == null), slow is pointing directly at the middle node."
    },
    "solutions": {
      "cpp": "ListNode* middleNode(ListNode* head) {\n    ListNode *slow = head, *fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    return slow;\n}",
      "java": "public class Solution {\n    public ListNode middleNode(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        return slow;\n    }\n}",
      "python": "def middleNode(head: Optional[ListNode]) -> Optional[ListNode]:\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    return slow",
      "javascript": "function middleNode(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) {\n        slow = slow.next;\n        fast = fast.next.next;\n    }\n    return slow;\n}"
    },
    "notes": "Core building block for Merge Sort on Linked Lists and checking if a list is a palindrome."
  },
  {
    "id": "ll_3",
    "section": "linked-lists",
    "order": 3,
    "title": "Detect a cycle (Floyd)",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Floyd's Cycle Detection",
      "Fast & Slow Pointers"
    ],
    "companies": [
      "Microsoft",
      "Amazon",
      "Apple",
      "Spotify"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/linked-list-cycle/",
    "videoUrl": "https://www.youtube.com/embed/gBTe7lFR3vc",
    "visualizationType": "fast-slow",
    "description": "Given `head`, the head of a linked list, determine if the linked list has a cycle in it.",
    "examples": [
      {
        "input": "head = [3, 2, 0, -4], pos = 1 (tail connects to node 2)",
        "output": "true"
      },
      {
        "input": "head = [1, 2], pos = 0 (tail connects to node 1)",
        "output": "true"
      },
      {
        "input": "head = [1], pos = -1",
        "output": "false"
      }
    ],
    "bruteForce": {
      "intuition": "Store visited node memory addresses in a HashSet.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Uses auxiliary memory proportional to list size."
    },
    "optimized": {
      "intuition": "Floyd's Cycle-Finding Algorithm: slow moves 1 step, fast moves 2 steps. If there is a cycle, fast will inevitably lap slow.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "If fast reaches null, no cycle exists. If slow == fast, a cycle is confirmed."
    },
    "solutions": {
      "cpp": "bool hasCycle(ListNode *head) {\n    ListNode *slow = head, *fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) return true;\n    }\n    return false;\n}",
      "java": "public class Solution {\n    public boolean hasCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n}",
      "python": "def hasCycle(head: Optional[ListNode]) -> bool:\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow == fast: return True\n    return False",
      "javascript": "function hasCycle(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) {\n        slow = slow.next;\n        fast = fast.next.next;\n        if (slow === fast) return true;\n    }\n    return false;\n}"
    },
    "notes": "Always guard `while (fast != null && fast.next != null)` before accessing `fast.next.next`."
  },
  {
    "id": "ll_4",
    "section": "linked-lists",
    "order": 4,
    "title": "Find the starting node of a cycle",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Floyd's Algorithm II",
      "Mathematical Equidistance"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Oracle"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/linked-list-cycle-ii/",
    "videoUrl": "https://www.youtube.com/embed/2Kd0KKmmHFc",
    "visualizationType": "fast-slow",
    "description": "Given the `head` of a linked list, return the node where the cycle begins. If there is no cycle, return `null`.",
    "examples": [
      {
        "input": "head = [3, 2, 0, -4], pos = 1",
        "output": "tail connects to node index 1 (val 2)"
      },
      {
        "input": "head = [1], pos = -1",
        "output": "null"
      }
    ],
    "bruteForce": {
      "intuition": "Use a HashSet to store visited node references; the first node seen twice is the cycle start.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Requires O(N) heap space."
    },
    "optimized": {
      "intuition": "After slow and fast meet, reset an entry pointer to `head`. Move both `entry` and `slow` by 1 step; they will meet at the cycle start.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start: L = k*C - d."
    },
    "solutions": {
      "cpp": "ListNode *detectCycle(ListNode *head) {\n    ListNode *slow = head, *fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) {\n            ListNode *entry = head;\n            while (entry != slow) {\n                entry = entry->next;\n                slow = slow->next;\n            }\n            return entry;\n        }\n    }\n    return nullptr;\n}",
      "java": "public class Solution {\n    public ListNode detectCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) {\n                ListNode entry = head;\n                while (entry != slow) {\n                    entry = entry.next;\n                    slow = slow.next;\n                }\n                return entry;\n            }\n        }\n        return null;\n    }\n}",
      "python": "def detectCycle(head: Optional[ListNode]) -> Optional[ListNode]:\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow == fast:\n            entry = head\n            while entry != slow:\n                entry = entry.next\n                slow = slow.next\n            return entry\n    return None",
      "javascript": "function detectCycle(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) {\n        slow = slow.next;\n        fast = fast.next.next;\n        if (slow === fast) {\n            let entry = head;\n            while (entry !== slow) {\n                entry = entry.next;\n                slow = slow.next;\n            }\n            return entry;\n        }\n    }\n    return null;\n}"
    },
    "notes": "Do not modify the linked list or values during traversal."
  },
  {
    "id": "ll_5",
    "section": "linked-lists",
    "order": 5,
    "title": "Remove Nth node from the end",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers with Fixed Gap",
      "Dummy Node"
    ],
    "companies": [
      "Amazon",
      "Apple",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "videoUrl": "https://www.youtube.com/embed/XVuQxV42SX8",
    "visualizationType": "two-pointer",
    "description": "Given the `head` of a linked list, remove the `n`-th node from the end of the list and return its head in a single pass.",
    "examples": [
      {
        "input": "head = [1, 2, 3, 4, 5], n = 2",
        "output": "[1, 2, 3, 5]"
      },
      {
        "input": "head = [1], n = 1",
        "output": "[]"
      },
      {
        "input": "head = [1, 2], n = 1",
        "output": "[1]"
      }
    ],
    "bruteForce": {
      "intuition": "First pass: count length L. Second pass: traverse to (L - n)-th node and delete next.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Requires two passes through the list."
    },
    "optimized": {
      "intuition": "Use a dummy node and two pointers fast and slow with a gap of n nodes between them.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Advance fast n steps ahead. Then advance both slow and fast until fast reaches the last node; slow.next = slow.next.next in 1 pass."
    },
    "solutions": {
      "cpp": "ListNode* removeNthFromEnd(ListNode* head, int n) {\n    ListNode dummy(0, head);\n    ListNode *slow = &dummy, *fast = &dummy;\n    for (int i = 0; i <= n; i++) fast = fast->next;\n    while (fast) {\n        slow = slow->next;\n        fast = fast->next;\n    }\n    slow->next = slow->next->next;\n    return dummy.next;\n}",
      "java": "public class Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode dummy = new ListNode(0, head);\n        ListNode slow = dummy, fast = dummy;\n        for (int i = 0; i <= n; i++) fast = fast.next;\n        while (fast != null) {\n            slow = slow.next;\n            fast = fast.next;\n        }\n        slow.next = slow.next.next;\n        return dummy.next;\n    }\n}",
      "python": "def removeNthFromEnd(head: Optional[ListNode], n: int) -> Optional[ListNode]:\n    dummy = ListNode(0, head)\n    slow = fast = dummy\n    for _ in range(n + 1): fast = fast.next\n    while fast:\n        slow = slow.next\n        fast = fast.next\n    slow.next = slow.next.next\n    return dummy.next",
      "javascript": "function removeNthFromEnd(head, n) {\n    const dummy = new ListNode(0, head);\n    let slow = dummy, fast = dummy;\n    for (let i = 0; i <= n; i++) fast = fast.next;\n    while (fast) {\n        slow = slow.next;\n        fast = fast.next;\n    }\n    slow.next = slow.next.next;\n    return dummy.next;\n}"
    },
    "notes": "The dummy node elegantly handles the edge case of deleting the head node itself (n == length)."
  },
  {
    "id": "ll_6",
    "section": "linked-lists",
    "order": 6,
    "title": "Merge two sorted linked lists",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers",
      "Dummy Node Splice"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Apple",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/merge-two-sorted-lists/",
    "videoUrl": "https://www.youtube.com/embed/XIdigk956u0",
    "visualizationType": "two-pointer",
    "description": "You are given the heads of two sorted linked lists `list1` and `list2`. Merge the two lists into one sorted list by splicing together the nodes of the first two lists.",
    "examples": [
      {
        "input": "list1 = [1, 2, 4], list2 = [1, 3, 4]",
        "output": "[1, 1, 2, 3, 4, 4]"
      },
      {
        "input": "list1 = [], list2 = []",
        "output": "[]"
      }
    ],
    "bruteForce": {
      "intuition": "Collect all values into an array, sort the array, and create a new linked list.",
      "timeComplexity": "O((N + M) log(N + M))",
      "spaceComplexity": "O(N + M)",
      "explanation": "Fails to take advantage of the lists already being sorted."
    },
    "optimized": {
      "intuition": "Iterate through both lists with a dummy head and tail pointer; attach the smaller node to tail.next in O(1) space.",
      "timeComplexity": "O(N + M)",
      "spaceComplexity": "O(1)",
      "explanation": "Compare list1.val and list2.val; splice node. Attach remaining non-null list at the end."
    },
    "solutions": {
      "cpp": "ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {\n    ListNode dummy(0);\n    ListNode* tail = &dummy;\n    while (l1 && l2) {\n        if (l1->val <= l2->val) {\n            tail->next = l1; l1 = l1->next;\n        } else {\n            tail->next = l2; l2 = l2->next;\n        }\n        tail = tail->next;\n    }\n    tail->next = l1 ? l1 : l2;\n    return dummy.next;\n}",
      "java": "public class Solution {\n    public ListNode mergeTwoLists(ListNode l1, ListNode l2) {\n        ListNode dummy = new ListNode(0);\n        ListNode tail = dummy;\n        while (l1 != null && l2 != null) {\n            if (l1.val <= l2.val) {\n                tail.next = l1; l1 = l1.next;\n            } else {\n                tail.next = l2; l2 = l2.next;\n            }\n            tail = tail.next;\n        }\n        tail.next = (l1 != null) ? l1 : l2;\n        return dummy.next;\n    }\n}",
      "python": "def mergeTwoLists(l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:\n    dummy = tail = ListNode(0)\n    while l1 and l2:\n        if l1.val <= l2.val:\n            tail.next = l1; l1 = l1.next\n        else:\n            tail.next = l2; l2 = l2.next\n        tail = tail.next\n    tail.next = l1 or l2\n    return dummy.next",
      "javascript": "function mergeTwoLists(l1, l2) {\n    const dummy = new ListNode(0);\n    let tail = dummy;\n    while (l1 && l2) {\n        if (l1.val <= l2.val) {\n            tail.next = l1; l1 = l1.next;\n        } else {\n            tail.next = l2; l2 = l2.next;\n        }\n        tail = tail.next;\n    }\n    tail.next = l1 || l2;\n    return dummy.next;\n}"
    },
    "notes": "Core subroutine in Merge Sort on Linked Lists and Merge K Sorted Lists."
  },
  {
    "id": "ll_7",
    "section": "linked-lists",
    "order": 7,
    "title": "Check whether a linked list is a palindrome",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Fast & Slow",
      "Half List Reversal"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Adobe",
      "Facebook"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-linked-list/",
    "videoUrl": "https://www.youtube.com/embed/yOzXms1J6Nk",
    "visualizationType": "fast-slow",
    "description": "Given the `head` of a singly linked list, return `true` if it is a palindrome or `false` otherwise.",
    "examples": [
      {
        "input": "head = [1, 2, 2, 1]",
        "output": "true"
      },
      {
        "input": "head = [1, 2]",
        "output": "false"
      }
    ],
    "bruteForce": {
      "intuition": "Copy list node values into an ArrayList and check palindrome using two pointers.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Uses O(N) extra memory."
    },
    "optimized": {
      "intuition": "1) Find middle using fast & slow. 2) Reverse second half in-place. 3) Compare first half and reversed second half.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Restoring the second half after comparison keeps the list intact."
    },
    "solutions": {
      "cpp": "bool isPalindrome(ListNode* head) {\n    if (!head || !head->next) return true;\n    ListNode *slow = head, *fast = head;\n    while (fast->next && fast->next->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    ListNode *prev = nullptr, *curr = slow->next;\n    while (curr) {\n        ListNode* nxt = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = nxt;\n    }\n    ListNode *p1 = head, *p2 = prev;\n    while (p2) {\n        if (p1->val != p2->val) return false;\n        p1 = p1->next;\n        p2 = p2->next;\n    }\n    return true;\n}",
      "java": "public class Solution {\n    public boolean isPalindrome(ListNode head) {\n        if (head == null || head.next == null) return true;\n        ListNode slow = head, fast = head;\n        while (fast.next != null && fast.next.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        ListNode prev = null, curr = slow.next;\n        while (curr != null) {\n            ListNode nextTemp = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = nextTemp;\n        }\n        ListNode p1 = head, p2 = prev;\n        while (p2 != null) {\n            if (p1.val != p2.val) return false;\n            p1 = p1.next;\n            p2 = p2.next;\n        }\n        return true;\n    }\n}",
      "python": "def isPalindrome(head: Optional[ListNode]) -> bool:\n    if not head or not head.next: return True\n    slow = fast = head\n    while fast.next and fast.next.next:\n        slow = slow.next\n        fast = fast.next.next\n    prev, curr = None, slow.next\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev = curr\n        curr = nxt\n    p1, p2 = head, prev\n    while p2:\n        if p1.val != p2.val: return False\n        p1 = p1.next\n        p2 = p2.next\n    return True",
      "javascript": "function isPalindrome(head) {\n    if (!head || !head.next) return true;\n    let slow = head, fast = head;\n    while (fast.next && fast.next.next) {\n        slow = slow.next;\n        fast = fast.next.next;\n    }\n    let prev = null, curr = slow.next;\n    while (curr) {\n        const nxt = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = nxt;\n    }\n    let p1 = head, p2 = prev;\n    while (p2) {\n        if (p1.val !== p2.val) return false;\n        p1 = p1.next;\n        p2 = p2.next;\n    }\n    return true;\n}"
    },
    "notes": "Achieves O(N) time and strictly O(1) space."
  },
  {
    "id": "ll_8",
    "section": "linked-lists",
    "order": 8,
    "title": "Find intersection point",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Two Pointers",
      "Path Alignment"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Apple",
      "Uber"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    "videoUrl": "https://www.youtube.com/embed/D0X0BONOQhI",
    "visualizationType": "two-pointer",
    "description": "Given the heads of two singly linked-lists `headA` and `headB`, return the node at which the two lists intersect. If the two linked lists have no intersection at all, return `null`.",
    "examples": [
      {
        "input": "intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5]",
        "output": "Intersected at '8'"
      },
      {
        "input": "intersectVal = 0, listA = [2,6,4], listB = [1,5]",
        "output": "No intersection (null)"
      }
    ],
    "bruteForce": {
      "intuition": "Store all nodes of list A in a HashSet, then traverse list B checking for existence.",
      "timeComplexity": "O(M + N)",
      "spaceComplexity": "O(M)",
      "explanation": "Uses extra memory."
    },
    "optimized": {
      "intuition": "Two pointers: pA starts at headA, pB starts at headB. When a pointer reaches the end of its list, redirect it to the head of the OTHER list.",
      "timeComplexity": "O(M + N)",
      "spaceComplexity": "O(1)",
      "explanation": "Both pointers traverse exactly length(A) + length(B) steps, aligning at the intersection point or both hitting null simultaneously."
    },
    "solutions": {
      "cpp": "ListNode *getIntersectionNode(ListNode *headA, ListNode *headB) {\n    ListNode *pA = headA, *pB = headB;\n    while (pA != pB) {\n        pA = pA ? pA->next : headB;\n        pB = pB ? pB->next : headA;\n    }\n    return pA;\n}",
      "java": "public class Solution {\n    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {\n        ListNode pA = headA, pB = headB;\n        while (pA != pB) {\n            pA = (pA == null) ? headB : pA.next;\n            pB = (pB == null) ? headA : pB.next;\n        }\n        return pA;\n    }\n}",
      "python": "def getIntersectionNode(headA: ListNode, headB: ListNode) -> Optional[ListNode]:\n    pA, pB = headA, headB\n    while pA != pB:\n        pA = headB if not pA else pA.next\n        pB = headA if not pB else pB.next\n    return pA",
      "javascript": "function getIntersectionNode(headA, headB) {\n    let pA = headA, pB = headB;\n    while (pA !== pB) {\n        pA = pA ? pA.next : headB;\n        pB = pB ? pB.next : headA;\n    }\n    return pA;\n}"
    },
    "notes": "If no intersection exists, both pointers will equal null and terminate."
  },
  {
    "id": "ll_9",
    "section": "linked-lists",
    "order": 9,
    "title": "Add two numbers represented by linked lists",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Math Addition",
      "Carry Tracking",
      "Dummy Node"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Facebook",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/add-two-numbers/",
    "videoUrl": "https://www.youtube.com/embed/wgFPrzTjm7s",
    "visualizationType": "two-pointer",
    "description": "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.",
    "examples": [
      {
        "input": "l1 = [2, 4, 3], l2 = [5, 6, 4]",
        "output": "[7, 0, 8] (342 + 465 = 807)"
      },
      {
        "input": "l1 = [0], l2 = [0]",
        "output": "[0]"
      },
      {
        "input": "l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]",
        "output": "[8,9,9,9,0,0,0,1]"
      }
    ],
    "bruteForce": {
      "intuition": "Convert linked lists to BigInteger, add them, and convert sum back to a linked list.",
      "timeComplexity": "O(max(N, M))",
      "spaceComplexity": "O(max(N, M))",
      "explanation": "Subject to integer overflow if converted to standard 64-bit primitives."
    },
    "optimized": {
      "intuition": "Simulate elementary column addition: traverse both lists simultaneously, propagating `carry = sum / 10`.",
      "timeComplexity": "O(max(N, M))",
      "spaceComplexity": "O(max(N, M))",
      "explanation": "At each step, sum = val1 + val2 + carry. Create new node with sum % 10. If carry > 0 at end, append carry node."
    },
    "solutions": {
      "cpp": "ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n    ListNode dummy(0);\n    ListNode* curr = &dummy;\n    int carry = 0;\n    while (l1 || l2 || carry) {\n        int sum = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0);\n        carry = sum / 10;\n        curr->next = new ListNode(sum % 10);\n        curr = curr->next;\n        if (l1) l1 = l1->next;\n        if (l2) l2 = l2->next;\n    }\n    return dummy.next;\n}",
      "java": "public class Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        ListNode dummy = new ListNode(0);\n        ListNode curr = dummy;\n        int carry = 0;\n        while (l1 != null || l2 != null || carry != 0) {\n            int sum = carry + (l1 != null ? l1.val : 0) + (l2 != null ? l2.val : 0);\n            carry = sum / 10;\n            curr.next = new ListNode(sum % 10);\n            curr = curr.next;\n            if (l1 != null) l1 = l1.next;\n            if (l2 != null) l2 = l2.next;\n        }\n        return dummy.next;\n    }\n}",
      "python": "def addTwoNumbers(l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:\n    dummy = curr = ListNode(0)\n    carry = 0\n    while l1 or l2 or carry:\n        val1 = l1.val if l1 else 0\n        val2 = l2.val if l2 else 0\n        s = val1 + val2 + carry\n        carry = s // 10\n        curr.next = ListNode(s % 10)\n        curr = curr.next\n        if l1: l1 = l1.next\n        if l2: l2 = l2.next\n    return dummy.next",
      "javascript": "function addTwoNumbers(l1, l2) {\n    const dummy = new ListNode(0);\n    let curr = dummy, carry = 0;\n    while (l1 || l2 || carry) {\n        const val1 = l1 ? l1.val : 0;\n        const val2 = l2 ? l2.val : 0;\n        const sum = val1 + val2 + carry;\n        carry = Math.floor(sum / 10);\n        curr.next = new ListNode(sum % 10);\n        curr = curr.next;\n        if (l1) l1 = l1.next;\n        if (l2) l2 = l2.next;\n    }\n    return dummy.next;\n}"
    },
    "notes": "Remember the while condition must include `|| carry != 0` for trailing overflow digits (e.g. 5 + 5 = 10)."
  },
  {
    "id": "ll_10",
    "section": "linked-lists",
    "order": 10,
    "title": "Reverse nodes in K-group",
    "difficulty": "Hard",
    "priority": "★★★ Must Do",
    "patterns": [
      "Segment Reversal",
      "Pointer Splicing"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Facebook",
      "ByteDance"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "videoUrl": "https://www.youtube.com/embed/1UOPflbNQDk",
    "visualizationType": "linked-list",
    "description": "Given the `head` of a linked list, reverse the nodes of the list `k` at a time, and return the modified list. If the number of nodes is not a multiple of `k`, then left-out nodes in the end should remain as it is.",
    "examples": [
      {
        "input": "head = [1, 2, 3, 4, 5], k = 2",
        "output": "[2, 1, 4, 3, 5]"
      },
      {
        "input": "head = [1, 2, 3, 4, 5], k = 3",
        "output": "[3, 2, 1, 4, 5]"
      }
    ],
    "bruteForce": {
      "intuition": "Store nodes in an array, reverse segments of size k, and reconstruct pointers.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Uses auxiliary memory."
    },
    "optimized": {
      "intuition": "Count k nodes ahead. If k nodes exist, reverse that sub-segment in-place and recursively/iteratively link with the previous and next segments.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "explanation": "Iteratively reverses segments in O(N) time without allocating any new nodes."
    },
    "solutions": {
      "cpp": "ListNode* reverseKGroup(ListNode* head, int k) {\n    ListNode* curr = head;\n    int count = 0;\n    while (curr && count < k) {\n        curr = curr->next;\n        count++;\n    }\n    if (count == k) {\n        ListNode* reversedHead = reverseKGroup(curr, k);\n        while (count-- > 0) {\n            ListNode* tmp = head->next;\n            head->next = reversedHead;\n            reversedHead = head;\n            head = tmp;\n        }\n        head = reversedHead;\n    }\n    return head;\n}",
      "java": "public class Solution {\n    public ListNode reverseKGroup(ListNode head, int k) {\n        ListNode curr = head;\n        int count = 0;\n        while (curr != null && count < k) {\n            curr = curr.next;\n            count++;\n        }\n        if (count == k) {\n            ListNode reversedHead = reverseKGroup(curr, k);\n            while (count-- > 0) {\n                ListNode tmp = head.next;\n                head.next = reversedHead;\n                reversedHead = head;\n                head = tmp;\n            }\n            head = reversedHead;\n        }\n        return head;\n    }\n}",
      "python": "def reverseKGroup(head: Optional[ListNode], k: int) -> Optional[ListNode]:\n    curr = head\n    count = 0\n    while curr and count < k:\n        curr = curr.next\n        count += 1\n    if count == k:\n        rev_head = reverseKGroup(curr, k)\n        while count > 0:\n            tmp = head.next\n            head.next = rev_head\n            rev_head = head\n            head = tmp\n            count -= 1\n        head = rev_head\n    return head",
      "javascript": "function reverseKGroup(head, k) {\n    let curr = head, count = 0;\n    while (curr && count < k) {\n        curr = curr.next;\n        count++;\n    }\n    if (count === k) {\n        let revHead = reverseKGroup(curr, k);\n        while (count-- > 0) {\n            const tmp = head.next;\n            head.next = revHead;\n            revHead = head;\n            head = tmp;\n        }\n        head = revHead;\n    }\n    return head;\n}"
    },
    "notes": "Frequently asked hard interview question testing pointer boundary management."
  },
  {
    "id": "ll_11",
    "section": "linked-lists",
    "order": 11,
    "title": "Sort a linked list",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Merge Sort",
      "Divide & Conquer"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/sort-list/",
    "videoUrl": "https://www.youtube.com/embed/TGveA1oFhfc",
    "visualizationType": "linked-list",
    "description": "Given the `head` of a linked list, return the list after sorting it in ascending order in O(N log N) time and O(1) memory.",
    "examples": [
      {
        "input": "head = [4, 2, 1, 3]",
        "output": "[1, 2, 3, 4]"
      },
      {
        "input": "head = [-1, 5, 3, 4, 0]",
        "output": "[-1, 0, 3, 4, 5]"
      }
    ],
    "bruteForce": {
      "intuition": "Bubble sort or insertion sort by swapping node values.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(1)",
      "explanation": "Quadratic time limit exceeded on large lists."
    },
    "optimized": {
      "intuition": "Merge Sort: 1) Split list in half using fast & slow. 2) Recursively sort both halves. 3) Merge the two sorted halves.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(log N) Call Stack (O(1) bottom-up iterative)",
      "explanation": "Linked list merge requires O(1) pointer operations without array shifting."
    },
    "solutions": {
      "cpp": "ListNode* sortList(ListNode* head) {\n    if (!head || !head->next) return head;\n    ListNode *slow = head, *fast = head, *prev = nullptr;\n    while (fast && fast->next) {\n        prev = slow;\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    prev->next = nullptr; // Cut list in half\n    ListNode* l1 = sortList(head);\n    ListNode* l2 = sortList(slow);\n    return merge(l1, l2);\n}\nListNode* merge(ListNode* l1, ListNode* l2) {\n    ListNode dummy(0);\n    ListNode* tail = &dummy;\n    while (l1 && l2) {\n        if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }\n        else { tail->next = l2; l2 = l2->next; }\n        tail = tail->next;\n    }\n    tail->next = l1 ? l1 : l2;\n    return dummy.next;\n}",
      "java": "public class Solution {\n    public ListNode sortList(ListNode head) {\n        if (head == null || head.next == null) return head;\n        ListNode prev = null, slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            prev = slow;\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        prev.next = null; // Split in two halves\n        ListNode l1 = sortList(head);\n        ListNode l2 = sortList(slow);\n        return merge(l1, l2);\n    }\n    private ListNode merge(ListNode l1, ListNode l2) {\n        ListNode dummy = new ListNode(0);\n        ListNode tail = dummy;\n        while (l1 != null && l2 != null) {\n            if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }\n            else { tail.next = l2; l2 = l2.next; }\n            tail = tail.next;\n        }\n        tail.next = (l1 != null) ? l1 : l2;\n        return dummy.next;\n    }\n}",
      "python": "def sortList(head: Optional[ListNode]) -> Optional[ListNode]:\n    if not head or not head.next: return head\n    prev, slow, fast = None, head, head\n    while fast and fast.next:\n        prev, slow, fast = slow, slow.next, fast.next.next\n    prev.next = None\n    l1 = sortList(head)\n    l2 = sortList(slow)\n    dummy = tail = ListNode(0)\n    while l1 and l2:\n        if l1.val <= l2.val: tail.next = l1; l1 = l1.next\n        else: tail.next = l2; l2 = l2.next\n        tail = tail.next\n    tail.next = l1 or l2\n    return dummy.next",
      "javascript": "function sortList(head) {\n    if (!head || !head.next) return head;\n    let prev = null, slow = head, fast = head;\n    while (fast && fast.next) {\n        prev = slow;\n        slow = slow.next;\n        fast = fast.next.next;\n    }\n    prev.next = null;\n    let l1 = sortList(head);\n    let l2 = sortList(slow);\n    const dummy = new ListNode(0);\n    let tail = dummy;\n    while (l1 && l2) {\n        if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }\n        else { tail.next = l2; l2 = l2.next; }\n        tail = tail.next;\n    }\n    tail.next = l1 || l2;\n    return dummy.next;\n}"
    },
    "notes": "Remember to disconnect `prev.next = null` to break the two halves, otherwise infinite recursion occurs."
  },
  {
    "id": "ll_12",
    "section": "linked-lists",
    "order": 12,
    "title": "Clone a linked list with random pointers",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Interweaving Nodes",
      "Deep Copy",
      "Hash Map"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Facebook",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/copy-list-with-random-pointer/",
    "videoUrl": "https://www.youtube.com/embed/4apaOc246JY",
    "visualizationType": "linked-list",
    "description": "A linked list of length `n` is given such that each node contains an additional `random` pointer, which could point to any node in the list, or `null`. Construct a deep copy of the list.",
    "examples": [
      {
        "input": "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
        "output": "[[7,null],[13,0],[11,4],[10,2],[1,0]]"
      }
    ],
    "bruteForce": {
      "intuition": "Use a HashMap<Node, Node> to map each original node to its cloned copy.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "First pass: clone nodes into map. Second pass: link next and random pointers using map."
    },
    "optimized": {
      "intuition": "Interweave cloned nodes directly next to original nodes: A -> A' -> B -> B'. Assign random pointers via `curr.next.random = curr.random.next`. Separate the two lists in O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1) Extra Space",
      "explanation": "Eliminates the hash map by using the original list itself as the mapping structure."
    },
    "solutions": {
      "cpp": "Node* copyRandomList(Node* head) {\n    if (!head) return nullptr;\n    // 1. Interweave\n    Node* curr = head;\n    while (curr) {\n        Node* copy = new Node(curr->val);\n        copy->next = curr->next;\n        curr->next = copy;\n        curr = copy->next;\n    }\n    // 2. Link Random\n    curr = head;\n    while (curr) {\n        if (curr->random) curr->next->random = curr->random->next;\n        curr = curr->next->next;\n    }\n    // 3. Separate\n    curr = head;\n    Node* copyHead = head->next;\n    while (curr) {\n        Node* copy = curr->next;\n        curr->next = copy->next;\n        curr = curr->next;\n        if (copy->next) copy->next = copy->next->next;\n    }\n    return copyHead;\n}",
      "java": "public class Solution {\n    public Node copyRandomList(Node head) {\n        if (head == null) return null;\n        // 1. Interweave cloned nodes\n        Node curr = head;\n        while (curr != null) {\n            Node copy = new Node(curr.val);\n            copy.next = curr.next;\n            curr.next = copy;\n            curr = copy.next;\n        }\n        // 2. Link random pointers\n        curr = head;\n        while (curr != null) {\n            if (curr.random != null) curr.next.random = curr.random.next;\n            curr = curr.next.next;\n        }\n        // 3. Separate the two lists\n        curr = head;\n        Node copyHead = head.next;\n        while (curr != null) {\n            Node copy = curr.next;\n            curr.next = copy.next;\n            curr = curr.next;\n            if (copy.next != null) copy.next = copy.next.next;\n        }\n        return copyHead;\n    }\n}",
      "python": "def copyRandomList(head: 'Optional[Node]') -> 'Optional[Node]':\n    if not head: return None\n    curr = head\n    while curr:\n        copy = Node(curr.val)\n        copy.next = curr.next\n        curr.next = copy\n        curr = copy.next\n    curr = head\n    while curr:\n        if curr.random:\n            curr.next.random = curr.random.next\n        curr = curr.next.next\n    curr = head\n    copy_head = head.next\n    while curr:\n        copy = curr.next\n        curr.next = copy.next\n        curr = curr.next\n        if copy.next:\n            copy.next = copy.next.next\n    return copy_head",
      "javascript": "function copyRandomList(head) {\n    if (!head) return null;\n    let curr = head;\n    while (curr) {\n        const copy = new Node(curr.val);\n        copy.next = curr.next;\n        curr.next = copy;\n        curr = copy.next;\n    }\n    curr = head;\n    while (curr) {\n        if (curr.random) curr.next.random = curr.random.next;\n        curr = curr.next.next;\n    }\n    curr = head;\n    const copyHead = head.next;\n    while (curr) {\n        const copy = curr.next;\n        curr.next = copy.next;\n        curr = curr.next;\n        if (copy.next) copy.next = copy.next.next;\n    }\n    return copyHead;\n}"
    },
    "notes": "Restoring the original list's `next` pointers during separation is mandatory."
  }
];

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.LINKEDLIST_PROBLEMS = LINKEDLIST_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.LINKEDLIST_PROBLEMS = LINKEDLIST_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LINKEDLIST_PROBLEMS };
}
