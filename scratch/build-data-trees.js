// ==========================================================================
// Generator: js/data-trees.js (17 Trees & BST Questions from PDF)
// ==========================================================================

const fs = require('fs');
const path = require('path');

const TREE_PROBLEMS = [
  {
    id: "tree_1",
    section: "trees-bst",
    order: 1,
    title: "Tree traversals: preorder, inorder, postorder",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Depth-First Search", "Tree Recursion"],
    companies: ["Amazon", "Microsoft", "TCS", "Infosys"],
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    videoUrl: "https://www.youtube.com/embed/jmy0LaGET1I",
    visualizationType: "tree",
    description: "Given the root of a binary tree, return the Inorder (Left, Root, Right), Preorder (Root, Left, Right), and Postorder (Left, Right, Root) traversals of its nodes' values.",
    examples: [
      { input: "root = [1,null,2,3]", output: "Inorder: [1,3,2], Preorder: [1,2,3], Postorder: [3,2,1]" }
    ],
    bruteForce: {
      intuition: "Simple recursion visiting child nodes in designated order.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H) recursion stack",
      explanation: "Visits every node exactly once."
    },
    optimized: {
      intuition: "Morris Traversal for O(1) auxiliary space (using threaded binary tree) or explicit Stack simulation for iterative traversal.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) Aux (Morris) / O(H) Stack",
      explanation: "Threaded links from inorder predecessor to current node allow O(1) space traversal."
    },
    solutions: {
      cpp: `void inorder(TreeNode* root, vector<int>& res) {
    if (!root) return;
    inorder(root->left, res);
    res.push_back(root->val);
    inorder(root->right, res);
}`,
      java: `public class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        inorder(root, res);
        return res;
    }
    private void inorder(TreeNode root, List<Integer> res) {
        if (root == null) return;
        inorder(root.left, res);
        res.add(root.val);
        inorder(root.right, res);
    }
}`,
      python: `def inorderTraversal(root: Optional[TreeNode]) -> list[int]:
    res = []
    def dfs(node):
        if not node: return
        dfs(node.left)
        res.append(node.val)
        dfs(node.right)
    dfs(root)
    return res`,
      javascript: `function inorderTraversal(root) {
    const res = [];
    function dfs(node) {
        if (!node) return;
        dfs(node.left);
        res.push(node.val);
        dfs(node.right);
    }
    dfs(root);
    return res;
}`
    },
    notes: "Remember: Inorder traversal of a BST produces values in strictly sorted order."
  },
  {
    id: "tree_2",
    section: "trees-bst",
    order: 2,
    title: "Level-order traversal (BFS)",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Breadth-First Search", "Queue"],
    companies: ["Amazon", "Microsoft", "Facebook", "LinkedIn"],
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    videoUrl: "https://www.youtube.com/embed/6ZnyEApgFYg",
    visualizationType: "tree",
    description: "Given the `root` of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).",
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" },
      { input: "root = [1]", output: "[[1]]" }
    ],
    bruteForce: {
      intuition: "Compute height H, then for d = 1..H print all nodes at depth d.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(H)",
      explanation: "Scans upper tree levels repeatedly."
    },
    optimized: {
      intuition: "Use a FIFO Queue: snapshot `levelSize = queue.size()`, pop all nodes of that level, record values, and enqueue children.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(W) where W is maximum width of tree",
      explanation: "Each node enqueued and dequeued exactly once."
    },
    solutions: {
      cpp: `vector<vector<int>> levelOrder(TreeNode* root) {
    if (!root) return {};
    vector<vector<int>> res;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = q.size();
        vector<int> level;
        while (sz--) {
            TreeNode* curr = q.front(); q.pop();
            level.push_back(curr->val);
            if (curr->left) q.push(curr->left);
            if (curr->right) q.push(curr->right);
        }
        res.push_back(level);
    }
    return res;
}`,
      java: `public class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int sz = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < sz; i++) {
                TreeNode curr = q.poll();
                level.add(curr.val);
                if (curr.left != null) q.offer(curr.left);
                if (curr.right != null) q.offer(curr.right);
            }
            res.add(level);
        }
        return res;
    }
}`,
      python: `def levelOrder(root: Optional[TreeNode]) -> list[list[int]]:
    if not root: return []
    res, q = [], collections.deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            curr = q.popleft()
            level.append(curr.val)
            if curr.left: q.append(curr.left)
            if curr.right: q.append(curr.right)
        res.append(level)
    return res`,
      javascript: `function levelOrder(root) {
    if (!root) return [];
    const res = [], q = [root];
    while (q.length > 0) {
        const sz = q.length;
        const level = [];
        for (let i = 0; i < sz; i++) {
            const curr = q.shift();
            level.push(curr.val);
            if (curr.left) q.push(curr.left);
            if (curr.right) q.push(curr.right);
        }
        res.push(level);
    }
    return res;
}`
    },
    notes: "Freezing `levelSize = queue.size()` at the loop boundary guarantees distinct level grouping."
  },
  {
    id: "tree_3",
    section: "trees-bst",
    order: 3,
    title: "Find height/depth",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Tree Recursion", "Post-Order Calculation"],
    companies: ["Amazon", "Microsoft", "Apple", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    videoUrl: "https://www.youtube.com/embed/hTM3phJS6GE",
    visualizationType: "tree",
    description: "Given the `root` of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "3" },
      { input: "root = [1,null,2]", output: "2" }
    ],
    bruteForce: {
      intuition: "Traverse every root-to-leaf path and find max length.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Post-order bottom-up calculation is naturally optimal."
    },
    optimized: {
      intuition: "Bottom-up recursion: `maxDepth(node) = 1 + max(maxDepth(node.left), maxDepth(node.right))`. Base case: if null return 0.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H) Call Stack",
      explanation: "Visits every node exactly once."
    },
    solutions: {
      cpp: `int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}`,
      java: `public class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
      python: `def maxDepth(root: Optional[TreeNode]) -> int:
    if not root: return 0
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
      javascript: `function maxDepth(root) {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`
    },
    notes: "Height of leaf node is 1 (nodes) or 0 (edges). Confirm problem definition."
  },
  {
    id: "tree_4",
    section: "trees-bst",
    order: 4,
    title: "Count nodes and leaf nodes",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Tree Traversal", "Recursive Counting"],
    companies: ["TCS", "Infosys", "Wipro", "Amazon"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/count-leaves-in-binary-tree/1",
    videoUrl: "https://www.youtube.com/embed/u-yWemKGWO0",
    visualizationType: "tree",
    description: "Given a binary tree, count: (A) Total number of nodes, and (B) Total number of leaf nodes (nodes with no children).",
    examples: [
      { input: "root = [1, 2, 3, 4, 5]", output: "Total nodes: 5, Leaf nodes: 3 (nodes 3, 4, 5)" }
    ],
    bruteForce: {
      intuition: "Traverse tree with BFS/DFS incrementing counters.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Optimal linear counting."
    },
    optimized: {
      intuition: "Leaf node base case: `if (!node.left && !node.right) return 1`. For internal node: return `countLeaves(left) + countLeaves(right)`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Single recursive pass."
    },
    solutions: {
      cpp: `int countLeaves(TreeNode* root) {
    if (!root) return 0;
    if (!root->left && !root->right) return 1;
    return countLeaves(root->left) + countLeaves(root->right);
}`,
      java: `public class Solution {
    public int countLeaves(TreeNode root) {
        if (root == null) return 0;
        if (root.left == null && root.right == null) return 1;
        return countLeaves(root.left) + countLeaves(root.right);
    }
}`,
      python: `def countLeaves(root: Optional[TreeNode]) -> int:
    if not root: return 0
    if not root.left and not root.right: return 1
    return countLeaves(root.left) + countLeaves(root.right)`,
      javascript: `function countLeaves(root) {
    if (!root) return 0;
    if (!root.left && !root.right) return 1;
    return countLeaves(root.left) + countLeaves(root.right);
}`
    },
    notes: "Total nodes formula: `count(node) = 1 + count(left) + count(right)`."
  },
  {
    id: "tree_5",
    section: "trees-bst",
    order: 5,
    title: "Check if two trees are identical",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Tree Recursion", "Simultaneous Traversal"],
    companies: ["Amazon", "Microsoft", "Google", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/same-tree/",
    videoUrl: "https://www.youtube.com/embed/vRbbcKXCxOw",
    visualizationType: "tree",
    description: "Given the roots of two binary trees `p` and `q`, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.",
    examples: [
      { input: "p = [1,2,3], q = [1,2,3]", output: "true" },
      { input: "p = [1,2], q = [1,null,2]", output: "false" }
    ],
    bruteForce: {
      intuition: "Serialize both trees and compare string representations.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Creates unnecessary serialized strings."
    },
    optimized: {
      intuition: "Simultaneous DFS: If both null, return true. If one is null or values differ, return false. Return `isSameTree(p.left, q.left) && isSameTree(p.right, q.right)`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Short-circuits immediately on first mismatch."
    },
    solutions: {
      cpp: `bool isSameTree(TreeNode* p, TreeNode* q) {
    if (!p && !q) return true;
    if (!p || !q || p->val != q->val) return false;
    return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);
}`,
      java: `public class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;
        if (p == null || q == null || p.val != q.val) return false;
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
    }
}`,
      python: `def isSameTree(p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
    if not p and not q: return True
    if not p or not q or p.val != q.val: return False
    return isSameTree(p.left, q.left) and isSameTree(p.right, q.right)`,
      javascript: `function isSameTree(p, q) {
    if (!p && !q) return true;
    if (!p || !q || p.val !== q.val) return false;
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`
    },
    notes: "Both structure and values must match simultaneously."
  },
  {
    id: "tree_6",
    section: "trees-bst",
    order: 6,
    title: "Check whether a binary tree is balanced",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Tree Recursion", "Bottom-Up Height Checking"],
    companies: ["Amazon", "Bloomberg", "Facebook", "Microsoft"],
    leetcodeUrl: "https://leetcode.com/problems/balanced-binary-tree/",
    videoUrl: "https://www.youtube.com/embed/QfJsau0ItOY",
    visualizationType: "tree",
    description: "Given a binary tree, determine if it is height-balanced. A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.",
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "true" },
      { input: "root = [1,2,2,3,3,null,null,4,4]", output: "false" }
    ],
    bruteForce: {
      intuition: "For each node, compute height of left and right subtrees and check difference <= 1.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(H)",
      explanation: "Recalculates height at every node."
    },
    optimized: {
      intuition: "Bottom-up DFS: return -1 immediately if subtree is unbalanced. Otherwise return actual height: `1 + max(left, right)`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Single post-order pass."
    },
    solutions: {
      cpp: `int checkHeight(TreeNode* root) {
    if (!root) return 0;
    int lh = checkHeight(root->left);
    if (lh == -1) return -1;
    int rh = checkHeight(root->right);
    if (rh == -1) return -1;
    if (abs(lh - rh) > 1) return -1;
    return 1 + max(lh, rh);
}
bool isBalanced(TreeNode* root) {
    return checkHeight(root) != -1;
}`,
      java: `public class Solution {
    public boolean isBalanced(TreeNode root) {
        return checkHeight(root) != -1;
    }
    private int checkHeight(TreeNode root) {
        if (root == null) return 0;
        int lh = checkHeight(root.left);
        if (lh == -1) return -1;
        int rh = checkHeight(root.right);
        if (rh == -1) return -1;
        if (Math.abs(lh - rh) > 1) return -1;
        return 1 + Math.max(lh, rh);
    }
}`,
      python: `def isBalanced(root: Optional[TreeNode]) -> bool:
    def check(node):
        if not node: return 0
        l = check(node.left)
        if l == -1: return -1
        r = check(node.right)
        if r == -1: return -1
        if abs(l - r) > 1: return -1
        return 1 + max(l, r)
    return check(root) != -1`,
      javascript: `function isBalanced(root) {
    function check(node) {
        if (!node) return 0;
        const l = check(node.left);
        if (l === -1) return -1;
        const r = check(node.right);
        if (r === -1) return -1;
        if (Math.abs(l - r) > 1) return -1;
        return 1 + Math.max(l, r);
    }
    return check(root) !== -1;
}`
    },
    notes: "Returning -1 acts as an early exit sentinel signal, preventing unnecessary traversals."
  },
  {
    id: "tree_7",
    section: "trees-bst",
    order: 7,
    title: "Diameter of a binary tree",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Tree Recursion", "Post-Order Bottom-Up"],
    companies: ["Amazon", "Facebook", "Microsoft", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/diameter-of-binary-tree/",
    videoUrl: "https://www.youtube.com/embed/bkxqA8Rfo04",
    visualizationType: "tree",
    description: "Given the `root` of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root.",
    examples: [
      { input: "root = [1,2,3,4,5]", output: "3 (Path [4,2,1,3] or [5,2,1,3] - 3 edges)" },
      { input: "root = [1,2]", output: "1" }
    ],
    bruteForce: {
      intuition: "At each node, diameter = height(left) + height(right). Recurse for all nodes in O(N²).",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(H)",
      explanation: "Duplicate height calculations."
    },
    optimized: {
      intuition: "Compute diameter bottom-up during a single height calculation pass: update `maxDiameter = max(maxDiameter, leftH + rightH)`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Single post-order DFS."
    },
    solutions: {
      cpp: `int maxD = 0;
int height(TreeNode* root) {
    if (!root) return 0;
    int lh = height(root->left), rh = height(root->right);
    maxD = max(maxD, lh + rh);
    return 1 + max(lh, rh);
}
int diameterOfBinaryTree(TreeNode* root) {
    maxD = 0;
    height(root);
    return maxD;
}`,
      java: `public class Solution {
    private int maxDiameter = 0;
    public int diameterOfBinaryTree(TreeNode root) {
        maxDiameter = 0;
        height(root);
        return maxDiameter;
    }
    private int height(TreeNode root) {
        if (root == null) return 0;
        int lh = height(root.left);
        int rh = height(root.right);
        maxDiameter = Math.max(maxDiameter, lh + rh);
        return 1 + Math.max(lh, rh);
    }
}`,
      python: `def diameterOfBinaryTree(root: Optional[TreeNode]) -> int:
    max_d = 0
    def height(node):
        nonlocal max_d
        if not node: return 0
        l, r = height(node.left), height(node.right)
        max_d = max(max_d, l + r)
        return 1 + max(l, r)
    height(root)
    return max_d`,
      javascript: `function diameterOfBinaryTree(root) {
    let maxD = 0;
    function height(node) {
        if (!node) return 0;
        const l = height(node.left);
        const r = height(node.right);
        maxD = Math.max(maxD, l + r);
        return 1 + Math.max(l, r);
    }
    height(root);
    return maxD;
}`
    },
    notes: "Diameter is measured in edges (length = number of nodes - 1)."
  },
  {
    id: "tree_8",
    section: "trees-bst",
    order: 8,
    title: "Maximum path sum",
    difficulty: "Hard",
    priority: "★★★ Must Do",
    patterns: ["Tree DP", "Post-Order", "Clamping Negative Gains"],
    companies: ["Amazon", "Facebook", "Microsoft", "Google", "ByteDance"],
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    videoUrl: "https://www.youtube.com/embed/Hr5cWUld4vU",
    visualizationType: "tree",
    description: "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge connecting them. A node can only appear in the sequence at most once. Return the maximum path sum of any non-empty path.",
    examples: [
      { input: "root = [1,2,3]", output: "6 (Path 2 -> 1 -> 3)" },
      { input: "root = [-10,9,20,null,null,15,7]", output: "42 (Path 15 -> 20 -> 7)" }
    ],
    bruteForce: {
      intuition: "Evaluate all paths between all pairs of nodes.",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(H)",
      explanation: "Exponentially many paths without DP."
    },
    optimized: {
      intuition: "Post-order DFS: for each node, compute `maxGain(left)` and `maxGain(right)`, clamping negative returns to 0 (`max(0, gain)`). Update `maxSum = max(maxSum, node.val + leftGain + rightGain)`. Return `node.val + max(leftGain, rightGain)` to parent.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Every node evaluated in O(1) time."
    },
    solutions: {
      cpp: `int maxSum = INT_MIN;
int maxGain(TreeNode* root) {
    if (!root) return 0;
    int l = max(0, maxGain(root->left));
    int r = max(0, maxGain(root->right));
    maxSum = max(maxSum, root->val + l + r);
    return root->val + max(l, r);
}
int maxPathSum(TreeNode* root) {
    maxSum = INT_MIN;
    maxGain(root);
    return maxSum;
}`,
      java: `public class Solution {
    private int maxSum = Integer.MIN_VALUE;
    public int maxPathSum(TreeNode root) {
        maxSum = Integer.MIN_VALUE;
        maxGain(root);
        return maxSum;
    }
    private int maxGain(TreeNode root) {
        if (root == null) return 0;
        int l = Math.max(0, maxGain(root.left));
        int r = Math.max(0, maxGain(root.right));
        maxSum = Math.max(maxSum, root.val + l + r);
        return root.val + Math.max(l, r);
    }
}`,
      python: `def maxPathSum(root: Optional[TreeNode]) -> int:
    max_sum = -float('inf')
    def max_gain(node):
        nonlocal max_sum
        if not node: return 0
        l = max(0, max_gain(node.left))
        r = max(0, max_gain(node.right))
        max_sum = max(max_sum, node.val + l + r)
        return node.val + max(l, r)
    max_gain(root)
    return max_sum`,
      javascript: `function maxPathSum(root) {
    let maxSum = -Infinity;
    function maxGain(node) {
        if (!node) return 0;
        const l = Math.max(0, maxGain(node.left));
        const r = Math.max(0, maxGain(node.right));
        maxSum = Math.max(maxSum, node.val + l + r);
        return node.val + Math.max(l, r);
    }
    maxGain(root);
    return maxSum;
}`
    },
    notes: "Clamping `Math.max(0, gain)` ensures we don't include branches that decrease total sum."
  },
  {
    id: "tree_9",
    section: "trees-bst",
    order: 9,
    title: "Lowest Common Ancestor in a binary tree",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["Tree Recursion", "Lowest Common Ancestor"],
    companies: ["Amazon", "Facebook", "Microsoft", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    videoUrl: "https://www.youtube.com/embed/WO1t1-pL4_4",
    visualizationType: "tree",
    description: "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes `p` and `q`. The LCA is defined as the lowest node in T that has both p and q as descendants.",
    examples: [
      { input: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1", output: "3" },
      { input: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4", output: "5" }
    ],
    bruteForce: {
      intuition: "Find paths from root to p and root to q, then compare paths.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Stores paths in separate lists."
    },
    optimized: {
      intuition: "Bottom-up recursion: if node == p or node == q, return node. Recurse left and right: if both return non-null, current node is the LCA!",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "If only one side returns non-null, bubble that node up."
    },
    solutions: {
      cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* l = lowestCommonAncestor(root->left, p, q);
    TreeNode* r = lowestCommonAncestor(root->right, p, q);
    if (l && r) return root;
    return l ? l : r;
}`,
      java: `public class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode l = lowestCommonAncestor(root.left, p, q);
        TreeNode r = lowestCommonAncestor(root.right, p, q);
        if (l != null && r != null) return root;
        return (l != null) ? l : r;
    }
}`,
      python: `def lowestCommonAncestor(root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
    if not root or root == p or root == q: return root
    l = lowestCommonAncestor(root.left, p, q)
    r = lowestCommonAncestor(root.right, p, q)
    if l and r: return root
    return l or r`,
      javascript: `function lowestCommonAncestor(root, p, q) {
    if (!root || root === p || root === q) return root;
    const l = lowestCommonAncestor(root.left, p, q);
    const r = lowestCommonAncestor(root.right, p, q);
    if (l && r) return root;
    return l || r;
}`
    },
    notes: "Elegant 4-line recursive post-order LCA solution."
  },
  {
    id: "tree_10",
    section: "trees-bst",
    order: 10,
    title: "Zigzag level-order traversal",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["BFS", "Alternating Direction Deque"],
    companies: ["Amazon", "Microsoft", "Bloomberg", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    videoUrl: "https://www.youtube.com/embed/eDdPZ42ucFM",
    visualizationType: "tree",
    description: "Given the `root` of a binary tree, return the zigzag level order traversal of its nodes' values (i.e., from left to right, then right to left for the next level and alternate between).",
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "[[3],[20,9],[15,7]]" }
    ],
    bruteForce: {
      intuition: "Perform standard level-order BFS, then reverse alternate level lists.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Requires reversing arrays on alternate levels."
    },
    optimized: {
      intuition: "Standard BFS queue with a boolean flag `leftToRight`. Insert at front or back of current level list directly.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(W)",
      explanation: "Direct index insertion avoids separate array reversal."
    },
    solutions: {
      cpp: `vector<vector<int>> zigzagLevelOrder(TreeNode* root) {
    if (!root) return {};
    vector<vector<int>> res;
    queue<TreeNode*> q;
    q.push(root);
    bool l2r = true;
    while (!q.empty()) {
        int sz = q.size();
        vector<int> level(sz);
        for (int i = 0; i < sz; i++) {
            TreeNode* curr = q.front(); q.pop();
            int idx = l2r ? i : sz - 1 - i;
            level[idx] = curr->val;
            if (curr->left) q.push(curr->left);
            if (curr->right) q.push(curr->right);
        }
        res.push_back(level);
        l2r = !l2r;
    }
    return res;
}`,
      java: `public class Solution {
    public List<List<Integer>> zigzagLevelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        boolean l2r = true;
        while (!q.isEmpty()) {
            int sz = q.size();
            List<Integer> level = new ArrayList<>(Collections.nCopies(sz, 0));
            for (int i = 0; i < sz; i++) {
                TreeNode curr = q.poll();
                int idx = l2r ? i : sz - 1 - i;
                level.set(idx, curr.val);
                if (curr.left != null) q.offer(curr.left);
                if (curr.right != null) q.offer(curr.right);
            }
            res.add(level);
            l2r = !l2r;
        }
        return res;
    }
}`,
      python: `def zigzagLevelOrder(root: Optional[TreeNode]) -> list[list[int]]:
    if not root: return []
    res, q, l2r = [], collections.deque([root]), True
    while q:
        level = collections.deque()
        for _ in range(len(q)):
            curr = q.popleft()
            if l2r: level.append(curr.val)
            else: level.appendleft(curr.val)
            if curr.left: q.append(curr.left)
            if curr.right: q.append(curr.right)
        res.append(list(level))
        l2r = not l2r
    return res`,
      javascript: `function zigzagLevelOrder(root) {
    if (!root) return [];
    const res = [], q = [root];
    let l2r = true;
    while (q.length > 0) {
        const sz = q.length;
        const level = new Array(sz);
        for (let i = 0; i < sz; i++) {
            const curr = q.shift();
            const idx = l2r ? i : sz - 1 - i;
            level[idx] = curr.val;
            if (curr.left) q.push(curr.left);
            if (curr.right) q.push(curr.right);
        }
        res.push(level);
        l2r = !l2r;
    }
    return res;
}`
    },
    notes: "Toggle boolean flag `l2r = !l2r` at the conclusion of each level."
  },
  {
    id: "tree_11",
    section: "trees-bst",
    order: 11,
    title: "Right/left view",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["BFS Level Order", "Rightmost Node Selection"],
    companies: ["Amazon", "Facebook", "Microsoft", "Qualcomm"],
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-right-side-view/",
    videoUrl: "https://www.youtube.com/embed/KV4mRzTjlAk",
    visualizationType: "tree",
    description: "Given the `root` of a binary tree, imagine yourself standing on the right (or left) side of it, return the values of the nodes you can see ordered from top to bottom.",
    examples: [
      { input: "root = [1,2,3,null,5,null,4]", output: "Right View: [1, 3, 4]" },
      { input: "root = [1,null,3]", output: "[1, 3]" }
    ],
    bruteForce: {
      intuition: "Standard level order traversal collecting last element of every level.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(W)",
      explanation: "BFS traversal."
    },
    optimized: {
      intuition: "Reverse preorder DFS (Root -> Right -> Left). When `level == result.size()`, add `node.val`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Visits the rightmost node at each depth first."
    },
    solutions: {
      cpp: `void dfs(TreeNode* root, int level, vector<int>& res) {
    if (!root) return;
    if (level == res.size()) res.push_back(root->val);
    dfs(root->right, level + 1, res);
    dfs(root->left, level + 1, res);
}
vector<int> rightSideView(TreeNode* root) {
    vector<int> res;
    dfs(root, 0, res);
    return res;
}`,
      java: `public class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        dfs(root, 0, res);
        return res;
    }
    private void dfs(TreeNode root, int level, List<Integer> res) {
        if (root == null) return;
        if (level == res.size()) res.add(root.val);
        dfs(root.right, level + 1, res);
        dfs(root.left, level + 1, res);
    }
}`,
      python: `def rightSideView(root: Optional[TreeNode]) -> list[int]:
    res = []
    def dfs(node, level):
        if not node: return
        if level == len(res): res.append(node.val)
        dfs(node.right, level + 1)
        dfs(node.left, level + 1)
    dfs(root, 0)
    return res`,
      javascript: `function rightSideView(root) {
    const res = [];
    function dfs(node, level) {
        if (!node) return;
        if (level === res.length) res.push(node.val);
        dfs(node.right, level + 1);
        dfs(node.left, level + 1);
    }
    dfs(root, 0);
    return res;
}`
    },
    notes: "For Left Side View, simply swap order to `dfs(root.left)` before `dfs(root.right)`."
  },
  {
    id: "tree_12",
    section: "trees-bst",
    order: 12,
    title: "Serialize and deserialize a binary tree",
    difficulty: "Hard",
    priority: "★★★ Must Do",
    patterns: ["Tree Serialization", "Preorder / BFS Queue"],
    companies: ["Amazon", "Google", "Facebook", "Microsoft", "Uber"],
    leetcodeUrl: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    videoUrl: "https://www.youtube.com/embed/-YbXySKJsX8",
    visualizationType: "tree",
    description: "Design an algorithm to serialize and deserialize a binary tree. Serialization is the process of converting a tree to a string, and deserialization is converting that string back to the original tree structure.",
    examples: [
      { input: "root = [1,2,3,null,null,4,5]", output: "Serialized string: '1,2,null,null,3,4,null,null,5,null,null'" }
    ],
    bruteForce: {
      intuition: "Store Inorder and Preorder traversals (requires unique values and extra storage).",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      explanation: "Suboptimal reconstruction."
    },
    optimized: {
      intuition: "Preorder traversal with delimiters and `#` or `null` for empty nodes. Deserialize using a Queue of tokens.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Single pass string build and rebuild."
    },
    solutions: {
      cpp: `string serialize(TreeNode* root) {
    if (!root) return "#,";
    return to_string(root->val) + "," + serialize(root->left) + serialize(root->right);
}
TreeNode* build(stringstream& ss) {
    string val;
    getline(ss, val, ',');
    if (val == "#") return nullptr;
    TreeNode* root = new TreeNode(stoi(val));
    root->left = build(ss);
    root->right = build(ss);
    return root;
}
TreeNode* deserialize(string data) {
    stringstream ss(data);
    return build(ss);
}`,
      java: `public class Codec {
    public String serialize(TreeNode root) {
        StringBuilder sb = new StringBuilder();
        buildString(root, sb);
        return sb.toString();
    }
    private void buildString(TreeNode root, StringBuilder sb) {
        if (root == null) { sb.append("#,"); return; }
        sb.append(root.val).append(",");
        buildString(root.left, sb);
        buildString(root.right, sb);
    }
    public TreeNode deserialize(String data) {
        Queue<String> q = new LinkedList<>(Arrays.asList(data.split(",")));
        return buildTree(q);
    }
    private TreeNode buildTree(Queue<String> q) {
        String val = q.poll();
        if (val.equals("#")) return null;
        TreeNode node = new TreeNode(Integer.parseInt(val));
        node.left = buildTree(q);
        node.right = buildTree(q);
        return node;
    }
}`,
      python: `class Codec:
    def serialize(self, root):
        def rserialize(root, string):
            if root is None: string += 'None,'
            else:
                string += str(root.val) + ','
                string = rserialize(root.left, string)
                string = rserialize(root.right, string)
            return string
        return rserialize(root, '')
    def deserialize(self, data):
        def rdeserialize(l):
            if l[0] == 'None':
                l.pop(0); return None
            root = TreeNode(l[0])
            l.pop(0)
            root.left = rdeserialize(l)
            root.right = rdeserialize(l)
            return root
        data_list = data.split(',')
        return rdeserialize(data_list)`,
      javascript: `function serialize(root) {
    if (!root) return '#';
    return root.val + ',' + serialize(root.left) + ',' + serialize(root.right);
}
function deserialize(data) {
    const q = data.split(',');
    function build() {
        const val = q.shift();
        if (val === '#') return null;
        const node = new TreeNode(Number(val));
        node.left = build();
        node.right = build();
        return node;
    }
    return build();
}`
    },
    notes: "Frequently asked system-design related algorithm question."
  },
  {
    id: "tree_13",
    section: "trees-bst",
    order: 13,
    title: "Validate a Binary Search Tree",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["BST Invariant", "Min/Max Boundary Passing"],
    companies: ["Amazon", "Microsoft", "Bloomberg", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/validate-binary-search-tree/",
    videoUrl: "https://www.youtube.com/embed/s6ATEkipzow",
    visualizationType: "tree",
    description: "Given the `root` of a binary tree, determine if it is a valid binary search tree (BST). Every node in the left subtree must be strictly less than node.val, and every node in the right subtree strictly greater.",
    examples: [
      { input: "root = [2,1,3]", output: "true" },
      { input: "root = [5,1,4,null,null,3,6]", output: "false (Node 4 in right subtree has child 3 < 5)" }
    ],
    bruteForce: {
      intuition: "Only compare node with immediate children (node.left.val < node.val < node.right.val).",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "INCORRECT! Fails when a descendant violates grandparent boundaries."
    },
    optimized: {
      intuition: "Pass valid boundaries down recursion: `validate(node, min, max)`. If `min != null && node.val <= min` or `max != null && node.val >= max`, return false.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Enforces global BST invariant for every node."
    },
    solutions: {
      cpp: `bool validate(TreeNode* root, long long minV, long long maxV) {
    if (!root) return true;
    if (root->val <= minV || root->val >= maxV) return false;
    return validate(root->left, minV, root->val) && validate(root->right, root->val, maxV);
}
bool isValidBST(TreeNode* root) {
    return validate(root, LLONG_MIN, LLONG_MAX);
}`,
      java: `public class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, null, null);
    }
    private boolean validate(TreeNode node, Integer min, Integer max) {
        if (node == null) return true;
        if ((min != null && node.val <= min) || (max != null && node.val >= max)) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
}`,
      python: `def isValidBST(root: Optional[TreeNode]) -> bool:
    def validate(node, low=-float('inf'), high=float('inf')):
        if not node: return True
        if node.val <= low or node.val >= high: return False
        return validate(node.left, low, node.val) and validate(node.right, node.val, high)
    return validate(root)`,
      javascript: `function isValidBST(root) {
    function validate(node, min, max) {
        if (!node) return true;
        if ((min !== null && node.val <= min) || (max !== null && node.val >= max)) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
    return validate(root, null, null);
}`
    },
    notes: "Use Long or null boundaries to prevent edge-case false failures on Integer.MIN_VALUE."
  },
  {
    id: "tree_14",
    section: "trees-bst",
    order: 14,
    title: "Search/insert/delete in BST",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["BST CRUD", "Inorder Successor Deletion"],
    companies: ["Amazon", "Microsoft", "Uber", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/delete-node-in-a-bst/",
    videoUrl: "https://www.youtube.com/embed/gcULXE7ViZw",
    visualizationType: "tree",
    description: "Given a root node reference of a BST and a key, search, insert, and delete the node with the given key in the BST. Return the root node reference of the BST.",
    examples: [
      { input: "root = [5,3,6,2,4,null,7], key = 3", output: "[5,4,6,2,null,null,7]" }
    ],
    bruteForce: {
      intuition: "Rebuild the entire tree from scratch.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Unnecessary recreation."
    },
    optimized: {
      intuition: "Deletion 3 cases: 1) Leaf: return null. 2) Single child: return child. 3) Two children: find Inorder Successor (min in right subtree), copy value, and delete successor recursively.",
      timeComplexity: "O(H) where H is tree height",
      spaceComplexity: "O(H)",
      explanation: "Standard logarithmic BST operation."
    },
    solutions: {
      cpp: `TreeNode* deleteNode(TreeNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->val) root->left = deleteNode(root->left, key);
    else if (key > root->val) root->right = deleteNode(root->right, key);
    else {
        if (!root->left) return root->right;
        if (!root->right) return root->left;
        TreeNode* succ = root->right;
        while (succ->left) succ = succ->left;
        root->val = succ->val;
        root->right = deleteNode(root->right, succ->val);
    }
    return root;
}`,
      java: `public class Solution {
    public TreeNode deleteNode(TreeNode root, int key) {
        if (root == null) return null;
        if (key < root.val) root.left = deleteNode(root.left, key);
        else if (key > root.val) root.right = deleteNode(root.right, key);
        else {
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;
            TreeNode succ = root.right;
            while (succ.left != null) succ = succ.left;
            root.val = succ.val;
            root.right = deleteNode(root.right, succ.val);
        }
        return root;
    }
}`,
      python: `def deleteNode(root: Optional[TreeNode], key: int) -> Optional[TreeNode]:
    if not root: return None
    if key < root.val: root.left = deleteNode(root.left, key)
    elif key > root.val: root.right = deleteNode(root.right, key)
    else:
        if not root.left: return root.right
        if not root.right: return root.left
        succ = root.right
        while succ.left: succ = succ.left
        root.val = succ.val
        root.right = deleteNode(root.right, succ.val)
    return root`,
      javascript: `function deleteNode(root, key) {
    if (!root) return null;
    if (key < root.val) root.left = deleteNode(root.left, key);
    else if (key > root.val) root.right = deleteNode(root.right, key);
    else {
        if (!root.left) return root.right;
        if (!root.right) return root.left;
        let succ = root.right;
        while (succ.left) succ = succ.left;
        root.val = succ.val;
        root.right = deleteNode(root.right, succ.val);
    }
    return root;
}`
    },
    notes: "Inorder successor is the leftmost node in the right subtree."
  },
  {
    id: "tree_15",
    section: "trees-bst",
    order: 15,
    title: "Kth smallest element in BST",
    difficulty: "Medium",
    priority: "★★★ Must Do",
    patterns: ["BST Inorder Traversal", "Iterative Stack"],
    companies: ["Amazon", "Facebook", "Microsoft", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    videoUrl: "https://www.youtube.com/embed/5LUXSvlkUrw",
    visualizationType: "tree",
    description: "Given the `root` of a binary search tree, and an integer `k`, return the `k`-th smallest value (1-indexed) of all the values of the nodes in the tree.",
    examples: [
      { input: "root = [3,1,4,null,2], k = 1", output: "1" },
      { input: "root = [5,3,6,2,4,null,null,1], k = 3", output: "3" }
    ],
    bruteForce: {
      intuition: "Inorder traversal into a list and return list[k - 1].",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      explanation: "Stores all nodes."
    },
    optimized: {
      intuition: "Iterative Inorder traversal using a Stack. Decrement k on every pop; return node value when k == 0.",
      timeComplexity: "O(H + K)",
      spaceComplexity: "O(H)",
      explanation: "Terminates early as soon as the K-th smallest element is reached."
    },
    solutions: {
      cpp: `int kthSmallest(TreeNode* root, int k) {
    stack<TreeNode*> st;
    while (root || !st.empty()) {
        while (root) { st.push(root); root = root->left; }
        root = st.top(); st.pop();
        if (--k == 0) return root->val;
        root = root->right;
    }
    return -1;
}`,
      java: `public class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> st = new ArrayDeque<>();
        while (root != null || !st.isEmpty()) {
            while (root != null) { st.push(root); root = root.left; }
            root = st.pop();
            if (--k == 0) return root.val;
            root = root.right;
        }
        return -1;
    }
}`,
      python: `def kthSmallest(root: Optional[TreeNode], k: int) -> int:
    st = []
    while root or st:
        while root:
            st.append(root); root = root.left
        root = st.pop()
        k -= 1
        if k == 0: return root.val
        root = root.right
    return -1`,
      javascript: `function kthSmallest(root, k) {
    const st = [];
    while (root || st.length > 0) {
        while (root) { st.push(root); root = root.left; }
        root = st.pop();
        if (--k === 0) return root.val;
        root = root.right;
    }
    return -1;
}`
    },
    notes: "Inorder traversal of BST visits keys in strictly increasing order."
  },
  {
    id: "tree_16",
    section: "trees-bst",
    order: 16,
    title: "LCA in BST",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["BST Directional Search", "Divide & Conquer"],
    companies: ["Amazon", "Microsoft", "Facebook", "Twitter"],
    leetcodeUrl: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    videoUrl: "https://www.youtube.com/embed/gs2LMfuOR9k",
    visualizationType: "tree",
    description: "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes `p` and `q` in the BST in O(H) time.",
    examples: [
      { input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8", output: "6" },
      { input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4", output: "2" }
    ],
    bruteForce: {
      intuition: "Use standard binary tree LCA recursion.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(H)",
      explanation: "Does not take advantage of BST key ordering."
    },
    optimized: {
      intuition: "BST Property: If both p and q are smaller than root, LCA is in left subtree. If both are larger, LCA is in right subtree. Otherwise, root is the split point (LCA)!",
      timeComplexity: "O(H)",
      spaceComplexity: "O(1) Iterative",
      explanation: "Follows a single directional path from root to LCA in O(1) space."
    },
    solutions: {
      cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    while (root) {
        if (p->val < root->val && q->val < root->val) root = root->left;
        else if (p->val > root->val && q->val > root->val) root = root->right;
        else return root;
    }
    return nullptr;
}`,
      java: `public class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        while (root != null) {
            if (p.val < root.val && q.val < root.val) root = root.left;
            else if (p.val > root.val && q.val > root.val) root = root.right;
            else return root;
        }
        return null;
    }
}`,
      python: `def lowestCommonAncestor(root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
    while root:
        if p.val < root.val and q.val < root.val: root = root.left
        elif p.val > root.val and q.val > root.val: root = root.right
        else: return root
    return None`,
      javascript: `function lowestCommonAncestor(root, p, q) {
    while (root) {
        if (p.val < root.val && q.val < root.val) root = root.left;
        else if (p.val > root.val && q.val > root.val) root = root.right;
        else return root;
    }
    return null;
}`
    },
    notes: "Requires zero recursion stack space; runs in strict O(1) memory."
  },
  {
    id: "tree_17",
    section: "trees-bst",
    order: 17,
    title: "Convert sorted array to balanced BST",
    difficulty: "Easy",
    priority: "★★★ Must Do",
    patterns: ["Divide & Conquer", "Binary Search Tree Construction"],
    companies: ["Amazon", "Microsoft", "Apple", "Google"],
    leetcodeUrl: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
    videoUrl: "https://www.youtube.com/embed/0K0uCMYq5ng",
    visualizationType: "tree",
    description: "Given an integer array `nums` where the elements are sorted in ascending order, convert it to a height-balanced binary search tree.",
    examples: [
      { input: "nums = [-10,-3,0,5,9]", output: "[0,-3,9,-10,null,5]" },
      { input: "nums = [1,3]", output: "[3,1]" }
    ],
    bruteForce: {
      intuition: "Insert elements one by one into an AVL tree with rebalancing.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(log N)",
      explanation: "Unnecessary rotation overhead."
    },
    optimized: {
      intuition: "Pick `mid = (left + right) / 2` as root. Recursively construct left subtree from `nums[left..mid-1]` and right subtree from `nums[mid+1..right]`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(log N) Call Stack",
      explanation: "Evenly splits elements, guaranteeing height-balanced tree with depth log2(N)."
    },
    solutions: {
      cpp: `TreeNode* build(vector<int>& nums, int l, int r) {
    if (l > r) return nullptr;
    int mid = l + (r - l) / 2;
    TreeNode* root = new TreeNode(nums[mid]);
    root->left = build(nums, l, mid - 1);
    root->right = build(nums, mid + 1, r);
    return root;
}
TreeNode* sortedArrayToBST(vector<int>& nums) {
    return build(nums, 0, nums.size() - 1);
}`,
      java: `public class Solution {
    public TreeNode sortedArrayToBST(int[] nums) {
        return build(nums, 0, nums.length - 1);
    }
    private TreeNode build(int[] nums, int l, int r) {
        if (l > r) return null;
        int mid = l + (r - l) / 2;
        TreeNode root = new TreeNode(nums[mid]);
        root.left = build(nums, l, mid - 1);
        root.right = build(nums, mid + 1, r);
        return root;
    }
}`,
      python: `def sortedArrayToBST(nums: list[int]) -> Optional[TreeNode]:
    def build(l, r):
        if l > r: return None
        mid = (l + r) // 2
        root = TreeNode(nums[mid])
        root.left = build(l, mid - 1)
        root.right = build(mid + 1, r)
        return root
    return build(0, len(nums) - 1)`,
      javascript: `function sortedArrayToBST(nums) {
    function build(l, r) {
        if (l > r) return null;
        const mid = Math.floor(l + (r - l) / 2);
        const root = new TreeNode(nums[mid]);
        root.left = build(l, mid - 1);
        root.right = build(mid + 1, r);
        return root;
    }
    return build(0, nums.length - 1);
}`
    },
    notes: "Master Theorem recurrence T(N) = 2T(N/2) + O(1) yields O(N) time."
  }
];

const targetPath = path.join(__dirname, '..', 'js', 'data-trees.js');
const fileContent = `// Section 6: Trees & BST (17 Questions - From Placement Preparation PDF)\nconst TREE_PROBLEMS = ${JSON.stringify(TREE_PROBLEMS, null, 2)};\n\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = { TREE_PROBLEMS };\n}\n`;

fs.writeFileSync(targetPath, fileContent, 'utf8');
console.log('Successfully wrote js/data-trees.js with 17 questions!');
