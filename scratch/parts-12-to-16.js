// ==========================================================================
// DSA Study Guide - Parts 12 to 16
// ==========================================================================

const parts12to16 = [
  {
    partNumber: '12',
    id: 'part-12',
    title: 'Trees, Binary Trees, Traversals & Diameter',
    badgeClass: 'badge-purple',
    badgeText: 'Hierarchical Structure',
    definition: 'A Tree is a non-linear hierarchical data structure consisting of nodes connected by directed edges, with a unique root and no cycles. A Binary Tree restricts every node to at most two children (left and right).',
    whyNeeded: 'Models hierarchical real-world data (file systems, DOM trees, organizational charts), and provides sub-linear search/insertion capabilities in hierarchical databases and expression trees.',
    terminology: 'Root (topmost node), Leaf (node with 0 children), Height (longest path from node to a leaf), Depth (path length from root to node), Traversals (Inorder: L-Root-R, Preorder: Root-L-R, Postorder: L-R-Root, Level-order: BFS queue), LCA (Lowest Common Ancestor).',
    asciiTitle: 'BINARY TREE ARCHITECTURE & DFS/BFS TRAVERSAL MODES',
    asciiArt: `
                [ 1 ] <── Root (Level 0, Depth 0)
               /     \\
            [ 2 ]   [ 3 ] <── Internal Nodes (Level 1)
           /    \\       \\
        [ 4 ]  [ 5 ]   [ 6 ] <── Leaves (Level 2, Height 0)

  Traversals on above tree:
    • Inorder   (L, Root, R): 4 -> 2 -> 5 -> 1 -> 3 -> 6
    • Preorder  (Root, L, R): 1 -> 2 -> 4 -> 5 -> 3 -> 6
    • Postorder (L, R, Root): 4 -> 5 -> 2 -> 6 -> 3 -> 1
    • Level-order (BFS Queue): 1 | 2, 3 | 4, 5, 6

  Tree Diameter:
    Longest path between ANY two nodes: Path 4 -> 2 -> 1 -> 3 -> 6 (Length = 4 edges / 5 nodes)`,
    operations: {
      before: `
Level-Order Traversal (BFS via Queue):
  Queue: [ Node 1 ]
  Current Level: []`,
      beforeDesc: 'Before step: Queue initialized with root node.',
      after: `
After Popping Node 1 & Enqueueing Children:
  Popped Node 1 -> Result adds [ 1 ]
  Enqueue left child (2) and right child (3)
  Queue: [ Node 2, Node 3 ]
  Loop repeats per level -> O(N) Time and O(W) Space (W = Max Tree Width)`,
      afterDesc: 'After step: Node processed and its immediate children queued for subsequent level.'
    },
    pseudocode: `// Tree Diameter in O(N) Bottom-Up
function diameterOfBinaryTree(root):
    maxDiameter = 0
    function height(node):
        if node == null: return 0
        leftHeight = height(node.left)
        rightHeight = height(node.right)
        maxDiameter = max(maxDiameter, leftHeight + rightHeight)
        return 1 + max(leftHeight, rightHeight)
    height(root)
    return maxDiameter`,
    javaCode: `import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;

public class TreeMastery {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
    }

    // 1. Level-Order Traversal (LeetCode 102) - BFS
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        if (root == null) return result;
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            List<Integer> currentLevel = new ArrayList<>();
            for (int i = 0; i < levelSize; i++) {
                TreeNode curr = queue.poll();
                currentLevel.add(curr.val);
                if (curr.left != null) queue.offer(curr.left);
                if (curr.right != null) queue.offer(curr.right);
            }
            result.add(currentLevel);
        }
        return result;
    }

    // 2. Lowest Common Ancestor in Binary Tree (LeetCode 236)
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);

        if (left != null && right != null) return root; // Found on opposite branches
        return left != null ? left : right;
    }
}`,
    dryRun: {
      headers: ['Node Visited', 'Left Call Result', 'Right Call Result', 'Node Decision', 'Returned Value'],
      rows: [
        ['Node 4', 'null', 'null', 'Leaf', 'null'],
        ['Node 5 (Target p)', 'p returned directly', 'null', 'Match p', 'Node 5'],
        ['Node 2', 'null', 'Node 5', 'Right non-null', 'Node 5'],
        ['Node 3 (Target q)', 'Match q', 'null', 'Match q', 'Node 3'],
        ['Node 1 (Root)', 'Node 5 (Left)', 'Node 3 (Right)', 'Both non-null! LCA found!', 'Node 1 (LCA)']
      ]
    },
    complexities: {
      best: 'O(N) All nodes visited once',
      avg: 'O(N) DFS / BFS traversal',
      worst: 'O(N) Skewed tree traversal',
      space: 'O(H) Recursion Stack / O(W) BFS Queue'
    },
    pitfalls: [
      'Confusing tree height with node count: Height of single node tree is 0 (edges) or 1 (nodes depending on convention). Always confirm edge vs node height definition.',
      'Recomputing height at every node in Diameter: Calling height(curr.left) inside diameter(curr) causes O(N^2) time. Always calculate diameter bottom-up in a single O(N) post-order pass.',
      'Null pointer on root: Always check if (root == null) as the first base case line in all tree recursions.'
    ],
    exam: {
      twoMark: {
        q: 'What is the maximum number of nodes in a binary tree of height H (where root is at height 0)?',
        a: 'Maximum nodes = 2^(H + 1) - 1. For example, height 2 has at most 2^3 - 1 = 7 nodes.'
      },
      fiveMark: {
        q: 'Construct a unique binary tree from Inorder: [4, 2, 5, 1, 6, 3] and Preorder: [1, 2, 4, 5, 3, 6].',
        a: 'Preorder first element is root (1). Locate 1 in Inorder: Left subtree inorder is [4, 2, 5] (size 3); Right subtree inorder is [6, 3] (size 2). Preorder left subtree is [2, 4, 5] with root 2; its inorder [4, 2, 5] gives left child 4 and right child 5. Preorder right subtree is [3, 6] with root 3; its inorder [6, 3] gives left child 6. Result: Root 1; Left 2 (children 4, 5); Right 3 (left child 6).'
      },
      tenMark: {
        q: 'Write recursive and iterative algorithms for Inorder Traversal of a Binary Tree. Explain Morris Traversal for O(1) auxiliary space.',
        a: 'Recursive: traverse(node.left), visit(node), traverse(node.right) - O(N) Time, O(H) Stack Space. Iterative: Use explicit Stack; push node and move curr = curr.left until null; pop from stack, visit, and set curr = curr.right. Morris Traversal: Leverages threaded binary trees. For curr node: if curr.left is null, print curr and curr = curr.right. Else, find inorder predecessor (rightmost node in left subtree). If predecessor.right is null, set predecessor.right = curr (create temporary thread) and curr = curr.left. If predecessor.right == curr, revert thread (predecessor.right = null), print curr, and curr = curr.right. Achieves O(N) Time and O(1) Auxiliary Space without modifying the tree structure permanently.'
      }
    },
    interview: {
      q1: 'How do you serialize and deserialize a binary tree into a string and back?',
      a1: 'Use preorder traversal with delimiter (e.g. comma). Append "#" or "null" for null pointers: "1,2,null,null,3,4,null,null,5,null,null". Deserialization splits by comma into a Queue and recursively builds: TreeNode node = new TreeNode(val); node.left = deserialize(q); node.right = deserialize(q);'
    ,
      q2: 'How do you find the maximum path sum in a binary tree where path can start and end at any node?',
      a2: 'Post-order recursion: For each node, compute maxGain(left) and maxGain(right), clamping negative gains to 0. Update global maxPath = Math.max(maxPath, node.val + leftGain + rightGain). Return node.val + Math.max(leftGain, rightGain) to the parent. Runs in O(N) time and O(H) space.'
    },
    revision: [
      'Inorder of Binary Tree is Left-Root-Right; BFS requires a Queue.',
      'Compute diameter bottom-up in O(N) time to avoid O(N^2) duplicate height calls.',
      'LCA in Binary Tree: if left != null && right != null, root is LCA.',
      'Morris traversal achieves Inorder in O(N) time and O(1) auxiliary space.'
    ]
  },
  {
    partNumber: '13',
    id: 'part-13',
    title: 'Binary Search Trees (BST): Properties, Deletion & Validation',
    badgeClass: 'badge-info',
    badgeText: 'Ordered Tree Structure',
    definition: 'A Binary Search Tree (BST) is a binary tree where every node satisfies the BST Invariant: all keys in the left subtree are strictly less than the node\'s key, and all keys in the right subtree are strictly greater than the node\'s key (with no duplicate keys).',
    whyNeeded: 'Combines the fast random-access searching capability of a sorted array (O(log N)) with the flexible dynamic insertion and deletion of a linked list (no array shifting).',
    terminology: 'BST Property (Left < Root < Right), Inorder Traversal of BST (strictly monotonically sorted sequence), Inorder Predecessor (maximum node in left subtree), Inorder Successor (minimum node in right subtree).',
    asciiTitle: 'BST ORDER PROPERTY & 3-CASE NODE DELETION',
    asciiArt: `
                 [ 50 ]
                /      \\
            [ 30 ]    [ 70 ]
           /    \\     /    \\
        [ 20 ] [ 40 ][ 60 ] [ 80 ]
  Inorder Traversal: 20 -> 30 -> 40 -> 50 -> 60 -> 70 -> 80 (Sorted!)

  BST Node Deletion (3 Cases):
    Case 1: Node is a Leaf (e.g. Delete 20) -> Simply detach: parent.left = null
    Case 2: Node has 1 Child (e.g. Node 30 with only child 40) -> Bypass: parent.left = 40
    Case 3: Node has 2 Children (e.g. Delete 50):
            Find Inorder Successor (min in right subtree) = 60.
            Copy value 60 into root.
            Recursively delete 60 from right subtree!`,
    operations: {
      before: `
Delete Node 50 (Has 2 children: Left 30, Right 70):
             [ 50 ] ◄── Target to delete
            /      \\
        [ 30 ]    [ 70 ]
                  /
               [ 60 ] ◄── Inorder Successor (Smallest in Right)`,
      beforeDesc: 'Before deletion: Node 50 has two subtrees.',
      after: `
After Inorder Successor Value Replacement & Child Deletion:
             [ 60 ] ◄── Replaced with Successor
            /      \\
        [ 30 ]    [ 70 ]
  BST invariant preserved! O(H) Time where H is tree height.`,
      afterDesc: 'After deletion: Successor replaces deleted node, and original successor leaf is detached.'
    },
    pseudocode: `// BST Node Deletion
function deleteNode(root, key):
    if root == null: return null
    if key < root.val: root.left = deleteNode(root.left, key)
    else if key > root.val: root.right = deleteNode(root.right, key)
    else: // Found target
        if root.left == null: return root.right // Case 1 & 2
        if root.right == null: return root.left
        // Case 3: 2 Children
        successor = findMin(root.right)
        root.val = successor.val
        root.right = deleteNode(root.right, successor.val)
    return root`,
    javaCode: `public class BSTMastery {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
    }

    // 1. Delete Node in a BST (LeetCode 450)
    public TreeNode deleteNode(TreeNode root, int key) {
        if (root == null) return null;

        if (key < root.val) {
            root.left = deleteNode(root.left, key);
        } else if (key > root.val) {
            root.right = deleteNode(root.right, key);
        } else {
            // Case 1 & 2: 0 or 1 child
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;

            // Case 3: 2 children - Find min in right subtree (Inorder Successor)
            TreeNode successor = root.right;
            while (successor.left != null) {
                successor = successor.left;
            }
            root.val = successor.val;
            root.right = deleteNode(root.right, successor.val);
        }
        return root;
    }

    // 2. Validate Binary Search Tree (LeetCode 98)
    public boolean isValidBST(TreeNode root) {
        return validate(root, null, null);
    }

    private boolean validate(TreeNode node, Integer min, Integer max) {
        if (node == null) return true;
        if ((min != null && node.val <= min) || (max != null && node.val >= max)) {
            return false;
        }
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
}`,
    dryRun: {
      headers: ['Node', 'Allowed Range (min, max)', 'Node Val', 'Valid?', 'Recursive Calls'],
      rows: [
        ['Root (50)', '(-INF, +INF)', '50', 'Yes', 'Left: (-INF, 50), Right: (50, +INF)'],
        ['Left (30)', '(-INF, 50)', '30', 'Yes', 'Left: (-INF, 30), Right: (30, 50)'],
        ['Leaf (20)', '(-INF, 30)', '20', 'Yes', 'Leaves return true'],
        ['Leaf (40)', '(30, 50)', '40', 'Yes', 'Leaves return true'],
        ['Right (70)', '(50, +INF)', '70', 'Yes', 'All subtrees valid -> Entire Tree is Valid BST']
      ]
    },
    complexities: {
      best: 'O(log N) Balanced BST Search/Insert',
      avg: 'O(log N) Average operations',
      worst: 'O(N) Skewed Tree Degeneration',
      space: 'O(H) Call Stack Space'
    },
    pitfalls: [
      'Validating BST only against immediate children: Checking node.val > node.left.val is INSUFFICIENT. All nodes in left subtree must be less than root. Always pass valid (min, max) range boundaries.',
      'Integer overflow in min/max BST validation: If tree contains Integer.MIN_VALUE or Integer.MAX_VALUE, using primitive int boundaries causes false validation failure. Use Long boundaries or Integer objects.',
      'Worst-case O(N) degeneration: Inserting pre-sorted elements into a standard BST degenerates it into a linear linked list. Requires self-balancing trees (AVL / Red-Black).'
    ],
    exam: {
      twoMark: {
        q: 'State the characteristic property of Inorder Traversal in a Binary Search Tree.',
        a: 'The Inorder Traversal (Left-Root-Right) of a valid Binary Search Tree produces values in strictly monotonically increasing (sorted) order.'
      },
      fiveMark: {
        q: 'Describe the three cases encountered when deleting a node from a Binary Search Tree.',
        a: 'Case 1 (Leaf Node): Node has 0 children; detach from parent by setting reference to null. Case 2 (One Child): Node has either left or right child; splice out node by linking parent directly to the single child. Case 3 (Two Children): Find inorder successor (minimum in right subtree); copy successor\'s value to target node; recursively delete successor node from right subtree.'
      },
      tenMark: {
        q: 'Write an algorithm to construct a Balanced BST from a sorted array. Prove why its height is guaranteed to be O(log N) and time complexity is O(N).',
        a: 'Algorithm: Pick middle element mid = left + (right - left) / 2 as root. Recursively construct left subtree from arr[left..mid-1] and right subtree from arr[mid+1..right]. Height proof: Since the array is partitioned exactly in half at every recursive step, the recurrence is T(N) = 2T(N/2) + O(1). Depth of recursion tree is exactly floor(log2(N)), guaranteeing balanced height H = O(log N). Time proof: By Master Theorem where a=2, b=2, d=0: log_b(a) = log_2(2) = 1 > d=0 (Case 1). T(N) = Θ(N^(log_2 2)) = Θ(N). Every array element is visited and instantiated as a node exactly once in O(N) total time.'
      }
    },
    interview: {
      q1: 'How do you find the K-th smallest element in a BST in O(H + K) time?',
      a1: 'Perform iterative Inorder Traversal using a Stack. Push all left nodes. Pop from stack and decrement K. When K == 0, the current popped node is the K-th smallest element. If augmented with subtree node counts (Order Statistic Tree), it can be answered in O(H) time.'
    ,
      q2: 'How can you find the Inorder Successor of a given node in a BST without parent pointers in O(H)?',
      a2: 'Start from root: if target.val >= curr.val, successor must be in right subtree (curr = curr.right). If target.val < curr.val, curr is a potential successor; record candidate = curr and search left (curr = curr.left). Terminates in O(H) time and O(1) space.'
    },
    revision: [
      'BST Invariant: Left < Root < Right; Inorder traversal is strictly sorted.',
      'Deletion with 2 children: Replace with Inorder Successor and recurse right.',
      'Validate BST by passing (min, max) boundaries down the recursion.',
      'Sorted array to balanced BST takes O(N) time by repeatedly selecting mid.'
    ]
  },
  {
    partNumber: '14',
    id: 'part-14',
    title: 'AVL Trees & Self-Balancing Rotations (LL, RR, LR, RL)',
    badgeClass: 'badge-purple',
    badgeText: 'Balanced Non-Linear',
    definition: 'An AVL Tree is a strictly self-balancing Binary Search Tree named after Adelson-Velsky and Landis. For every node, the Balance Factor (Height(Left) - Height(Right)) is restricted to {-1, 0, +1}. Any insertion or deletion violating this condition triggers tree rotations.',
    whyNeeded: 'Guarantees worst-case O(log N) lookup, insertion, and deletion by strictly preventing BST skewing, ensuring predictable performance in database indexing and mission-critical lookups.',
    terminology: 'Balance Factor (BF = height(left) - height(right)), LL Imbalance (left child\'s left subtree heavy -> single Right Rotation), RR Imbalance (right child\'s right subtree heavy -> single Left Rotation), LR Imbalance (left child\'s right heavy -> Left-Right double rotation), RL Imbalance (right child\'s left heavy -> Right-Left double rotation).',
    asciiTitle: 'AVL ROTATIONS TAXONOMY (LL, RR, LR, RL)',
    asciiArt: `
  1. Right Rotation (Solves LL Imbalance - BF = +2):
         [ z ] (BF=+2)                     [ y ] (BF=0)
        /     \\                          /     \\
      [ y ]    T4     ──Right Rot──>   [ x ]    [ z ]
     /     \\                           /   \\    /   \\
   [ x ]    T3                        T1   T2  T3   T4
   /   \\
  T1   T2

  2. Left Rotation (Solves RR Imbalance - BF = -2):
      [ z ] (BF=-2)                       [ y ] (BF=0)
     /     \\                            /     \\
    T1     [ y ]      ──Left Rot───>   [ z ]    [ x ]
          /     \\                      /   \\    /   \\
         T2    [ x ]                  T1   T2  T3   T4

  3. Left-Right (LR) Rotation: Left Rotate child y, then Right Rotate root z.
  4. Right-Left (RL) Rotation: Right Rotate child y, then Left Rotate root z.`,
    operations: {
      before: `
LR Imbalance Insertion (Nodes: 30, 10, 20):
       [ 30 ] (BF = +2)
      /
    [ 10 ] (BF = -1)  <-- Signs differ (+2, -1): LR Case!
        \\
        [ 20 ]`,
      beforeDesc: 'Before rotation: Imbalance caused by insertion into right subtree of left child.',
      after: `
Step 1: Left Rotate on Node 10 -> [ 30 ] with left child [ 20 ] and child's left [ 10 ] (Converts to LL)
Step 2: Right Rotate on Node 30:
         [ 20 ] (BF = 0)
        /      \\
     [ 10 ]    [ 30 ]
Perfect balance restored in O(1) rotation steps!`,
      afterDesc: 'After double rotation: Node 20 becomes root, both children height-balanced with BF = 0.'
    },
    pseudocode: `// AVL Insertion with Auto-Rebalancing
function insert(node, key):
    // 1. Standard BST Insert
    if node == null: return Node(key)
    if key < node.key: node.left = insert(node.left, key)
    else if key > node.key: node.right = insert(node.right, key)
    else: return node // No duplicates

    // 2. Update Height
    node.height = 1 + max(height(node.left), height(node.right))
    bf = getBalance(node)

    // 3. Rebalance (4 Cases)
    if bf > 1 and key < node.left.key: return rightRotate(node)       // LL
    if bf < -1 and key > node.right.key: return leftRotate(node)      // RR
    if bf > 1 and key > node.left.key:                                // LR
        node.left = leftRotate(node.left)
        return rightRotate(node)
    if bf < -1 and key < node.right.key:                              // RL
        node.right = rightRotate(node.right)
        return leftRotate(node)
    return node`,
    javaCode: `public class AVLTree {
    static class Node {
        int key, height;
        Node left, right;
        Node(int key) { this.key = key; this.height = 1; }
    }

    private int height(Node n) { return n == null ? 0 : n.height; }
    private int getBalance(Node n) { return n == null ? 0 : height(n.left) - height(n.right); }

    private Node rightRotate(Node y) {
        Node x = y.left;
        Node T2 = x.right;
        x.right = y;
        y.left = T2;
        y.height = Math.max(height(y.left), height(y.right)) + 1;
        x.height = Math.max(height(x.left), height(x.right)) + 1;
        return x; // New root
    }

    private Node leftRotate(Node x) {
        Node y = x.right;
        Node T2 = y.left;
        y.left = x;
        x.right = T2;
        x.height = Math.max(height(x.left), height(x.right)) + 1;
        y.height = Math.max(height(y.left), height(y.right)) + 1;
        return y; // New root
    }

    public Node insert(Node node, int key) {
        if (node == null) return new Node(key);
        if (key < node.key) node.left = insert(node.left, key);
        else if (key > node.key) node.right = insert(node.right, key);
        else return node;

        node.height = 1 + Math.max(height(node.left), height(node.right));
        int balance = getBalance(node);

        // LL Case
        if (balance > 1 && key < node.left.key) return rightRotate(node);
        // RR Case
        if (balance < -1 && key > node.right.key) return leftRotate(node);
        // LR Case
        if (balance > 1 && key > node.left.key) {
            node.left = leftRotate(node.left);
            return rightRotate(node);
        }
        // RL Case
        if (balance < -1 && key < node.right.key) {
            node.right = rightRotate(node.right);
            return leftRotate(node);
        }
        return node;
    }
}`,
    dryRun: {
      headers: ['Inserted Key', 'Unbalanced Node', 'Balance Factor', 'Detected Case', 'Rotations Applied'],
      rows: [
        ['10', 'None', 'BF(10)=0', 'Balanced', 'None'],
        ['20', 'None', 'BF(10)=-1', 'Balanced', 'None'],
        ['30', 'Node 10', 'BF(10)=-2, BF(20)=-1', 'RR Case', 'Left Rotate on 10 -> Root becomes 20'],
        ['25', 'None', 'BF(20)=-1', 'Balanced', 'None'],
        ['28', 'Node 30', 'BF(30)=+2, BF(25)=-1', 'RL Case', 'Right Rotate 25, then Left Rotate 30']
      ]
    },
    complexities: {
      best: 'O(log N) Search/Insert/Delete',
      avg: 'O(log N) Guaranteed',
      worst: 'O(log N) Absolute Worst-Case',
      space: 'O(log N) Auxiliary Call Stack'
    },
    pitfalls: [
      'Forgetting to update heights after rotation: Failure to update y.height and x.height breaks all subsequent getBalance() calculations.',
      'Confusion between height and depth: Height of a null node must return 0 (or -1 if leaf is height 0); consistency across the implementation is vital.',
      'Failing to handle deletion rebalancing: While insertion requires at most two rotations, deletion in an AVL tree may require O(log N) cascading rotations all the way up to the root.'
    ],
    exam: {
      twoMark: {
        q: 'Define the Balance Factor of a node in an AVL tree and state its permissible values.',
        a: 'Balance Factor BF(node) = Height(Left Subtree) - Height(Right Subtree). In an AVL tree, the permissible values for every node are strictly in the set {-1, 0, +1}.'
      },
      fiveMark: {
        q: 'Construct an AVL tree by inserting the sequence: [10, 20, 30, 40, 50, 25]. Show all rotations.',
        a: '1) Insert 10, 20. 2) Insert 30 -> BF(10) = -2 (RR case) -> Left Rotate on 10 -> Tree: root 20 (left 10, right 30). 3) Insert 40. 4) Insert 50 -> BF(30) = -2 (RR case) -> Left Rotate on 30 -> Right subtree becomes root 40 (left 30, right 50). Tree root 20 has right 40. 5) Insert 25 -> Causes imbalance at root 20 (BF = -2, right child 40 has BF = +1, RL Case) -> Right Rotate 40, Left Rotate 20. Final balanced tree has root 30.'
      },
      tenMark: {
        q: 'Compare AVL Trees with Red-Black Trees. Detail structural height bounds, rotation frequency, and real-world system applications.',
        a: '1) Balance Strictness: AVL trees are strictly balanced with maximum height H <= 1.44 log2(N). Red-Black trees are more loosely balanced with maximum height H <= 2 log2(N). 2) Lookup Performance: Because AVL trees are more rigidly balanced, lookup/search queries are faster than in Red-Black trees. 3) Insertion & Deletion: Insertion in AVL takes at most 2 rotations, but deletion may take O(log N) rotations. Red-Black trees require at most 2 rotations on insertion and 3 rotations on deletion, making them superior for write-heavy workloads. 4) Real-World Applications: Linux Kernel virtual memory areas, Java\'s java.util.TreeMap, and C++ std::map utilize Red-Black Trees due to faster insertion/deletion. Inverted index search engines and read-intensive databases prefer AVL Trees.'
      }
    },
    interview: {
      q1: 'Why does an AVL tree rotation execute in O(1) time?',
      a1: 'A rotation alters only a constant number of pointer references (parent, child, and displaced orphan subtree) and updates height values of only the 2 involved nodes (x and y). No traversal occurs, guaranteeing strict O(1) time.'
    ,
      q2: 'What is the minimum number of nodes in an AVL tree of height H?',
      a2: 'Defined by the Fibonacci-like recurrence: N(H) = N(H-1) + N(H-2) + 1, with base cases N(0) = 1, N(1) = 2. This mathematical bound proves that height H is strictly logarithmic: H < 1.44 log2(N + 2).'
    },
    revision: [
      'AVL tree invariant: Balance factor BF in {-1, 0, +1}.',
      'LL -> Right Rotate; RR -> Left Rotate; LR -> Left-Right; RL -> Right-Left.',
      'Guarantees strict worst-case O(log N) time for all operations.',
      'AVL is more strictly balanced than Red-Black; faster reads, slightly slower writes.'
    ]
  },
  {
    partNumber: '15',
    id: 'part-15',
    title: 'Heaps, Priority Queues & Top-K Frequent Elements',
    badgeClass: 'badge-success',
    badgeText: 'Priority Ordering',
    definition: 'A Binary Heap is a complete binary tree that satisfies the Heap Order Property: in a Min-Heap, the key at any node is less than or equal to the keys of its children; in a Max-Heap, it is greater than or equal to its children. A Priority Queue is an abstract data type implemented via heaps.',
    whyNeeded: 'Provides instant O(1) access to extreme values (minimum or maximum), logarithmic O(log N) insertions and deletions, and underlies Heapsort, Dijkstra\'s algorithm, Prim\'s MST, and streaming Top-K tracking.',
    terminology: 'Complete Binary Tree (all levels fully filled except possibly the last, filled left-to-right), Array Indexing (Parent: (i-1)/2, Left: 2i+1, Right: 2i+2), Heapify Down/Sink (restoring heap order downward), Heapify Up/Swim (restoring upward), Build Heap (O(N) bottom-up array heapification).',
    asciiTitle: 'BINARY HEAP COMPACT ARRAY REPRESENTATION & HEAPIFY',
    asciiArt: `
  Min-Heap Tree Structure:
                 [ 10 ] (Index 0)
                /      \\
          [ 15 ]        [ 30 ] (Indices 1, 2)
         /      \\      /      \\
       [ 40 ]  [ 50 ][ 100 ] [ 40 ] (Indices 3, 4, 5, 6)

  Physical Array Storage (Zero-Indexed, No Pointer Overhead!):
  ┌──────┬──────┬──────┬──────┬──────┬───────┬──────┐
  │  10  │  15  │  30  │  40  │  50  │  100  │  40  │
  └──────┴──────┴──────┴──────┴──────┴───────┴──────┘
    i=0    i=1    i=2    i=3    i=4     i=5    i=6

  Formulas for Node at index i:
    • Parent Index = (i - 1) / 2
    • Left Child   = 2 * i + 1
    • Right Child  = 2 * i + 2`,
    operations: {
      before: `
Extract-Min (Poll) Operation:
  Step 1: Save root value (10).
  Step 2: Replace root with LAST element (40) from array.
  Heap violation at root: [ 40 ] is greater than children [ 15, 30 ]!`,
      beforeDesc: 'Before heapify-down: Last element placed at root violates Min-Heap order.',
      after: `
After Heapify-Down (Sink):
  Swap 40 with smallest child (15).
  Subtree check: 40 compared with children [ 40, 50 ] -> Valid!
  Array: [ 15, 40, 30, 40, 50, 100 ]
  O(log N) Time restoration!`,
      afterDesc: 'After heapify-down: Smallest child promoted; Min-Heap property fully re-established.'
    },
    pseudocode: `// Heapify Down (Min-Heap Sink)
function heapifyDown(arr, n, i):
    smallest = i
    left = 2 * i + 1
    right = 2 * i + 2
    if left < n and arr[left] < arr[smallest]: smallest = left
    if right < n and arr[right] < arr[smallest]: smallest = right
    if smallest != i:
        swap(arr, i, smallest)
        heapifyDown(arr, n, smallest)`,
    javaCode: `import java.util.HashMap;
import java.util.Map;
import java.util.PriorityQueue;

public class HeapMastery {
    // 1. Top K Frequent Elements (LeetCode 347) using Min-Heap: O(N log K)
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> countMap = new HashMap<>();
        for (int n : nums) {
            countMap.put(n, countMap.getOrDefault(n, 0) + 1);
        }

        // Min-heap ordered by frequency
        PriorityQueue<Integer> minHeap = new PriorityQueue<>(
            (a, b) -> countMap.get(a) - countMap.get(b)
        );

        for (int key : countMap.keySet()) {
            minHeap.offer(key);
            if (minHeap.size() > k) {
                minHeap.poll(); // Evict smallest frequency element!
            }
        }

        int[] result = new int[k];
        for (int i = k - 1; i >= 0; i--) {
            result[i] = minHeap.poll();
        }
        return result;
    }

    // 2. Find Median from Data Stream (LeetCode 295) using Two Heaps
    static class MedianFinder {
        private PriorityQueue<Integer> maxHeap; // stores smaller half
        private PriorityQueue<Integer> minHeap; // stores larger half

        public MedianFinder() {
            maxHeap = new PriorityQueue<>((a, b) -> b - a);
            minHeap = new PriorityQueue<>();
        }

        public void addNum(int num) {
            maxHeap.offer(num);
            minHeap.offer(maxHeap.poll());
            if (maxHeap.size() < minHeap.size()) {
                maxHeap.offer(minHeap.poll());
            }
        }

        public double findMedian() {
            if (maxHeap.size() > minHeap.size()) return maxHeap.peek();
            return (maxHeap.peek() + minHeap.peek()) / 2.0;
        }
    }
}`,
    dryRun: {
      headers: ['Incoming Num', 'MaxHeap (Low Half)', 'MinHeap (High Half)', 'Median Calculation'],
      rows: [
        ['add(5)', '[ 5 ]', '[ ]', '5.0'],
        ['add(2)', '[ 2 ]', '[ 5 ]', '(2 + 5)/2.0 = 3.5'],
        ['add(8)', '[ 5, 2 ]', '[ 8 ]', '5.0'],
        ['add(1)', '[ 2, 1 ]', '[ 5, 8 ]', '(2 + 5)/2.0 = 3.5'],
        ['add(9)', '[ 5, 2, 1 ]', '[ 8, 9 ]', '5.0']
      ]
    },
    complexities: {
      best: 'O(1) Peek Min/Max',
      avg: 'O(log N) Offer / Poll',
      worst: 'O(N) Build Heap (Floyd)',
      space: 'O(N) Array Storage'
    },
    pitfalls: [
      'Lambda comparator integer overflow: Using (a, b) -> a - b overflows when a = -2*10^9 and b = 2*10^9. Always use Integer.compare(a, b).',
      'Using Max-Heap for Top-K instead of Min-Heap: Storing all N elements in a Max-Heap takes O(N log N) time and O(N) space. Using a Min-Heap of size K takes O(N log K) time and O(K) space.',
      'Assuming PriorityQueue iteration is sorted: Iterating via for(int x : pq) yields array storage order, NOT sorted order. To retrieve in sorted order, you must call pq.poll().'
    ],
    exam: {
      twoMark: {
        q: 'Why can a binary heap be efficiently represented as an array without explicit child pointers?',
        a: 'Because a binary heap is a Complete Binary Tree (nodes filled sequentially level by level with no gaps), parent-child relationships can be calculated purely arithmetically: Left = 2i+1, Right = 2i+2, Parent = (i-1)/2.'
      },
      fiveMark: {
        q: 'Explain Floyd\'s Build-Heap algorithm and trace why its time complexity is O(N) rather than O(N log N).',
        a: 'Build-Heap runs heapify-down from the last internal node (index n/2 - 1) down to 0. Leaves (N/2 nodes) cost 0 swaps. Nodes at height 1 (N/4 nodes) cost at most 1 swap. Nodes at height h cost h swaps. Total cost S = sum_{h=0}^{log N} (N / 2^(h+1)) * h = (N/2) * sum (h / 2^h). The infinite geometric-arithmetic series sum_{h=1}^inf (h / 2^h) converges to 2. Hence, S <= (N/2) * 2 = N = O(N).'
      },
      tenMark: {
        q: 'Detail the Heapsort algorithm. Trace sorting on arr = [12, 11, 13, 5, 6, 7] with complete diagrams and complexity analysis.',
        a: 'Heapsort operates in two phases: 1) Build Max-Heap from the unsorted array in O(N) time. Array becomes [13, 11, 12, 5, 6, 7]. 2) Extraction phase: Swap root arr[0] (max element) with the last element arr[n-1], decrease heap size by 1, and call heapifyDown(0) to restore heap property. Repeat until heap size is 1. Step 1: swap 13 and 7 -> [7, 11, 12, 5, 6, 13], heapify 7 -> [12, 11, 7, 5, 6, 13]. Step 2: swap 12 and 6 -> [6, 11, 7, 5, 12, 13], heapify 6 -> [11, 6, 7, 5, 12, 13]. Step 3: swap 11 and 5 -> [5, 6, 7, 11, 12, 13]. Step 4: swap 7 and 5 -> [5, 6, 7, 11, 12, 13]. Final sorted array: [5, 6, 7, 11, 12, 13]. Time Complexity: O(N log N) in all cases (best, avg, worst). Auxiliary Space: O(1) in-place. Heapsort is NOT stable.'
      }
    },
    interview: {
      q1: 'How do you design a data structure that finds the Median from a Data Stream in O(log N) add and O(1) find?',
      a1: 'Maintain two heaps: maxHeap (stores the smaller half of numbers) and minHeap (stores the larger half). Balance heaps such that maxHeap.size() is equal to or 1 greater than minHeap.size(). If total count is odd, median is maxHeap.peek(). If even, median is (maxHeap.peek() + minHeap.peek()) / 2.0.'
    ,
      q2: 'How do you merge K sorted linked lists efficiently?',
      a2: 'Use a Min-Heap of size K containing the current head node of each list. Poll the smallest node from the heap, attach it to the merged list, and if that node has a next node, offer next to the heap. Total time: O(N log K) where N is total nodes across all lists; space: O(K).'
    },
    revision: [
      'Min-Heap root is smallest; Max-Heap root is largest.',
      'Array indexing: Left = 2i+1, Right = 2i+2, Parent = (i-1)/2.',
      'Build Heap takes O(N) time; Heapsort takes O(N log N) and O(1) space.',
      'Top-K problems: Use Min-Heap of size K to achieve O(N log K) time.'
    ]
  },
  {
    partNumber: '16',
    id: 'part-16',
    title: 'Tries (Prefix Trees), Autocomplete & Word Search',
    badgeClass: 'badge-purple',
    badgeText: 'Prefix Retrieval',
    definition: 'A Trie (pronounced "try" from retrieval) is an ordered tree data structure used to store an associative array of dynamic strings. All descendants of a node share a common string prefix associated with that node.',
    whyNeeded: 'Provides deterministic O(L) search, insertion, and prefix matching independent of dictionary size N (where L is key length), powering search engine autocomplete, spell checkers, and IP routing.',
    terminology: 'TrieNode (children array/map + boolean isEndOfWord flag), Alphabet Size (R = 26 for lowercase English), Prefix Matching (startsWith traversal), Bitwise Trie (Trie over binary bits for Maximum XOR queries).',
    asciiTitle: 'TRIE NODE GRAPH FOR WORDS: "APPLE", "APP", "BAT"',
    asciiArt: `
                     (Root)
                    /      \\
                 [ a ]     [ b ]
                  /          \\
               [ p ]        [ a ]
                /             \\
             [ p ]* (isEnd=T) [ t ]* (isEnd=T)  <-- "app", "bat"
              /
           [ l ]
            /
         [ e ]* (isEnd=T)                        <-- "apple"

  TrieNode Memory Structure:
  ┌────────────────────────────────────────────────────────┐
  │ TrieNode[] children = new TrieNode[26];                │
  │ boolean isEndOfWord = false;                           │
  └────────────────────────────────────────────────────────┘`,
    operations: {
      before: `
Prefix Search for "ap" in Trie:
  Current search string: "ap"
  curr = root`,
      beforeDesc: 'Before search: Traversal begins at root node.',
      after: `
After Prefix Navigation:
  Step 1: Follow link 'a' (index 0) -> Valid node
  Step 2: Follow link 'p' (index 15) -> Valid node
  All characters found -> startsWith("ap") returns TRUE!
  Total execution time = O(L) where L = 2!`,
      afterDesc: 'After navigation: Successful prefix match confirmed in O(L) time without scanning unrelated branches.'
    },
    pseudocode: `// Trie Insert & Search
class TrieNode:
    children = array of size 26
    isEnd = false

function insert(word):
    curr = root
    for ch in word:
        idx = ch - 'a'
        if curr.children[idx] == null:
            curr.children[idx] = new TrieNode()
        curr = curr.children[idx]
    curr.isEnd = true`,
    javaCode: `public class Trie {
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEndOfWord = false;
    }

    private final TrieNode root;

    public Trie() {
        root = new TrieNode();
    }

    // Inserts a word into the trie in O(L)
    public void insert(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) {
                curr.children[idx] = new TrieNode();
            }
            curr = curr.children[idx];
        }
        curr.isEndOfWord = true;
    }

    // Returns true if word is in the trie in O(L)
    public boolean search(String word) {
        TrieNode node = searchPrefix(word);
        return node != null && node.isEndOfWord;
    }

    // Returns true if any word begins with given prefix in O(L)
    public boolean startsWith(String prefix) {
        return searchPrefix(prefix) != null;
    }

    private TrieNode searchPrefix(String s) {
        TrieNode curr = root;
        for (char c : s.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return null;
            curr = curr.children[idx];
        }
        return curr;
    }
}`,
    dryRun: {
      headers: ['Char c', 'Index (c - \'a\')', 'Child Exists?', 'Action', 'isEndOfWord Flag'],
      rows: [
        ['\'a\'', '0', 'No', 'Instantiate new TrieNode at children[0]', 'false'],
        ['\'p\'', '15', 'No', 'Instantiate new TrieNode at children[15]', 'false'],
        ['\'p\'', '15', 'No', 'Instantiate new TrieNode at children[15]', 'true (Word "app" terminates)'],
        ['\'l\'', '11', 'No', 'Instantiate new TrieNode at children[11]', 'false'],
        ['\'e\'', '4', 'No', 'Instantiate new TrieNode at children[4]', 'true (Word "apple" terminates)']
      ]
    },
    complexities: {
      best: 'O(L) Insert / Search',
      avg: 'O(L) Deterministic',
      worst: 'O(L) Key Length bound',
      space: 'O(Total Chars * 26) Alphabet array'
    },
    pitfalls: [
      'Memory consumption of empty children arrays: Each node allocating new TrieNode[26] incurs ~104 bytes of reference overhead. For sparse or Unicode dictionaries, use HashMap<Character, TrieNode> or Ternary Search Trees.',
      'Forgetting isEndOfWord check: Confusing prefix existence with full word existence. startsWith() checks node != null; search() MUST check node != null && node.isEndOfWord.',
      'Non-lowercase characters: Assuming c - \'a\' works for uppercase or symbols throws ArrayIndexOutOfBoundsException. Normalize with Character.toLowerCase() or validate input.'
    ],
    exam: {
      twoMark: {
        q: 'What is the primary advantage of a Trie over a Hash Table for string search?',
        a: 'A Trie searches in deterministic O(L) time without hash collisions, supports instantaneous prefix queries (startsWith), and automatically outputs stored keys in alphabetical order via preorder traversal.'
      },
      fiveMark: {
        q: 'Explain how a Trie is utilized to solve the Autocomplete problem.',
        a: '1) Traverse the Trie to the node corresponding to the typed prefix in O(L) time. 2) If prefix does not exist, return empty list. 3) From that node, execute a Depth-First Search (DFS) / recursion collecting all descendant paths that terminate with isEndOfWord == true. 4) Return top suggestions (can be augmented by storing suggestion lists or frequencies directly inside Trie nodes for instant O(1) response).'
      },
      tenMark: {
        q: 'Design a Bitwise Trie to find the Maximum XOR of two numbers in an array in O(N * 32) time. Provide complete algorithm.',
        a: 'Brute force checking all pairs takes O(N^2). A Bitwise Trie represents numbers as 32-bit binary strings (from bit 31 down to 0). Each node has 2 children: 0 and 1. Algorithm: 1) Insert all numbers into the 0/1 Trie. 2) For each number X, to maximize X ^ Y, we greedily want each bit of Y to be the opposite (1 - bit) of X. At bit position i: check if trie node has child with (1 - bit). If yes, navigate there and add (1 << i) to current XOR sum. If not, follow existing child. 3) Maintain maximum XOR across all numbers. Inserting takes 32 steps per number, query takes 32 steps. Total Time: O(32 * N) = O(N) linear time; Space: O(32 * N).'
      }
    },
    interview: {
      q1: 'How can you solve the Word Break problem using a Trie and Dynamic Programming?',
      a1: 'Insert all dictionary words into a Trie. Let dp[i] = true if s[0..i-1] can be segmented. For each valid starting index i where dp[i] == true, traverse the Trie with characters s[i..j-1]. Whenever a trie node has isEndOfWord == true, mark dp[j] = true. Avoids redundant string substring hashing in O(N^2) time.'
    ,
      q2: 'What is a Compressed Trie (Radix Tree / Patricia Trie)?',
      a2: 'A Radix Tree compresses chains of single-child nodes into a single edge containing a string label (e.g. node "a" -> "p" -> "p" -> "l" -> "e" becomes a single edge "apple"). Reduces node count and saves significant heap memory.'
    },
    revision: [
      'Trie search and insertion depend ONLY on word length L: O(L) time.',
      'Check isEndOfWord to distinguish complete words from prefixes.',
      'Autocomplete navigates to prefix node, then runs DFS to collect suffixes.',
      'Bitwise Trie computes Maximum XOR of pairs in O(32 * N) time.'
    ]
  }
];

module.exports = { parts12to16 };
