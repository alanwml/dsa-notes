import type { Topic } from './types'

const arraysTopic: Topic = {
  id: 'arrays',
  title: 'Arrays',
  subtitle: 'Sliding Window, Two Pointers',
  summary:
    'Arrays are the foundation for many interview problems because indexing is fast and the memory layout is predictable.',
  complexity: {
    time: 'Brute force: O(n * k) or O(n^2). Optimized: O(n) for sliding window / two pointers in most cases.',
    space: 'Usually O(1) extra space unless you need prefix structures or helper storage.',
  },
  whenToUse: [
    'Contiguous data, subarrays, or questions asking for a range of values.',
    'Sorted arrays where two ends can move inward based on the current sum or comparison.',
    'Problems asking for the best window, longest window, or smallest window with a rule.',
  ],
  mistakes: [
    'Moving both pointers without preserving the invariant that makes the algorithm correct.',
    'Forgetting to update the window after shrinking it.',
    'Using sliding window on problems where negative numbers break the simple sum rule.',
  ],
  sections: [
    {
      title: 'Intuitive view',
      body:
        'Think of an array as a row of boxes. Sliding window means you keep one moving rectangle over those boxes, and two pointers mean you let two indices cooperate instead of checking every pair.',
    },
    {
      title: 'Technical view',
      body:
        'A sliding window keeps a running state for a contiguous segment, so each element enters and leaves at most once. Two pointers usually exploit monotonic movement on sorted or constrained data to avoid nested loops.',
    },
    {
      title: 'Interview pattern',
      body:
        'If the prompt says subarray, window, contiguous, longest, shortest, or sorted pair search, your first thought should be sliding window or two pointers.',
    },
  ],
  codeSamples: [
    {
      label: 'Brute Force',
      description: 'Check every length-k subarray from scratch.',
      language: 'java',
      code: `public class MaxSubarrayBrute {
    public static int maxSumOfSizeK(int[] nums, int k) {
        // We try every window start so we can compare against the optimal sum.
        int best = Integer.MIN_VALUE;

        for (int start = 0; start + k <= nums.length; start++) {
            int sum = 0;

            // Recompute the whole window to keep the logic simple and obvious.
            for (int end = start; end < start + k; end++) {
                sum += nums[end];
            }

            best = Math.max(best, sum);
        }

        return best;
    }
}`,
    },
    {
      label: 'Optimized',
      description: 'Use a sliding window and reuse the previous sum.',
      language: 'java',
      code: `public class MaxSubarrayWindow {
    public static int maxSumOfSizeK(int[] nums, int k) {
        // Keep a running sum for the current window instead of re-adding all values.
        int windowSum = 0;
        int best = Integer.MIN_VALUE;
        int left = 0;

        for (int right = 0; right < nums.length; right++) {
            windowSum += nums[right]; // The new element enters the window.

            // Once the window is too large, remove the element that leaves from the left.
            if (right - left + 1 > k) {
                windowSum -= nums[left];
                left++;
            }

            if (right - left + 1 == k) {
                best = Math.max(best, windowSum);
            }
        }

        return best;
    }
}`,
    },
    {
      label: 'Brute Force',
      description: 'Try every pair in a sorted array.',
      language: 'python',
      code: `def has_pair_with_sum_brute(nums, target):
    # We check every pair so the idea is easy to follow, even though it is slow.
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return True
    return False`,
    },
    {
      label: 'Optimized',
      description: 'Use two pointers and move inward based on the sum.',
      language: 'python',
      code: `def has_pair_with_sum(nums, target):
    # Two pointers work because the array is sorted.
    left = 0
    right = len(nums) - 1

    while left < right:
        current = nums[left] + nums[right]

        if current == target:
            return True

        # If the sum is too small, we need a bigger number from the left side.
        if current < target:
            left += 1
        else:
            # If the sum is too large, move the right pointer leftward.
            right -= 1

    return False`,
    },
  ],
}

const linkedListTopic: Topic = {
  id: 'linked-lists',
  title: 'Linked Lists',
  subtitle: 'Pointer choreography and in-place updates',
  summary:
    'Linked lists are about managing nodes and references carefully, because the data is not stored in one contiguous block.',
  complexity: {
    time: 'Brute force: often O(n) with extra copying. Optimized: O(n) with in-place pointer manipulation.',
    space: 'Brute force can use O(n) extra space. In-place reversal or traversal can stay at O(1).',
  },
  whenToUse: [
    'Insertions or deletions near the head or in the middle without shifting many elements.',
    'Problems about reversing, merging, detecting cycles, or finding the middle node.',
  ],
  mistakes: [
    'Losing the next node before saving it in a temporary variable.',
    'Updating pointers in the wrong order and breaking the chain.',
    'Forgetting that singly linked lists only move forward.',
  ],
  sections: [
    {
      title: 'Intuitive view',
      body:
        'Each node is like a paper note with one arrow to the next note. Most problems are about redirecting arrows safely.',
    },
    {
      title: 'Technical view',
      body:
        'The main skill is pointer invariants. Before changing `next`, preserve the reference you still need. Small mistakes here create lost nodes or infinite loops.',
    },
  ],
  codeSamples: [
    {
      label: 'Brute Force',
      description: 'Copy list values to an array and rebuild the list in reverse order.',
      language: 'java',
      code: `import java.util.ArrayList;
import java.util.List;

public class ReverseListBrute {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    public ListNode reverseList(ListNode head) {
        List<Integer> values = new ArrayList<>();

        // Collect values first so we can rebuild from the end.
        while (head != null) {
            values.add(head.val);
            head = head.next;
        }

        ListNode dummy = new ListNode(0);

        // Recreate the list in reverse value order.
        for (int i = values.size() - 1; i >= 0; i--) {
            ListNode node = new ListNode(values.get(i));
            node.next = dummy.next;
            dummy.next = node;
        }

        return dummy.next;
    }
}`,
    },
    {
      label: 'Optimized',
      description: 'Reverse pointers in place with one pass.',
      language: 'java',
      code: `public class ReverseListOptimized {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode current = head;

        while (current != null) {
            ListNode nextNode = current.next; // Save the future before we overwrite it.
            current.next = prev; // Point backward to reverse the link.
            prev = current;
            current = nextNode;
        }

        return prev;
    }
}`,
    },
    {
      label: 'Brute Force',
      description: 'Convert to a list, then rebuild the chain in reverse.',
      language: 'python',
      code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverse_list_brute(head):
    values = []

    # Store values first so we can avoid tricky pointer logic at the start.
    while head:
        values.append(head.val)
        head = head.next

    dummy = ListNode(0)

    for value in reversed(values):
        node = ListNode(value)
        node.next = dummy.next
        dummy.next = node

    return dummy.next`,
    },
    {
      label: 'Optimized',
      description: 'Reverse the links directly in place.',
      language: 'python',
      code: `def reverse_list(head):
    prev = None
    current = head

    while current:
        next_node = current.next  # Save the next node before breaking the link.
        current.next = prev       # Flip the direction of the edge.
        prev = current
        current = next_node

    return prev`,
    },
  ],
}

const stacksQueuesTopic: Topic = {
  id: 'stacks-queues',
  title: 'Stacks & Queues',
  subtitle: 'LIFO, FIFO, and monotonic structures',
  summary:
    'Stacks and queues solve problems where the next decision depends on recent history or on processing items in arrival order.',
  complexity: {
    time: 'Brute force: often O(n^2). Optimized: O(n) when each item is pushed and popped at most once.',
    space: 'Usually O(n) for the helper stack or queue.',
  },
  whenToUse: [
    'Parentheses, undo history, expression evaluation, and nesting problems.',
    'First-in-first-out processing, level order traversal, or shortest path on unweighted graphs.',
    'Next greater element, stock span, and other monotonic pattern problems.',
  ],
  mistakes: [
    'Using a queue when the problem needs the most recent unresolved item.',
    'Popping too early and losing the state needed for future comparisons.',
    'Forgetting to store indices when position matters, not just values.',
  ],
  sections: [
    {
      title: 'Intuitive view',
      body:
        'Stacks help you remember the latest unfinished thing. Queues help you process things in the same order they arrived.',
    },
    {
      title: 'Technical view',
      body:
        'The important idea is delayed resolution. You keep unresolved items until the current element proves whether they should be kept, removed, or matched.',
    },
  ],
  codeSamples: [
    {
      label: 'Brute Force',
      description: 'Repeatedly remove valid pairs until no change happens.',
      language: 'java',
      code: `public class ValidParenthesesBrute {
    public boolean isValid(String s) {
        boolean changed = true;

        while (changed) {
            changed = false;
            StringBuilder builder = new StringBuilder();

            for (int i = 0; i < s.length(); i++) {
                if (i + 1 < s.length() && isPair(s.charAt(i), s.charAt(i + 1))) {
                    changed = true;
                    i++; // Skip the matched pair.
                } else {
                    builder.append(s.charAt(i));
                }
            }

            s = builder.toString();
        }

        return s.isEmpty();
    }

    private boolean isPair(char left, char right) {
        return (left == '(' && right == ')')
            || (left == '[' && right == ']')
            || (left == '{' && right == '}');
    }
}`,
    },
    {
      label: 'Optimized',
      description: 'Use a stack so every opening bracket waits for its match.',
      language: 'java',
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class ValidParenthesesOptimized {
    public boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();

        for (char ch : s.toCharArray()) {
            if (ch == '(' || ch == '[' || ch == '{') {
                stack.push(ch);
                continue;
            }

            if (stack.isEmpty()) {
                return false;
            }

            char open = stack.pop();
            if (!matches(open, ch)) {
                return false;
            }
        }

        return stack.isEmpty();
    }

    private boolean matches(char open, char close) {
        return (open == '(' && close == ')')
            || (open == '[' && close == ']')
            || (open == '{' && close == '}');
    }
}`,
    },
    {
      label: 'Brute Force',
      description: 'Check each bracket by rescanning earlier characters.',
      language: 'python',
      code: `def is_valid_brute(s):
    # We repeatedly simplify the string until no more pairs disappear.
    changed = True

    while changed:
        changed = False
        new_chars = []
        i = 0

        while i < len(s):
            if i + 1 < len(s) and (s[i] + s[i + 1]) in ("()", "[]", "{}"):
                changed = True
                i += 2
            else:
                new_chars.append(s[i])
                i += 1

        s = "".join(new_chars)

    return len(s) == 0`,
    },
    {
      label: 'Optimized',
      description: 'Use a stack to match closing brackets immediately.',
      language: 'python',
      code: `def is_valid(s):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}

    for ch in s:
        if ch in "([{":
            stack.append(ch)
            continue

        # A closing bracket is only valid if it matches the most recent opening one.
        if not stack or stack.pop() != pairs[ch]:
            return False

    return not stack`,
    },
  ],
}

const treesTopic: Topic = {
  id: 'trees',
  title: 'Trees',
  subtitle: 'DFS, BFS, and hierarchical thinking',
  summary:
    'Trees are layered structures where recursion and level-order traversal are the two most common ways to think.',
  complexity: {
    time: 'Brute force: can become O(nh) if you revisit nodes per level. Optimized: O(n) DFS or BFS.',
    space: 'DFS uses O(h) call stack. BFS uses O(w) where w is the maximum width of the tree.',
  },
  whenToUse: [
    'Parent-child relationships, hierarchy, org charts, directories, and decision trees.',
    'Find depth, path, diameter, subtree, or level-order patterns.',
  ],
  mistakes: [
    'Confusing depth with height.',
    'Forgetting that BFS queue size can grow large on wide trees.',
    'Using recursion without considering stack depth for very deep trees.',
  ],
  sections: [
    {
      title: 'Intuitive view',
      body:
        'A tree is a branching structure. DFS goes deep down one branch. BFS scans the tree level by level.',
    },
    {
      title: 'Technical view',
      body:
        'DFS is naturally recursive because each subtree is the same problem. BFS is iterative with a queue and is ideal when the answer depends on the closest level or breadth.',
    },
  ],
  codeSamples: [
    {
      label: 'Brute Force',
      description: 'Compute minimum depth by exploring all paths to every leaf.',
      language: 'java',
      code: `public class MinDepthBrute {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;
        TreeNode(int val) { this.val = val; }
    }

    public int minDepth(TreeNode root) {
        if (root == null) {
            return 0;
        }
        if (root.left == null && root.right == null) {
            return 1;
        }

        int leftDepth = root.left == null ? Integer.MAX_VALUE : minDepth(root.left);
        int rightDepth = root.right == null ? Integer.MAX_VALUE : minDepth(root.right);

        // We inspect both branches even though one might already look promising.
        return 1 + Math.min(leftDepth, rightDepth);
    }
}`,
    },
    {
      label: 'Optimized',
      description: 'Use BFS and stop as soon as the first leaf appears.',
      language: 'java',
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class MinDepthBfs {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;
        TreeNode(int val) { this.val = val; }
    }

    public int minDepth(TreeNode root) {
        if (root == null) {
            return 0;
        }

        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        int depth = 1;

        while (!queue.isEmpty()) {
            for (int size = queue.size(); size > 0; size--) {
                TreeNode node = queue.remove();

                if (node.left == null && node.right == null) {
                    return depth; // First leaf means the shallowest leaf.
                }

                if (node.left != null) {
                    queue.add(node.left);
                }
                if (node.right != null) {
                    queue.add(node.right);
                }
            }
            depth++;
        }

        return depth;
    }
}`,
    },
    {
      label: 'Brute Force',
      description: 'Recursively walk every node and compute depth with extra recomputation.',
      language: 'python',
      code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def min_depth_brute(root):
    if not root:
        return 0
    if not root.left and not root.right:
        return 1

    left_depth = min_depth_brute(root.left) if root.left else float("inf")
    right_depth = min_depth_brute(root.right) if root.right else float("inf")

    return 1 + min(left_depth, right_depth)`,
    },
    {
      label: 'Optimized',
      description: 'Use BFS and return when the first leaf is found.',
      language: 'python',
      code: `from collections import deque

def min_depth(root):
    if not root:
        return 0

    queue = deque([(root, 1)])

    while queue:
        node, depth = queue.popleft()

        if not node.left and not node.right:
            return depth

        if node.left:
            queue.append((node.left, depth + 1))
        if node.right:
            queue.append((node.right, depth + 1))`,
    },
  ],
}

const graphsTopic: Topic = {
  id: 'graphs',
  title: 'Graphs',
  subtitle: 'DFS, BFS, and Union Find',
  summary:
    'Graphs model relationships where one thing can lead to many others, and every traversal strategy has a different strength.',
  complexity: {
    time: 'Brute force: repeated scans can push you toward O(V * E) or worse. Optimized: O(V + E) with DFS/BFS, or near O(1) amortized with Union Find operations.',
    space: 'DFS/BFS use O(V). Union Find uses O(V) for parent and rank arrays.',
  },
  whenToUse: [
    'Connectivity, shortest unweighted paths, reachability, components, and cycle detection.',
    'Anything with nodes and edges, such as social networks, dependencies, or islands.',
  ],
  mistakes: [
    'Forgetting to mark nodes as visited.',
    'Using DFS when the shortest path in an unweighted graph is needed.',
    'Building an adjacency matrix when the graph is sparse and an adjacency list is better.',
  ],
  sections: [
    {
      title: 'Intuitive view',
      body:
        'A graph is a set of dots connected by lines. DFS follows one path deeply. BFS expands outward layer by layer. Union Find answers, “Are these two nodes already in the same group?”',
    },
    {
      title: 'Technical view',
      body:
        'Graph problems are mostly about choosing the right representation and traversal invariant. If you need component membership, Union Find is often the cleanest choice.',
    },
  ],
  codeSamples: [
    {
      label: 'Brute Force',
      description: 'Repeatedly scan all edges to discover the next reachable node.',
      language: 'java',
      code: `import java.util.ArrayList;
import java.util.List;

public class ConnectedComponentsBrute {
    public int countComponents(int n, int[][] edges) {
        boolean[] visited = new boolean[n];
        int components = 0;

        for (int start = 0; start < n; start++) {
            if (visited[start]) {
                continue;
            }

            components++;
            List<Integer> frontier = new ArrayList<>();
            frontier.add(start);
            visited[start] = true;

            // This is intentionally brute force: every round scans all edges again.
            while (!frontier.isEmpty()) {
                List<Integer> next = new ArrayList<>();

                for (int node : frontier) {
                    for (int[] edge : edges) {
                        int a = edge[0];
                        int b = edge[1];

                        if (a == node && !visited[b]) {
                            visited[b] = true;
                            next.add(b);
                        } else if (b == node && !visited[a]) {
                            visited[a] = true;
                            next.add(a);
                        }
                    }
                }

                frontier = next;
            }
        }

        return components;
    }
}`,
    },
    {
      label: 'Optimized',
      description: 'Use Union Find to merge connected nodes efficiently.',
      language: 'java',
      code: `public class ConnectedComponentsUnionFind {
    public int countComponents(int n, int[][] edges) {
        UnionFind uf = new UnionFind(n);

        for (int[] edge : edges) {
            uf.union(edge[0], edge[1]);
        }

        return uf.count();
    }

    static class UnionFind {
        private final int[] parent;
        private final int[] rank;
        private int components;

        UnionFind(int n) {
            parent = new int[n];
            rank = new int[n];
            components = n;

            for (int i = 0; i < n; i++) {
                parent[i] = i;
            }
        }

        int find(int x) {
            if (parent[x] != x) {
                parent[x] = find(parent[x]); // Path compression keeps future lookups fast.
            }
            return parent[x];
        }

        void union(int a, int b) {
            int rootA = find(a);
            int rootB = find(b);

            if (rootA == rootB) {
                return;
            }

            if (rank[rootA] < rank[rootB]) {
                parent[rootA] = rootB;
            } else if (rank[rootA] > rank[rootB]) {
                parent[rootB] = rootA;
            } else {
                parent[rootB] = rootA;
                rank[rootA]++;
            }

            components--;
        }

        int count() {
            return components;
        }
    }
}`,
    },
    {
      label: 'Brute Force',
      description: 'Rescan adjacency lists from scratch while exploring reachability.',
      language: 'python',
      code: `def count_components_brute(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)

    visited = [False] * n
    components = 0

    for start in range(n):
        if visited[start]:
            continue

        components += 1
        frontier = [start]
        visited[start] = True

        while frontier:
            next_frontier = []
            for node in frontier:
                for neighbor in graph[node]:
                    if not visited[neighbor]:
                        visited[neighbor] = True
                        next_frontier.append(neighbor)
            frontier = next_frontier

    return components`,
    },
    {
      label: 'Optimized',
      description: 'Use DFS or BFS over an adjacency list.',
      language: 'python',
      code: `def count_components(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)

    visited = [False] * n

    def dfs(node):
        visited[node] = True
        for neighbor in graph[node]:
            if not visited[neighbor]:
                dfs(neighbor)

    components = 0
    for node in range(n):
        if not visited[node]:
            components += 1
            dfs(node)

    return components`,
    },
  ],
}

const dpTopic: Topic = {
  id: 'dynamic-programming',
  title: 'Dynamic Programming',
  subtitle: 'Memoization, tabulation, and state design',
  summary:
    'Dynamic programming is how you stop recomputing the same subproblems by storing answers in a useful state format.',
  complexity: {
    time: 'Brute force: exponential in many recursive problems. Optimized: often O(n) or O(n * states).',
    space: 'Memoization or tables usually use O(n) or O(n * states), plus recursion stack if applicable.',
  },
  whenToUse: [
    'Count ways, maximize/minimize, or choose between overlapping subproblems.',
    'You keep seeing the same states again and again in recursion.',
  ],
  mistakes: [
    'Not defining the state clearly enough.',
    'Forgetting base cases, which makes the recurrence impossible to start.',
    'Using DP when the problem does not have overlapping subproblems or optimal substructure.',
  ],
  sections: [
    {
      title: 'Intuitive view',
      body:
        'DP is the “remember the answer” technique. Once you solve a smaller version, do not solve it again.',
    },
    {
      title: 'Technical view',
      body:
        'The core work is state design. Ask: what minimal information uniquely describes the subproblem? After that, define transition and base cases.',
    },
  ],
  codeSamples: [
    {
      label: 'Brute Force',
      description: 'Plain recursion for climbing stairs.',
      language: 'java',
      code: `public class ClimbStairsBrute {
    public int climbStairs(int n) {
        if (n <= 2) {
            return n;
        }

        // We branch into two smaller problems, which repeats work heavily.
        return climbStairs(n - 1) + climbStairs(n - 2);
    }
}`,
    },
    {
      label: 'Optimized',
      description: 'Memoize the repeated subproblems.',
      language: 'java',
      code: `import java.util.Arrays;

public class ClimbStairsMemo {
    private int[] memo;

    public int climbStairs(int n) {
        memo = new int[n + 1];
        Arrays.fill(memo, -1);
        return solve(n);
    }

    private int solve(int n) {
        if (n <= 2) {
            return n;
        }

        if (memo[n] != -1) {
            return memo[n];
        }

        // Store the result so future calls reuse it instead of recomputing.
        memo[n] = solve(n - 1) + solve(n - 2);
        return memo[n];
    }
}`,
    },
    {
      label: 'Brute Force',
      description: 'Pure recursive Fibonacci-style counting.',
      language: 'python',
      code: `def climb_stairs_brute(n):
    if n <= 2:
        return n
    return climb_stairs_brute(n - 1) + climb_stairs_brute(n - 2)`,
    },
    {
      label: 'Optimized',
      description: 'Bottom-up tabulation with constant space.',
      language: 'python',
      code: `def climb_stairs(n):
    if n <= 2:
        return n

    prev2 = 1  # Ways to reach step 1.
    prev1 = 2  # Ways to reach step 2.

    for _ in range(3, n + 1):
        current = prev1 + prev2
        prev2 = prev1
        prev1 = current

    return prev1`,
    },
  ],
}

const recursionTopic: Topic = {
  id: 'recursion-backtracking',
  title: 'Recursion & Backtracking',
  subtitle: 'Exploring decision trees deliberately',
  summary:
    'Recursion solves a problem by calling the same problem on a smaller input, and backtracking explores choices while undoing them carefully.',
  complexity: {
    time: 'Brute force: exponential when exploring all combinations. Optimized: prune branches early when possible.',
    space: 'Usually O(depth) for the recursion stack plus the current path.',
  },
  whenToUse: [
    'Permutation, combination, subset, path, and tree search problems.',
    'Whenever the answer is a set of possibilities rather than one fixed result.',
  ],
  mistakes: [
    'Forgetting to undo changes to the path after exploring a branch.',
    'Not separating the current state from the candidate choice.',
    'Recursing without a clear base case or pruning rule.',
  ],
  sections: [
    {
      title: 'Intuitive view',
      body:
        'Backtracking is like trying one route in a maze, then walking back to the last intersection when the route fails.',
    },
    {
      title: 'Technical view',
      body:
        'The key is state restoration. You make a choice, recurse, then undo the choice so the next branch starts clean.',
    },
  ],
  codeSamples: [
    {
      label: 'Brute Force',
      description: 'Generate all subsets by blindly branching on every element.',
      language: 'java',
      code: `import java.util.ArrayList;
import java.util.List;

public class SubsetsBrute {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        explore(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void explore(int[] nums, int index, List<Integer> path, List<List<Integer>> result) {
        if (index == nums.length) {
            result.add(new ArrayList<>(path));
            return;
        }

        // Choice 1: skip the current number.
        explore(nums, index + 1, path, result);

        // Choice 2: take the current number.
        path.add(nums[index]);
        explore(nums, index + 1, path, result);
        path.remove(path.size() - 1); // Undo so the next branch is clean.
    }
}`,
    },
    {
      label: 'Optimized',
      description: 'Prune invalid branches early with backtracking.',
      language: 'java',
      code: `import java.util.ArrayList;
import java.util.List;

public class CombinationSum {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, target, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] candidates, int remain, int start, List<Integer> path, List<List<Integer>> result) {
        if (remain == 0) {
            result.add(new ArrayList<>(path));
            return;
        }

        for (int i = start; i < candidates.length; i++) {
            if (candidates[i] > remain) {
                continue; // Prune: no need to explore numbers that are already too large.
            }

            path.add(candidates[i]);
            backtrack(candidates, remain - candidates[i], i, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,
    },
    {
      label: 'Brute Force',
      description: 'Enumerate every subset and filter later.',
      language: 'python',
      code: `def subsets_brute(nums):
    result = []

    def dfs(i, path):
        if i == len(nums):
            result.append(path[:])
            return

        dfs(i + 1, path)
        path.append(nums[i])
        dfs(i + 1, path)
        path.pop()

    dfs(0, [])
    return result`,
    },
    {
      label: 'Optimized',
      description: 'Use pruning so impossible branches stop early.',
      language: 'python',
      code: `def combination_sum(candidates, target):
    candidates.sort()
    result = []

    def backtrack(start, remain, path):
        if remain == 0:
            result.append(path[:])
            return

        for i in range(start, len(candidates)):
            if candidates[i] > remain:
                break  # Sorted order lets us stop immediately.

            path.append(candidates[i])
            backtrack(i, remain - candidates[i], path)
            path.pop()

    backtrack(0, target, [])
    return result`,
    },
  ],
}

const binarySearchTopic: Topic = {
  id: 'binary-search',
  title: 'Binary Search',
  subtitle: 'Cut the search space in half',
  summary:
    'Binary search is the cleanest way to search a sorted or monotonic space by discarding half the options each step.',
  complexity: {
    time: 'Brute force: O(n). Optimized: O(log n).',
    space: 'Iterative binary search uses O(1); recursive versions use O(log n) stack space.',
  },
  whenToUse: [
    'Sorted arrays, rotated arrays, and any answer space that is monotonic.',
    'Search for first/last occurrence, lower bound, or the smallest feasible value.',
  ],
  mistakes: [
    'Getting stuck in an infinite loop because the mid update does not move the bounds.',
    'Using the wrong boundary condition for first or last occurrence.',
    'Trying binary search on data that is not sorted or monotonic.',
  ],
  sections: [
    {
      title: 'Intuitive view',
      body:
        'Instead of checking every item, you ask one question that eliminates half the search space every time.',
    },
    {
      title: 'Technical view',
      body:
        'Binary search is really about maintaining an invariant over a sorted or monotonic space. The exact midpoint logic changes depending on whether you want any match, first match, or the minimum feasible answer.',
    },
  ],
  codeSamples: [
    {
      label: 'Brute Force',
      description: 'Scan linearly for the target.',
      language: 'java',
      code: `public class SearchBrute {
    public int search(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) {
                return i;
            }
        }
        return -1;
    }
}`,
    },
    {
      label: 'Optimized',
      description: 'Use binary search on a sorted array.',
      language: 'java',
      code: `public class SearchBinary {
    public int search(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2; // Avoid overflow and keep the midpoint stable.

            if (nums[mid] == target) {
                return mid;
            }

            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return -1;
    }
}`,
    },
    {
      label: 'Brute Force',
      description: 'Check each element until you find the target.',
      language: 'python',
      code: `def search_brute(nums, target):
    for i, value in enumerate(nums):
        if value == target:
            return i
    return -1`,
    },
    {
      label: 'Optimized',
      description: 'Binary search with a strict boundary invariant.',
      language: 'python',
      code: `def search(nums, target):
    left, right = 0, len(nums) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1`,
    },
  ],
}

const greedyTopic: Topic = {
  id: 'greedy',
  title: 'Greedy Algorithms',
  subtitle: 'Make the best local choice and prove it',
  summary:
    'Greedy algorithms make one locally best decision at a time, but only after you prove that local choices lead to a global optimum.',
  complexity: {
    time: 'Brute force: often exponential. Optimized: usually O(n log n) due to sorting, then O(n) scanning.',
    space: 'Usually O(1) or O(n) depending on the sorting implementation.',
  },
  whenToUse: [
    'Interval scheduling, minimizing removals, choosing earliest finishing events, and resource allocation.',
    'When a sorted order plus a stable rule seems to keep making the same “best next step.”',
  ],
  mistakes: [
    'Using greedy without proving the choice is safe.',
    'Sorting by the wrong key.',
    'Confusing “locally best” with “globally optimal” in problems that need DP instead.',
  ],
  sections: [
    {
      title: 'Intuitive view',
      body:
        'Greedy means you stop overthinking and make the best move right now, but only if you know that move cannot hurt the final answer.',
    },
    {
      title: 'Technical view',
      body:
        'The proof is the real algorithm. Once exchange arguments or cut properties show the local choice is safe, implementation is often simple.',
    },
  ],
  codeSamples: [
    {
      label: 'Brute Force',
      description: 'Try every subset of non-overlapping intervals.',
      language: 'java',
      code: `import java.util.Arrays;

public class IntervalScheduleBrute {
    public int maxNonOverlapping(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
        return dfs(intervals, 0, Integer.MIN_VALUE);
    }

    private int dfs(int[][] intervals, int index, int endTime) {
        if (index == intervals.length) {
            return 0;
        }

        int skip = dfs(intervals, index + 1, endTime);
        int take = 0;

        if (intervals[index][0] >= endTime) {
            take = 1 + dfs(intervals, index + 1, intervals[index][1]);
        }

        return Math.max(skip, take);
    }
}`,
    },
    {
      label: 'Optimized',
      description: 'Sort by end time and keep the earliest finishing interval.',
      language: 'java',
      code: `import java.util.Arrays;

public class IntervalScheduleGreedy {
    public int maxNonOverlapping(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));

        int count = 0;
        int endTime = Integer.MIN_VALUE;

        for (int[] interval : intervals) {
            if (interval[0] >= endTime) {
                count++;
                endTime = interval[1];
            }
        }

        return count;
    }
}`,
    },
    {
      label: 'Brute Force',
      description: 'Explore every interval subset recursively.',
      language: 'python',
      code: `def max_non_overlapping_brute(intervals):
    intervals.sort(key=lambda x: x[0])

    def dfs(i, end_time):
        if i == len(intervals):
            return 0

        skip = dfs(i + 1, end_time)
        take = 0
        if intervals[i][0] >= end_time:
            take = 1 + dfs(i + 1, intervals[i][1])

        return max(skip, take)

    return dfs(0, float("-inf"))`,
    },
    {
      label: 'Optimized',
      description: 'Pick the interval with the earliest finishing time first.',
      language: 'python',
      code: `def max_non_overlapping(intervals):
    intervals.sort(key=lambda x: x[1])
    count = 0
    end_time = float("-inf")

    for start, end in intervals:
        if start >= end_time:
            count += 1
            end_time = end

    return count`,
    },
  ],
}

const masteryTopic: Topic = {
  id: 'mastery',
  title: 'LeetCode / Hackerrank Mastery',
  subtitle: 'Pattern recognition, decision trees, and code templates',
  summary:
    'This section is the practical interview playbook: how to recognize patterns quickly and which algorithm family to try first.',
  complexity: {
    time: 'Use the cheatsheet to compare O(1), O(log n), O(n), O(n log n), O(n^2), and exponential growth.',
    space: 'Most interview questions reward you for reducing extra space from O(n) to O(1) when possible.',
  },
  whenToUse: [
    'When you are stuck and need a fast first guess.',
    'When you want a repeatable framework for solving new problems.',
  ],
  mistakes: [
    'Jumping to code before identifying the pattern.',
    'Ignoring constraints, which often decide between brute force and optimized solutions.',
  ],
  sections: [
    {
      title: 'Pattern recognition',
      body:
        'Read the problem for shape words: subarray, sorted, path, interval, component, choice, or monotonic. Those words are often enough to choose the right family of algorithms.',
    },
    {
      title: 'Decision tree',
      body:
        'If it asks for contiguous range -> think sliding window. If sorted or monotonic -> binary search. If nested structure -> stack or recursion. If all choices and pruning -> backtracking. If repeated subproblems -> DP. If local choice proves optimal -> greedy.',
    },
    {
      title: 'Template mindset',
      body:
        'Master the skeletons, not just the answers. The same loop shape can solve many problems once the invariant is correct.',
    },
  ],
  codeSamples: [
    {
      label: 'Core Template',
      description: 'Two-pointer template for arrays and sorted data.',
      language: 'java',
      code: `public class TwoPointerTemplate {
    public int example(int[] nums) {
        int left = 0;
        int right = nums.length - 1;

        while (left < right) {
            int sum = nums[left] + nums[right];

            if (sum == 0) {
                return left;
            }

            if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }

        return -1;
    }
}`,
    },
    {
      label: 'Core Template',
      description: 'Binary search template for any monotonic space.',
      language: 'python',
      code: `def binary_search_template(arr, target):
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1`,
    },
    {
      label: 'Core Template',
      description: 'Backtracking template with choose-explore-unchoose.',
      language: 'java',
      code: `import java.util.ArrayList;
import java.util.List;

public class BacktrackingTemplate {
    public List<List<Integer>> solve(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        dfs(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void dfs(int[] nums, int index, List<Integer> path, List<List<Integer>> result) {
        if (index == nums.length) {
            result.add(new ArrayList<>(path));
            return;
        }

        // Choose
        path.add(nums[index]);
        dfs(nums, index + 1, path, result);

        // Unchoose
        path.remove(path.size() - 1);

        // Skip
        dfs(nums, index + 1, path, result);
    }
}`,
    },
    {
      label: 'Core Template',
      description: 'Dynamic programming template with memoization.',
      language: 'python',
      code: `def dp_template(n, memo=None):
    if memo is None:
        memo = {}

    if n in memo:
        return memo[n]

    if n <= 1:
        return n

    memo[n] = dp_template(n - 1, memo) + dp_template(n - 2, memo)
    return memo[n]`,
    },
  ],
}

export const topics: Topic[] = [
  arraysTopic,
  linkedListTopic,
  stacksQueuesTopic,
  treesTopic,
  graphsTopic,
  dpTopic,
  recursionTopic,
  binarySearchTopic,
  greedyTopic,
  masteryTopic,
]
