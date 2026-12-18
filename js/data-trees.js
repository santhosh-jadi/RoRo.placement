// Section 6: Trees & BST (17 Questions - From Placement Preparation PDF)
const TREE_PROBLEMS = [
  {
    "id": "tree_1",
    "section": "trees-bst",
    "order": 1,
    "title": "Tree traversals: preorder, inorder, postorder",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Depth-First Search",
      "Tree Recursion"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "TCS",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "videoUrl": "https://www.youtube.com/embed/jmy0LaGET1I",
    "visualizationType": "tree",
    "description": "Given the root of a binary tree, return the Inorder (Left, Root, Right), Preorder (Root, Left, Right), and Postorder (Left, Right, Root) traversals of its nodes' values.",
    "examples": [
      {
        "input": "root = [1,null,2,3]",
        "output": "Inorder: [1,3,2], Preorder: [1,2,3], Postorder: [3,2,1]"
      }
    ],
    "bruteForce": {
      "intuition": "Simple recursion visiting child nodes in designated order.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H) recursion stack",
      "explanation": "Visits every node exactly once."
    },
    "optimized": {
      "intuition": "Morris Traversal for O(1) auxiliary space (using threaded binary tree) or explicit Stack simulation for iterative traversal.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1) Aux (Morris) / O(H) Stack",
      "explanation": "Threaded links from inorder predecessor to current node allow O(1) space traversal."
    },
    "solutions": {
      "cpp": "void inorder(TreeNode* root, vector<int>& res) {\n    if (!root) return;\n    inorder(root->left, res);\n    res.push_back(root->val);\n    inorder(root->right, res);\n}",
      "java": "public class Solution {\n    public List<Integer> inorderTraversal(TreeNode root) {\n        List<Integer> res = new ArrayList<>();\n        inorder(root, res);\n        return res;\n    }\n    private void inorder(TreeNode root, List<Integer> res) {\n        if (root == null) return;\n        inorder(root.left, res);\n        res.add(root.val);\n        inorder(root.right, res);\n    }\n}",
      "python": "def inorderTraversal(root: Optional[TreeNode]) -> list[int]:\n    res = []\n    def dfs(node):\n        if not node: return\n        dfs(node.left)\n        res.append(node.val)\n        dfs(node.right)\n    dfs(root)\n    return res",
      "javascript": "function inorderTraversal(root) {\n    const res = [];\n    function dfs(node) {\n        if (!node) return;\n        dfs(node.left);\n        res.push(node.val);\n        dfs(node.right);\n    }\n    dfs(root);\n    return res;\n}"
    },
    "notes": "Remember: Inorder traversal of a BST produces values in strictly sorted order."
  },
  {
    "id": "tree_2",
    "section": "trees-bst",
    "order": 2,
    "title": "Level-order traversal (BFS)",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Breadth-First Search",
      "Queue"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Facebook",
      "LinkedIn"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "videoUrl": "https://www.youtube.com/embed/6ZnyEApgFYg",
    "visualizationType": "tree",
    "description": "Given the `root` of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[9,20],[15,7]]"
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      }
    ],
    "bruteForce": {
      "intuition": "Compute height H, then for d = 1..H print all nodes at depth d.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(H)",
      "explanation": "Scans upper tree levels repeatedly."
    },
    "optimized": {
      "intuition": "Use a FIFO Queue: snapshot `levelSize = queue.size()`, pop all nodes of that level, record values, and enqueue children.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(W) where W is maximum width of tree",
      "explanation": "Each node enqueued and dequeued exactly once."
    },
    "solutions": {
      "cpp": "vector<vector<int>> levelOrder(TreeNode* root) {\n    if (!root) return {};\n    vector<vector<int>> res;\n    queue<TreeNode*> q;\n    q.push(root);\n    while (!q.empty()) {\n        int sz = q.size();\n        vector<int> level;\n        while (sz--) {\n            TreeNode* curr = q.front(); q.pop();\n            level.push_back(curr->val);\n            if (curr->left) q.push(curr->left);\n            if (curr->right) q.push(curr->right);\n        }\n        res.push_back(level);\n    }\n    return res;\n}",
      "java": "public class Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (root == null) return res;\n        Queue<TreeNode> q = new LinkedList<>();\n        q.offer(root);\n        while (!q.isEmpty()) {\n            int sz = q.size();\n            List<Integer> level = new ArrayList<>();\n            for (int i = 0; i < sz; i++) {\n                TreeNode curr = q.poll();\n                level.add(curr.val);\n                if (curr.left != null) q.offer(curr.left);\n                if (curr.right != null) q.offer(curr.right);\n            }\n            res.add(level);\n        }\n        return res;\n    }\n}",
      "python": "def levelOrder(root: Optional[TreeNode]) -> list[list[int]]:\n    if not root: return []\n    res, q = [], collections.deque([root])\n    while q:\n        level = []\n        for _ in range(len(q)):\n            curr = q.popleft()\n            level.append(curr.val)\n            if curr.left: q.append(curr.left)\n            if curr.right: q.append(curr.right)\n        res.append(level)\n    return res",
      "javascript": "function levelOrder(root) {\n    if (!root) return [];\n    const res = [], q = [root];\n    while (q.length > 0) {\n        const sz = q.length;\n        const level = [];\n        for (let i = 0; i < sz; i++) {\n            const curr = q.shift();\n            level.push(curr.val);\n            if (curr.left) q.push(curr.left);\n            if (curr.right) q.push(curr.right);\n        }\n        res.push(level);\n    }\n    return res;\n}"
    },
    "notes": "Freezing `levelSize = queue.size()` at the loop boundary guarantees distinct level grouping."
  },
  {
    "id": "tree_3",
    "section": "trees-bst",
    "order": 3,
    "title": "Find height/depth",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Tree Recursion",
      "Post-Order Calculation"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Apple",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "videoUrl": "https://www.youtube.com/embed/hTM3phJS6GE",
    "visualizationType": "tree",
    "description": "Given the `root` of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "3"
      },
      {
        "input": "root = [1,null,2]",
        "output": "2"
      }
    ],
    "bruteForce": {
      "intuition": "Traverse every root-to-leaf path and find max length.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Post-order bottom-up calculation is naturally optimal."
    },
    "optimized": {
      "intuition": "Bottom-up recursion: `maxDepth(node) = 1 + max(maxDepth(node.left), maxDepth(node.right))`. Base case: if null return 0.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H) Call Stack",
      "explanation": "Visits every node exactly once."
    },
    "solutions": {
      "cpp": "int maxDepth(TreeNode* root) {\n    if (!root) return 0;\n    return 1 + max(maxDepth(root->left), maxDepth(root->right));\n}",
      "java": "public class Solution {\n    public int maxDepth(TreeNode root) {\n        if (root == null) return 0;\n        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n    }\n}",
      "python": "def maxDepth(root: Optional[TreeNode]) -> int:\n    if not root: return 0\n    return 1 + max(maxDepth(root.left), maxDepth(root.right))",
      "javascript": "function maxDepth(root) {\n    if (!root) return 0;\n    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}"
    },
    "notes": "Height of leaf node is 1 (nodes) or 0 (edges). Confirm problem definition."
  },
  {
    "id": "tree_4",
    "section": "trees-bst",
    "order": 4,
    "title": "Count nodes and leaf nodes",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Tree Traversal",
      "Recursive Counting"
    ],
    "companies": [
      "TCS",
      "Infosys",
      "Wipro",
      "Amazon"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/count-leaves-in-binary-tree/1",
    "videoUrl": "https://www.youtube.com/embed/u-yWemKGWO0",
    "visualizationType": "tree",
    "description": "Given a binary tree, count: (A) Total number of nodes, and (B) Total number of leaf nodes (nodes with no children).",
    "examples": [
      {
        "input": "root = [1, 2, 3, 4, 5]",
        "output": "Total nodes: 5, Leaf nodes: 3 (nodes 3, 4, 5)"
      }
    ],
    "bruteForce": {
      "intuition": "Traverse tree with BFS/DFS incrementing counters.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Optimal linear counting."
    },
    "optimized": {
      "intuition": "Leaf node base case: `if (!node.left && !node.right) return 1`. For internal node: return `countLeaves(left) + countLeaves(right)`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Single recursive pass."
    },
    "solutions": {
      "cpp": "int countLeaves(TreeNode* root) {\n    if (!root) return 0;\n    if (!root->left && !root->right) return 1;\n    return countLeaves(root->left) + countLeaves(root->right);\n}",
      "java": "public class Solution {\n    public int countLeaves(TreeNode root) {\n        if (root == null) return 0;\n        if (root.left == null && root.right == null) return 1;\n        return countLeaves(root.left) + countLeaves(root.right);\n    }\n}",
      "python": "def countLeaves(root: Optional[TreeNode]) -> int:\n    if not root: return 0\n    if not root.left and not root.right: return 1\n    return countLeaves(root.left) + countLeaves(root.right)",
      "javascript": "function countLeaves(root) {\n    if (!root) return 0;\n    if (!root.left && !root.right) return 1;\n    return countLeaves(root.left) + countLeaves(root.right);\n}"
    },
    "notes": "Total nodes formula: `count(node) = 1 + count(left) + count(right)`."
  },
  {
    "id": "tree_5",
    "section": "trees-bst",
    "order": 5,
    "title": "Check if two trees are identical",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Tree Recursion",
      "Simultaneous Traversal"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/same-tree/",
    "videoUrl": "https://www.youtube.com/embed/vRbbcKXCxOw",
    "visualizationType": "tree",
    "description": "Given the roots of two binary trees `p` and `q`, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.",
    "examples": [
      {
        "input": "p = [1,2,3], q = [1,2,3]",
        "output": "true"
      },
      {
        "input": "p = [1,2], q = [1,null,2]",
        "output": "false"
      }
    ],
    "bruteForce": {
      "intuition": "Serialize both trees and compare string representations.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Creates unnecessary serialized strings."
    },
    "optimized": {
      "intuition": "Simultaneous DFS: If both null, return true. If one is null or values differ, return false. Return `isSameTree(p.left, q.left) && isSameTree(p.right, q.right)`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Short-circuits immediately on first mismatch."
    },
    "solutions": {
      "cpp": "bool isSameTree(TreeNode* p, TreeNode* q) {\n    if (!p && !q) return true;\n    if (!p || !q || p->val != q->val) return false;\n    return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);\n}",
      "java": "public class Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        if (p == null && q == null) return true;\n        if (p == null || q == null || p.val != q.val) return false;\n        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);\n    }\n}",
      "python": "def isSameTree(p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:\n    if not p and not q: return True\n    if not p or not q or p.val != q.val: return False\n    return isSameTree(p.left, q.left) and isSameTree(p.right, q.right)",
      "javascript": "function isSameTree(p, q) {\n    if (!p && !q) return true;\n    if (!p || !q || p.val !== q.val) return false;\n    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);\n}"
    },
    "notes": "Both structure and values must match simultaneously."
  },
  {
    "id": "tree_6",
    "section": "trees-bst",
    "order": 6,
    "title": "Check whether a binary tree is balanced",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Tree Recursion",
      "Bottom-Up Height Checking"
    ],
    "companies": [
      "Amazon",
      "Bloomberg",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/balanced-binary-tree/",
    "videoUrl": "https://www.youtube.com/embed/QfJsau0ItOY",
    "visualizationType": "tree",
    "description": "Given a binary tree, determine if it is height-balanced. A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "true"
      },
      {
        "input": "root = [1,2,2,3,3,null,null,4,4]",
        "output": "false"
      }
    ],
    "bruteForce": {
      "intuition": "For each node, compute height of left and right subtrees and check difference <= 1.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(H)",
      "explanation": "Recalculates height at every node."
    },
    "optimized": {
      "intuition": "Bottom-up DFS: return -1 immediately if subtree is unbalanced. Otherwise return actual height: `1 + max(left, right)`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Single post-order pass."
    },
    "solutions": {
      "cpp": "int checkHeight(TreeNode* root) {\n    if (!root) return 0;\n    int lh = checkHeight(root->left);\n    if (lh == -1) return -1;\n    int rh = checkHeight(root->right);\n    if (rh == -1) return -1;\n    if (abs(lh - rh) > 1) return -1;\n    return 1 + max(lh, rh);\n}\nbool isBalanced(TreeNode* root) {\n    return checkHeight(root) != -1;\n}",
      "java": "public class Solution {\n    public boolean isBalanced(TreeNode root) {\n        return checkHeight(root) != -1;\n    }\n    private int checkHeight(TreeNode root) {\n        if (root == null) return 0;\n        int lh = checkHeight(root.left);\n        if (lh == -1) return -1;\n        int rh = checkHeight(root.right);\n        if (rh == -1) return -1;\n        if (Math.abs(lh - rh) > 1) return -1;\n        return 1 + Math.max(lh, rh);\n    }\n}",
      "python": "def isBalanced(root: Optional[TreeNode]) -> bool:\n    def check(node):\n        if not node: return 0\n        l = check(node.left)\n        if l == -1: return -1\n        r = check(node.right)\n        if r == -1: return -1\n        if abs(l - r) > 1: return -1\n        return 1 + max(l, r)\n    return check(root) != -1",
      "javascript": "function isBalanced(root) {\n    function check(node) {\n        if (!node) return 0;\n        const l = check(node.left);\n        if (l === -1) return -1;\n        const r = check(node.right);\n        if (r === -1) return -1;\n        if (Math.abs(l - r) > 1) return -1;\n        return 1 + Math.max(l, r);\n    }\n    return check(root) !== -1;\n}"
    },
    "notes": "Returning -1 acts as an early exit sentinel signal, preventing unnecessary traversals."
  },
  {
    "id": "tree_7",
    "section": "trees-bst",
    "order": 7,
    "title": "Diameter of a binary tree",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Tree Recursion",
      "Post-Order Bottom-Up"
    ],
    "companies": [
      "Amazon",
      "Facebook",
      "Microsoft",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/diameter-of-binary-tree/",
    "videoUrl": "https://www.youtube.com/embed/bkxqA8Rfo04",
    "visualizationType": "tree",
    "description": "Given the `root` of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root.",
    "examples": [
      {
        "input": "root = [1,2,3,4,5]",
        "output": "3 (Path [4,2,1,3] or [5,2,1,3] - 3 edges)"
      },
      {
        "input": "root = [1,2]",
        "output": "1"
      }
    ],
    "bruteForce": {
      "intuition": "At each node, diameter = height(left) + height(right). Recurse for all nodes in O(N²).",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(H)",
      "explanation": "Duplicate height calculations."
    },
    "optimized": {
      "intuition": "Compute diameter bottom-up during a single height calculation pass: update `maxDiameter = max(maxDiameter, leftH + rightH)`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Single post-order DFS."
    },
    "solutions": {
      "cpp": "int maxD = 0;\nint height(TreeNode* root) {\n    if (!root) return 0;\n    int lh = height(root->left), rh = height(root->right);\n    maxD = max(maxD, lh + rh);\n    return 1 + max(lh, rh);\n}\nint diameterOfBinaryTree(TreeNode* root) {\n    maxD = 0;\n    height(root);\n    return maxD;\n}",
      "java": "public class Solution {\n    private int maxDiameter = 0;\n    public int diameterOfBinaryTree(TreeNode root) {\n        maxDiameter = 0;\n        height(root);\n        return maxDiameter;\n    }\n    private int height(TreeNode root) {\n        if (root == null) return 0;\n        int lh = height(root.left);\n        int rh = height(root.right);\n        maxDiameter = Math.max(maxDiameter, lh + rh);\n        return 1 + Math.max(lh, rh);\n    }\n}",
      "python": "def diameterOfBinaryTree(root: Optional[TreeNode]) -> int:\n    max_d = 0\n    def height(node):\n        nonlocal max_d\n        if not node: return 0\n        l, r = height(node.left), height(node.right)\n        max_d = max(max_d, l + r)\n        return 1 + max(l, r)\n    height(root)\n    return max_d",
      "javascript": "function diameterOfBinaryTree(root) {\n    let maxD = 0;\n    function height(node) {\n        if (!node) return 0;\n        const l = height(node.left);\n        const r = height(node.right);\n        maxD = Math.max(maxD, l + r);\n        return 1 + Math.max(l, r);\n    }\n    height(root);\n    return maxD;\n}"
    },
    "notes": "Diameter is measured in edges (length = number of nodes - 1)."
  },
  {
    "id": "tree_8",
    "section": "trees-bst",
    "order": 8,
    "title": "Maximum path sum",
    "difficulty": "Hard",
    "priority": "★★★ Must Do",
    "patterns": [
      "Tree DP",
      "Post-Order",
      "Clamping Negative Gains"
    ],
    "companies": [
      "Amazon",
      "Facebook",
      "Microsoft",
      "Google",
      "ByteDance"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "videoUrl": "https://www.youtube.com/embed/Hr5cWUld4vU",
    "visualizationType": "tree",
    "description": "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge connecting them. A node can only appear in the sequence at most once. Return the maximum path sum of any non-empty path.",
    "examples": [
      {
        "input": "root = [1,2,3]",
        "output": "6 (Path 2 -> 1 -> 3)"
      },
      {
        "input": "root = [-10,9,20,null,null,15,7]",
        "output": "42 (Path 15 -> 20 -> 7)"
      }
    ],
    "bruteForce": {
      "intuition": "Evaluate all paths between all pairs of nodes.",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(H)",
      "explanation": "Exponentially many paths without DP."
    },
    "optimized": {
      "intuition": "Post-order DFS: for each node, compute `maxGain(left)` and `maxGain(right)`, clamping negative returns to 0 (`max(0, gain)`). Update `maxSum = max(maxSum, node.val + leftGain + rightGain)`. Return `node.val + max(leftGain, rightGain)` to parent.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Every node evaluated in O(1) time."
    },
    "solutions": {
      "cpp": "int maxSum = INT_MIN;\nint maxGain(TreeNode* root) {\n    if (!root) return 0;\n    int l = max(0, maxGain(root->left));\n    int r = max(0, maxGain(root->right));\n    maxSum = max(maxSum, root->val + l + r);\n    return root->val + max(l, r);\n}\nint maxPathSum(TreeNode* root) {\n    maxSum = INT_MIN;\n    maxGain(root);\n    return maxSum;\n}",
      "java": "public class Solution {\n    private int maxSum = Integer.MIN_VALUE;\n    public int maxPathSum(TreeNode root) {\n        maxSum = Integer.MIN_VALUE;\n        maxGain(root);\n        return maxSum;\n    }\n    private int maxGain(TreeNode root) {\n        if (root == null) return 0;\n        int l = Math.max(0, maxGain(root.left));\n        int r = Math.max(0, maxGain(root.right));\n        maxSum = Math.max(maxSum, root.val + l + r);\n        return root.val + Math.max(l, r);\n    }\n}",
      "python": "def maxPathSum(root: Optional[TreeNode]) -> int:\n    max_sum = -float('inf')\n    def max_gain(node):\n        nonlocal max_sum\n        if not node: return 0\n        l = max(0, max_gain(node.left))\n        r = max(0, max_gain(node.right))\n        max_sum = max(max_sum, node.val + l + r)\n        return node.val + max(l, r)\n    max_gain(root)\n    return max_sum",
      "javascript": "function maxPathSum(root) {\n    let maxSum = -Infinity;\n    function maxGain(node) {\n        if (!node) return 0;\n        const l = Math.max(0, maxGain(node.left));\n        const r = Math.max(0, maxGain(node.right));\n        maxSum = Math.max(maxSum, node.val + l + r);\n        return node.val + Math.max(l, r);\n    }\n    maxGain(root);\n    return maxSum;\n}"
    },
    "notes": "Clamping `Math.max(0, gain)` ensures we don't include branches that decrease total sum."
  },
  {
    "id": "tree_9",
    "section": "trees-bst",
    "order": 9,
    "title": "Lowest Common Ancestor in a binary tree",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "Tree Recursion",
      "Lowest Common Ancestor"
    ],
    "companies": [
      "Amazon",
      "Facebook",
      "Microsoft",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    "videoUrl": "https://www.youtube.com/embed/WO1t1-pL4_4",
    "visualizationType": "tree",
    "description": "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes `p` and `q`. The LCA is defined as the lowest node in T that has both p and q as descendants.",
    "examples": [
      {
        "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1",
        "output": "3"
      },
      {
        "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4",
        "output": "5"
      }
    ],
    "bruteForce": {
      "intuition": "Find paths from root to p and root to q, then compare paths.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Stores paths in separate lists."
    },
    "optimized": {
      "intuition": "Bottom-up recursion: if node == p or node == q, return node. Recurse left and right: if both return non-null, current node is the LCA!",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "If only one side returns non-null, bubble that node up."
    },
    "solutions": {
      "cpp": "TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n    if (!root || root == p || root == q) return root;\n    TreeNode* l = lowestCommonAncestor(root->left, p, q);\n    TreeNode* r = lowestCommonAncestor(root->right, p, q);\n    if (l && r) return root;\n    return l ? l : r;\n}",
      "java": "public class Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        if (root == null || root == p || root == q) return root;\n        TreeNode l = lowestCommonAncestor(root.left, p, q);\n        TreeNode r = lowestCommonAncestor(root.right, p, q);\n        if (l != null && r != null) return root;\n        return (l != null) ? l : r;\n    }\n}",
      "python": "def lowestCommonAncestor(root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':\n    if not root or root == p or root == q: return root\n    l = lowestCommonAncestor(root.left, p, q)\n    r = lowestCommonAncestor(root.right, p, q)\n    if l and r: return root\n    return l or r",
      "javascript": "function lowestCommonAncestor(root, p, q) {\n    if (!root || root === p || root === q) return root;\n    const l = lowestCommonAncestor(root.left, p, q);\n    const r = lowestCommonAncestor(root.right, p, q);\n    if (l && r) return root;\n    return l || r;\n}"
    },
    "notes": "Elegant 4-line recursive post-order LCA solution."
  },
  {
    "id": "tree_10",
    "section": "trees-bst",
    "order": 10,
    "title": "Zigzag level-order traversal",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "BFS",
      "Alternating Direction Deque"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Bloomberg",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    "videoUrl": "https://www.youtube.com/embed/eDdPZ42ucFM",
    "visualizationType": "tree",
    "description": "Given the `root` of a binary tree, return the zigzag level order traversal of its nodes' values (i.e., from left to right, then right to left for the next level and alternate between).",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[20,9],[15,7]]"
      }
    ],
    "bruteForce": {
      "intuition": "Perform standard level-order BFS, then reverse alternate level lists.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Requires reversing arrays on alternate levels."
    },
    "optimized": {
      "intuition": "Standard BFS queue with a boolean flag `leftToRight`. Insert at front or back of current level list directly.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(W)",
      "explanation": "Direct index insertion avoids separate array reversal."
    },
    "solutions": {
      "cpp": "vector<vector<int>> zigzagLevelOrder(TreeNode* root) {\n    if (!root) return {};\n    vector<vector<int>> res;\n    queue<TreeNode*> q;\n    q.push(root);\n    bool l2r = true;\n    while (!q.empty()) {\n        int sz = q.size();\n        vector<int> level(sz);\n        for (int i = 0; i < sz; i++) {\n            TreeNode* curr = q.front(); q.pop();\n            int idx = l2r ? i : sz - 1 - i;\n            level[idx] = curr->val;\n            if (curr->left) q.push(curr->left);\n            if (curr->right) q.push(curr->right);\n        }\n        res.push_back(level);\n        l2r = !l2r;\n    }\n    return res;\n}",
      "java": "public class Solution {\n    public List<List<Integer>> zigzagLevelOrder(TreeNode root) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (root == null) return res;\n        Queue<TreeNode> q = new LinkedList<>();\n        q.offer(root);\n        boolean l2r = true;\n        while (!q.isEmpty()) {\n            int sz = q.size();\n            List<Integer> level = new ArrayList<>(Collections.nCopies(sz, 0));\n            for (int i = 0; i < sz; i++) {\n                TreeNode curr = q.poll();\n                int idx = l2r ? i : sz - 1 - i;\n                level.set(idx, curr.val);\n                if (curr.left != null) q.offer(curr.left);\n                if (curr.right != null) q.offer(curr.right);\n            }\n            res.add(level);\n            l2r = !l2r;\n        }\n        return res;\n    }\n}",
      "python": "def zigzagLevelOrder(root: Optional[TreeNode]) -> list[list[int]]:\n    if not root: return []\n    res, q, l2r = [], collections.deque([root]), True\n    while q:\n        level = collections.deque()\n        for _ in range(len(q)):\n            curr = q.popleft()\n            if l2r: level.append(curr.val)\n            else: level.appendleft(curr.val)\n            if curr.left: q.append(curr.left)\n            if curr.right: q.append(curr.right)\n        res.append(list(level))\n        l2r = not l2r\n    return res",
      "javascript": "function zigzagLevelOrder(root) {\n    if (!root) return [];\n    const res = [], q = [root];\n    let l2r = true;\n    while (q.length > 0) {\n        const sz = q.length;\n        const level = new Array(sz);\n        for (let i = 0; i < sz; i++) {\n            const curr = q.shift();\n            const idx = l2r ? i : sz - 1 - i;\n            level[idx] = curr.val;\n            if (curr.left) q.push(curr.left);\n            if (curr.right) q.push(curr.right);\n        }\n        res.push(level);\n        l2r = !l2r;\n    }\n    return res;\n}"
    },
    "notes": "Toggle boolean flag `l2r = !l2r` at the conclusion of each level."
  },
  {
    "id": "tree_11",
    "section": "trees-bst",
    "order": 11,
    "title": "Right/left view",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "BFS Level Order",
      "Rightmost Node Selection"
    ],
    "companies": [
      "Amazon",
      "Facebook",
      "Microsoft",
      "Qualcomm"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-right-side-view/",
    "videoUrl": "https://www.youtube.com/embed/KV4mRzTjlAk",
    "visualizationType": "tree",
    "description": "Given the `root` of a binary tree, imagine yourself standing on the right (or left) side of it, return the values of the nodes you can see ordered from top to bottom.",
    "examples": [
      {
        "input": "root = [1,2,3,null,5,null,4]",
        "output": "Right View: [1, 3, 4]"
      },
      {
        "input": "root = [1,null,3]",
        "output": "[1, 3]"
      }
    ],
    "bruteForce": {
      "intuition": "Standard level order traversal collecting last element of every level.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(W)",
      "explanation": "BFS traversal."
    },
    "optimized": {
      "intuition": "Reverse preorder DFS (Root -> Right -> Left). When `level == result.size()`, add `node.val`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Visits the rightmost node at each depth first."
    },
    "solutions": {
      "cpp": "void dfs(TreeNode* root, int level, vector<int>& res) {\n    if (!root) return;\n    if (level == res.size()) res.push_back(root->val);\n    dfs(root->right, level + 1, res);\n    dfs(root->left, level + 1, res);\n}\nvector<int> rightSideView(TreeNode* root) {\n    vector<int> res;\n    dfs(root, 0, res);\n    return res;\n}",
      "java": "public class Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        List<Integer> res = new ArrayList<>();\n        dfs(root, 0, res);\n        return res;\n    }\n    private void dfs(TreeNode root, int level, List<Integer> res) {\n        if (root == null) return;\n        if (level == res.size()) res.add(root.val);\n        dfs(root.right, level + 1, res);\n        dfs(root.left, level + 1, res);\n    }\n}",
      "python": "def rightSideView(root: Optional[TreeNode]) -> list[int]:\n    res = []\n    def dfs(node, level):\n        if not node: return\n        if level == len(res): res.append(node.val)\n        dfs(node.right, level + 1)\n        dfs(node.left, level + 1)\n    dfs(root, 0)\n    return res",
      "javascript": "function rightSideView(root) {\n    const res = [];\n    function dfs(node, level) {\n        if (!node) return;\n        if (level === res.length) res.push(node.val);\n        dfs(node.right, level + 1);\n        dfs(node.left, level + 1);\n    }\n    dfs(root, 0);\n    return res;\n}"
    },
    "notes": "For Left Side View, simply swap order to `dfs(root.left)` before `dfs(root.right)`."
  },
  {
    "id": "tree_12",
    "section": "trees-bst",
    "order": 12,
    "title": "Serialize and deserialize a binary tree",
    "difficulty": "Hard",
    "priority": "★★★ Must Do",
    "patterns": [
      "Tree Serialization",
      "Preorder / BFS Queue"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Facebook",
      "Microsoft",
      "Uber"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    "videoUrl": "https://www.youtube.com/embed/-YbXySKJsX8",
    "visualizationType": "tree",
    "description": "Design an algorithm to serialize and deserialize a binary tree. Serialization is the process of converting a tree to a string, and deserialization is converting that string back to the original tree structure.",
    "examples": [
      {
        "input": "root = [1,2,3,null,null,4,5]",
        "output": "Serialized string: '1,2,null,null,3,4,null,null,5,null,null'"
      }
    ],
    "bruteForce": {
      "intuition": "Store Inorder and Preorder traversals (requires unique values and extra storage).",
      "timeComplexity": "O(N²)",
      "spaceComplexity": "O(N)",
      "explanation": "Suboptimal reconstruction."
    },
    "optimized": {
      "intuition": "Preorder traversal with delimiters and `#` or `null` for empty nodes. Deserialize using a Queue of tokens.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Single pass string build and rebuild."
    },
    "solutions": {
      "cpp": "string serialize(TreeNode* root) {\n    if (!root) return \"#,\";\n    return to_string(root->val) + \",\" + serialize(root->left) + serialize(root->right);\n}\nTreeNode* build(stringstream& ss) {\n    string val;\n    getline(ss, val, ',');\n    if (val == \"#\") return nullptr;\n    TreeNode* root = new TreeNode(stoi(val));\n    root->left = build(ss);\n    root->right = build(ss);\n    return root;\n}\nTreeNode* deserialize(string data) {\n    stringstream ss(data);\n    return build(ss);\n}",
      "java": "public class Codec {\n    public String serialize(TreeNode root) {\n        StringBuilder sb = new StringBuilder();\n        buildString(root, sb);\n        return sb.toString();\n    }\n    private void buildString(TreeNode root, StringBuilder sb) {\n        if (root == null) { sb.append(\"#,\"); return; }\n        sb.append(root.val).append(\",\");\n        buildString(root.left, sb);\n        buildString(root.right, sb);\n    }\n    public TreeNode deserialize(String data) {\n        Queue<String> q = new LinkedList<>(Arrays.asList(data.split(\",\")));\n        return buildTree(q);\n    }\n    private TreeNode buildTree(Queue<String> q) {\n        String val = q.poll();\n        if (val.equals(\"#\")) return null;\n        TreeNode node = new TreeNode(Integer.parseInt(val));\n        node.left = buildTree(q);\n        node.right = buildTree(q);\n        return node;\n    }\n}",
      "python": "class Codec:\n    def serialize(self, root):\n        def rserialize(root, string):\n            if root is None: string += 'None,'\n            else:\n                string += str(root.val) + ','\n                string = rserialize(root.left, string)\n                string = rserialize(root.right, string)\n            return string\n        return rserialize(root, '')\n    def deserialize(self, data):\n        def rdeserialize(l):\n            if l[0] == 'None':\n                l.pop(0); return None\n            root = TreeNode(l[0])\n            l.pop(0)\n            root.left = rdeserialize(l)\n            root.right = rdeserialize(l)\n            return root\n        data_list = data.split(',')\n        return rdeserialize(data_list)",
      "javascript": "function serialize(root) {\n    if (!root) return '#';\n    return root.val + ',' + serialize(root.left) + ',' + serialize(root.right);\n}\nfunction deserialize(data) {\n    const q = data.split(',');\n    function build() {\n        const val = q.shift();\n        if (val === '#') return null;\n        const node = new TreeNode(Number(val));\n        node.left = build();\n        node.right = build();\n        return node;\n    }\n    return build();\n}"
    },
    "notes": "Frequently asked system-design related algorithm question."
  },
  {
    "id": "tree_13",
    "section": "trees-bst",
    "order": 13,
    "title": "Validate a Binary Search Tree",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "BST Invariant",
      "Min/Max Boundary Passing"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Bloomberg",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/validate-binary-search-tree/",
    "videoUrl": "https://www.youtube.com/embed/s6ATEkipzow",
    "visualizationType": "tree",
    "description": "Given the `root` of a binary tree, determine if it is a valid binary search tree (BST). Every node in the left subtree must be strictly less than node.val, and every node in the right subtree strictly greater.",
    "examples": [
      {
        "input": "root = [2,1,3]",
        "output": "true"
      },
      {
        "input": "root = [5,1,4,null,null,3,6]",
        "output": "false (Node 4 in right subtree has child 3 < 5)"
      }
    ],
    "bruteForce": {
      "intuition": "Only compare node with immediate children (node.left.val < node.val < node.right.val).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "INCORRECT! Fails when a descendant violates grandparent boundaries."
    },
    "optimized": {
      "intuition": "Pass valid boundaries down recursion: `validate(node, min, max)`. If `min != null && node.val <= min` or `max != null && node.val >= max`, return false.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Enforces global BST invariant for every node."
    },
    "solutions": {
      "cpp": "bool validate(TreeNode* root, long long minV, long long maxV) {\n    if (!root) return true;\n    if (root->val <= minV || root->val >= maxV) return false;\n    return validate(root->left, minV, root->val) && validate(root->right, root->val, maxV);\n}\nbool isValidBST(TreeNode* root) {\n    return validate(root, LLONG_MIN, LLONG_MAX);\n}",
      "java": "public class Solution {\n    public boolean isValidBST(TreeNode root) {\n        return validate(root, null, null);\n    }\n    private boolean validate(TreeNode node, Integer min, Integer max) {\n        if (node == null) return true;\n        if ((min != null && node.val <= min) || (max != null && node.val >= max)) return false;\n        return validate(node.left, min, node.val) && validate(node.right, node.val, max);\n    }\n}",
      "python": "def isValidBST(root: Optional[TreeNode]) -> bool:\n    def validate(node, low=-float('inf'), high=float('inf')):\n        if not node: return True\n        if node.val <= low or node.val >= high: return False\n        return validate(node.left, low, node.val) and validate(node.right, node.val, high)\n    return validate(root)",
      "javascript": "function isValidBST(root) {\n    function validate(node, min, max) {\n        if (!node) return true;\n        if ((min !== null && node.val <= min) || (max !== null && node.val >= max)) return false;\n        return validate(node.left, min, node.val) && validate(node.right, node.val, max);\n    }\n    return validate(root, null, null);\n}"
    },
    "notes": "Use Long or null boundaries to prevent edge-case false failures on Integer.MIN_VALUE."
  },
  {
    "id": "tree_14",
    "section": "trees-bst",
    "order": 14,
    "title": "Search/insert/delete in BST",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "BST CRUD",
      "Inorder Successor Deletion"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Uber",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/delete-node-in-a-bst/",
    "videoUrl": "https://www.youtube.com/embed/gcULXE7ViZw",
    "visualizationType": "tree",
    "description": "Given a root node reference of a BST and a key, search, insert, and delete the node with the given key in the BST. Return the root node reference of the BST.",
    "examples": [
      {
        "input": "root = [5,3,6,2,4,null,7], key = 3",
        "output": "[5,4,6,2,null,null,7]"
      }
    ],
    "bruteForce": {
      "intuition": "Rebuild the entire tree from scratch.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Unnecessary recreation."
    },
    "optimized": {
      "intuition": "Deletion 3 cases: 1) Leaf: return null. 2) Single child: return child. 3) Two children: find Inorder Successor (min in right subtree), copy value, and delete successor recursively.",
      "timeComplexity": "O(H) where H is tree height",
      "spaceComplexity": "O(H)",
      "explanation": "Standard logarithmic BST operation."
    },
    "solutions": {
      "cpp": "TreeNode* deleteNode(TreeNode* root, int key) {\n    if (!root) return nullptr;\n    if (key < root->val) root->left = deleteNode(root->left, key);\n    else if (key > root->val) root->right = deleteNode(root->right, key);\n    else {\n        if (!root->left) return root->right;\n        if (!root->right) return root->left;\n        TreeNode* succ = root->right;\n        while (succ->left) succ = succ->left;\n        root->val = succ->val;\n        root->right = deleteNode(root->right, succ->val);\n    }\n    return root;\n}",
      "java": "public class Solution {\n    public TreeNode deleteNode(TreeNode root, int key) {\n        if (root == null) return null;\n        if (key < root.val) root.left = deleteNode(root.left, key);\n        else if (key > root.val) root.right = deleteNode(root.right, key);\n        else {\n            if (root.left == null) return root.right;\n            if (root.right == null) return root.left;\n            TreeNode succ = root.right;\n            while (succ.left != null) succ = succ.left;\n            root.val = succ.val;\n            root.right = deleteNode(root.right, succ.val);\n        }\n        return root;\n    }\n}",
      "python": "def deleteNode(root: Optional[TreeNode], key: int) -> Optional[TreeNode]:\n    if not root: return None\n    if key < root.val: root.left = deleteNode(root.left, key)\n    elif key > root.val: root.right = deleteNode(root.right, key)\n    else:\n        if not root.left: return root.right\n        if not root.right: return root.left\n        succ = root.right\n        while succ.left: succ = succ.left\n        root.val = succ.val\n        root.right = deleteNode(root.right, succ.val)\n    return root",
      "javascript": "function deleteNode(root, key) {\n    if (!root) return null;\n    if (key < root.val) root.left = deleteNode(root.left, key);\n    else if (key > root.val) root.right = deleteNode(root.right, key);\n    else {\n        if (!root.left) return root.right;\n        if (!root.right) return root.left;\n        let succ = root.right;\n        while (succ.left) succ = succ.left;\n        root.val = succ.val;\n        root.right = deleteNode(root.right, succ.val);\n    }\n    return root;\n}"
    },
    "notes": "Inorder successor is the leftmost node in the right subtree."
  },
  {
    "id": "tree_15",
    "section": "trees-bst",
    "order": 15,
    "title": "Kth smallest element in BST",
    "difficulty": "Medium",
    "priority": "★★★ Must Do",
    "patterns": [
      "BST Inorder Traversal",
      "Iterative Stack"
    ],
    "companies": [
      "Amazon",
      "Facebook",
      "Microsoft",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "videoUrl": "https://www.youtube.com/embed/5LUXSvlkUrw",
    "visualizationType": "tree",
    "description": "Given the `root` of a binary search tree, and an integer `k`, return the `k`-th smallest value (1-indexed) of all the values of the nodes in the tree.",
    "examples": [
      {
        "input": "root = [3,1,4,null,2], k = 1",
        "output": "1"
      },
      {
        "input": "root = [5,3,6,2,4,null,null,1], k = 3",
        "output": "3"
      }
    ],
    "bruteForce": {
      "intuition": "Inorder traversal into a list and return list[k - 1].",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "explanation": "Stores all nodes."
    },
    "optimized": {
      "intuition": "Iterative Inorder traversal using a Stack. Decrement k on every pop; return node value when k == 0.",
      "timeComplexity": "O(H + K)",
      "spaceComplexity": "O(H)",
      "explanation": "Terminates early as soon as the K-th smallest element is reached."
    },
    "solutions": {
      "cpp": "int kthSmallest(TreeNode* root, int k) {\n    stack<TreeNode*> st;\n    while (root || !st.empty()) {\n        while (root) { st.push(root); root = root->left; }\n        root = st.top(); st.pop();\n        if (--k == 0) return root->val;\n        root = root->right;\n    }\n    return -1;\n}",
      "java": "public class Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        Deque<TreeNode> st = new ArrayDeque<>();\n        while (root != null || !st.isEmpty()) {\n            while (root != null) { st.push(root); root = root.left; }\n            root = st.pop();\n            if (--k == 0) return root.val;\n            root = root.right;\n        }\n        return -1;\n    }\n}",
      "python": "def kthSmallest(root: Optional[TreeNode], k: int) -> int:\n    st = []\n    while root or st:\n        while root:\n            st.append(root); root = root.left\n        root = st.pop()\n        k -= 1\n        if k == 0: return root.val\n        root = root.right\n    return -1",
      "javascript": "function kthSmallest(root, k) {\n    const st = [];\n    while (root || st.length > 0) {\n        while (root) { st.push(root); root = root.left; }\n        root = st.pop();\n        if (--k === 0) return root.val;\n        root = root.right;\n    }\n    return -1;\n}"
    },
    "notes": "Inorder traversal of BST visits keys in strictly increasing order."
  },
  {
    "id": "tree_16",
    "section": "trees-bst",
    "order": 16,
    "title": "LCA in BST",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "BST Directional Search",
      "Divide & Conquer"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Facebook",
      "Twitter"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    "videoUrl": "https://www.youtube.com/embed/gs2LMfuOR9k",
    "visualizationType": "tree",
    "description": "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes `p` and `q` in the BST in O(H) time.",
    "examples": [
      {
        "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
        "output": "6"
      },
      {
        "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4",
        "output": "2"
      }
    ],
    "bruteForce": {
      "intuition": "Use standard binary tree LCA recursion.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)",
      "explanation": "Does not take advantage of BST key ordering."
    },
    "optimized": {
      "intuition": "BST Property: If both p and q are smaller than root, LCA is in left subtree. If both are larger, LCA is in right subtree. Otherwise, root is the split point (LCA)!",
      "timeComplexity": "O(H)",
      "spaceComplexity": "O(1) Iterative",
      "explanation": "Follows a single directional path from root to LCA in O(1) space."
    },
    "solutions": {
      "cpp": "TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n    while (root) {\n        if (p->val < root->val && q->val < root->val) root = root->left;\n        else if (p->val > root->val && q->val > root->val) root = root->right;\n        else return root;\n    }\n    return nullptr;\n}",
      "java": "public class Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        while (root != null) {\n            if (p.val < root.val && q.val < root.val) root = root.left;\n            else if (p.val > root.val && q.val > root.val) root = root.right;\n            else return root;\n        }\n        return null;\n    }\n}",
      "python": "def lowestCommonAncestor(root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':\n    while root:\n        if p.val < root.val and q.val < root.val: root = root.left\n        elif p.val > root.val and q.val > root.val: root = root.right\n        else: return root\n    return None",
      "javascript": "function lowestCommonAncestor(root, p, q) {\n    while (root) {\n        if (p.val < root.val && q.val < root.val) root = root.left;\n        else if (p.val > root.val && q.val > root.val) root = root.right;\n        else return root;\n    }\n    return null;\n}"
    },
    "notes": "Requires zero recursion stack space; runs in strict O(1) memory."
  },
  {
    "id": "tree_17",
    "section": "trees-bst",
    "order": 17,
    "title": "Convert sorted array to balanced BST",
    "difficulty": "Easy",
    "priority": "★★★ Must Do",
    "patterns": [
      "Divide & Conquer",
      "Binary Search Tree Construction"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Apple",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
    "videoUrl": "https://www.youtube.com/embed/0K0uCMYq5ng",
    "visualizationType": "tree",
    "description": "Given an integer array `nums` where the elements are sorted in ascending order, convert it to a height-balanced binary search tree.",
    "examples": [
      {
        "input": "nums = [-10,-3,0,5,9]",
        "output": "[0,-3,9,-10,null,5]"
      },
      {
        "input": "nums = [1,3]",
        "output": "[3,1]"
      }
    ],
    "bruteForce": {
      "intuition": "Insert elements one by one into an AVL tree with rebalancing.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(log N)",
      "explanation": "Unnecessary rotation overhead."
    },
    "optimized": {
      "intuition": "Pick `mid = (left + right) / 2` as root. Recursively construct left subtree from `nums[left..mid-1]` and right subtree from `nums[mid+1..right]`.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(log N) Call Stack",
      "explanation": "Evenly splits elements, guaranteeing height-balanced tree with depth log2(N)."
    },
    "solutions": {
      "cpp": "TreeNode* build(vector<int>& nums, int l, int r) {\n    if (l > r) return nullptr;\n    int mid = l + (r - l) / 2;\n    TreeNode* root = new TreeNode(nums[mid]);\n    root->left = build(nums, l, mid - 1);\n    root->right = build(nums, mid + 1, r);\n    return root;\n}\nTreeNode* sortedArrayToBST(vector<int>& nums) {\n    return build(nums, 0, nums.size() - 1);\n}",
      "java": "public class Solution {\n    public TreeNode sortedArrayToBST(int[] nums) {\n        return build(nums, 0, nums.length - 1);\n    }\n    private TreeNode build(int[] nums, int l, int r) {\n        if (l > r) return null;\n        int mid = l + (r - l) / 2;\n        TreeNode root = new TreeNode(nums[mid]);\n        root.left = build(nums, l, mid - 1);\n        root.right = build(nums, mid + 1, r);\n        return root;\n    }\n}",
      "python": "def sortedArrayToBST(nums: list[int]) -> Optional[TreeNode]:\n    def build(l, r):\n        if l > r: return None\n        mid = (l + r) // 2\n        root = TreeNode(nums[mid])\n        root.left = build(l, mid - 1)\n        root.right = build(mid + 1, r)\n        return root\n    return build(0, len(nums) - 1)",
      "javascript": "function sortedArrayToBST(nums) {\n    function build(l, r) {\n        if (l > r) return null;\n        const mid = Math.floor(l + (r - l) / 2);\n        const root = new TreeNode(nums[mid]);\n        root.left = build(l, mid - 1);\n        root.right = build(mid + 1, r);\n        return root;\n    }\n    return build(0, nums.length - 1);\n}"
    },
    "notes": "Master Theorem recurrence T(N) = 2T(N/2) + O(1) yields O(N) time."
  }
];

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.TREE_PROBLEMS = TREE_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.TREE_PROBLEMS = TREE_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TREE_PROBLEMS };
}
