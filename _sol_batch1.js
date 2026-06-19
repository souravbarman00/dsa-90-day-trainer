module.exports = {
"3sum": `// O(n^2) time, O(1) extra — sort then two-pointer
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let lo = i + 1, hi = nums.length - 1;
    while (lo < hi) {
      const sum = nums[i] + nums[lo] + nums[hi];
      if (sum < 0) lo++;
      else if (sum > 0) hi--;
      else {
        res.push([nums[i], nums[lo], nums[hi]]);
        while (lo < hi && nums[lo] === nums[lo + 1]) lo++;
        while (lo < hi && nums[hi] === nums[hi - 1]) hi--;
        lo++; hi--;
      }
    }
  }
  return res;
}`,
"4sum": `// O(n^3) time — sort then nested two-pointer
function fourSum(nums, target) {
  nums.sort((a, b) => a - b);
  const res = [], n = nums.length;
  for (let i = 0; i < n - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    for (let j = i + 1; j < n - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue;
      let lo = j + 1, hi = n - 1;
      while (lo < hi) {
        const sum = nums[i] + nums[j] + nums[lo] + nums[hi];
        if (sum < target) lo++;
        else if (sum > target) hi--;
        else {
          res.push([nums[i], nums[j], nums[lo], nums[hi]]);
          while (lo < hi && nums[lo] === nums[lo + 1]) lo++;
          while (lo < hi && nums[hi] === nums[hi - 1]) hi--;
          lo++; hi--;
        }
      }
    }
  }
  return res;
}`,
"add-two-numbers": `// O(max(m,n)) time — ListNode given; carry-propagating digit add
function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0);
  let cur = dummy, carry = 0;
  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;
    carry = Math.floor(sum / 10);
    cur.next = new ListNode(sum % 10);
    cur = cur.next;
    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }
  return dummy.next;
}`,
"asteroid-collision": `// O(n) time — stack of surviving asteroids
function asteroidCollision(asteroids) {
  const stack = [];
  for (const a of asteroids) {
    let alive = true;
    while (alive && a < 0 && stack.length > 0 && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1];
      if (top < -a) stack.pop();
      else if (top === -a) { stack.pop(); alive = false; }
      else alive = false;
    }
    if (alive) stack.push(a);
  }
  return stack;
}`,
"balanced-binary-tree": `// O(n) time — TreeNode given; height with -1 sentinel for imbalance
function isBalanced(root) {
  function height(node) {
    if (!node) return 0;
    const l = height(node.left);
    if (l === -1) return -1;
    const r = height(node.right);
    if (r === -1) return -1;
    if (Math.abs(l - r) > 1) return -1;
    return Math.max(l, r) + 1;
  }
  return height(root) !== -1;
}`,
"best-time-to-buy-and-sell-stock": `// O(n) time — track min price and best profit
function maxProfit(prices) {
  let minPrice = Infinity, profit = 0;
  for (const p of prices) {
    if (p < minPrice) minPrice = p;
    else if (p - minPrice > profit) profit = p - minPrice;
  }
  return profit;
}`,
"best-time-to-buy-and-sell-stock-with-cooldown": `// O(n) time — DP states: hold, sold, rest
function maxProfit(prices) {
  let hold = -Infinity, sold = 0, rest = 0;
  for (const p of prices) {
    const prevSold = sold;
    sold = hold + p;
    hold = Math.max(hold, rest - p);
    rest = Math.max(rest, prevSold);
  }
  return Math.max(sold, rest);
}`,
"binary-search": `// O(log n) time — classic binary search
function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
"binary-tree-inorder-traversal": `// O(n) time — TreeNode given; iterative stack inorder
function inorderTraversal(root) {
  const res = [], stack = [];
  let cur = root;
  while (cur || stack.length) {
    while (cur) { stack.push(cur); cur = cur.left; }
    cur = stack.pop();
    res.push(cur.val);
    cur = cur.right;
  }
  return res;
}`,
"binary-tree-level-order-traversal": `// O(n) time — TreeNode given; BFS by level
function levelOrder(root) {
  const res = [];
  if (!root) return res;
  let queue = [root];
  while (queue.length) {
    const level = [], next = [];
    for (const node of queue) {
      level.push(node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    res.push(level);
    queue = next;
  }
  return res;
}`,
"binary-tree-maximum-path-sum": `// O(n) time — TreeNode given; track global max, return best downward gain
function maxPathSum(root) {
  let max = -Infinity;
  function gain(node) {
    if (!node) return 0;
    const l = Math.max(gain(node.left), 0);
    const r = Math.max(gain(node.right), 0);
    max = Math.max(max, node.val + l + r);
    return node.val + Math.max(l, r);
  }
  gain(root);
  return max;
}`,
"binary-tree-right-side-view": `// O(n) time — TreeNode given; BFS take last of each level
function rightSideView(root) {
  const res = [];
  if (!root) return res;
  let queue = [root];
  while (queue.length) {
    const next = [];
    for (let i = 0; i < queue.length; i++) {
      const node = queue[i];
      if (i === queue.length - 1) res.push(node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    queue = next;
  }
  return res;
}`,
"capacity-to-ship-packages-within-d-days": `// O(n log(sum)) time — binary search on capacity
function shipWithinDays(weights, days) {
  let lo = Math.max(...weights), hi = weights.reduce((a, b) => a + b, 0);
  const needed = (cap) => {
    let d = 1, cur = 0;
    for (const w of weights) {
      if (cur + w > cap) { d++; cur = 0; }
      cur += w;
    }
    return d;
  };
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (needed(mid) <= days) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
"cheapest-flights-within-k-stops": `// O(k*E) time — Bellman-Ford limited to k+1 edges
function findCheapestPrice(n, flights, src, dst, k) {
  let dist = new Array(n).fill(Infinity);
  dist[src] = 0;
  for (let i = 0; i <= k; i++) {
    const next = dist.slice();
    for (const [u, v, w] of flights) {
      if (dist[u] !== Infinity && dist[u] + w < next[v]) next[v] = dist[u] + w;
    }
    dist = next;
  }
  return dist[dst] === Infinity ? -1 : dist[dst];
}`,
"climbing-stairs": `// O(n) time, O(1) space — Fibonacci DP
function climbStairs(n) {
  let a = 1, b = 1;
  for (let i = 2; i <= n; i++) { const c = a + b; a = b; b = c; }
  return b;
}`,
"clone-graph": `// O(V+E) time — DFS with visited map; Node given
function cloneGraph(node) {
  if (!node) return null;
  const map = new Map();
  function dfs(n) {
    if (map.has(n)) return map.get(n);
    const copy = new Node(n.val);
    map.set(n, copy);
    for (const nb of n.neighbors) copy.neighbors.push(dfs(nb));
    return copy;
  }
  return dfs(node);
}`,
"coin-change": `// O(amount*coins) time — bottom-up DP
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const c of coins) {
      if (c <= i) dp[i] = Math.min(dp[i], dp[i - c] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
"combination-sum": `// O(exponential) time — backtracking with reuse
function combinationSum(candidates, target) {
  const res = [];
  function backtrack(start, remain, path) {
    if (remain === 0) { res.push(path.slice()); return; }
    if (remain < 0) return;
    for (let i = start; i < candidates.length; i++) {
      path.push(candidates[i]);
      backtrack(i, remain - candidates[i], path);
      path.pop();
    }
  }
  backtrack(0, target, []);
  return res;
}`,
"combination-sum-ii": `// O(2^n) time — sort, backtrack, skip duplicates, no reuse
function combinationSum2(candidates, target) {
  candidates.sort((a, b) => a - b);
  const res = [];
  function backtrack(start, remain, path) {
    if (remain === 0) { res.push(path.slice()); return; }
    for (let i = start; i < candidates.length; i++) {
      if (i > start && candidates[i] === candidates[i - 1]) continue;
      if (candidates[i] > remain) break;
      path.push(candidates[i]);
      backtrack(i + 1, remain - candidates[i], path);
      path.pop();
    }
  }
  backtrack(0, target, []);
  return res;
}`,
"construct-binary-tree-from-preorder-and-inorder-traversal": `// O(n) time — TreeNode given; index map + preorder pointer
function buildTree(preorder, inorder) {
  const idx = new Map();
  inorder.forEach((v, i) => idx.set(v, i));
  let pre = 0;
  function build(lo, hi) {
    if (lo > hi) return null;
    const rootVal = preorder[pre++];
    const node = new TreeNode(rootVal);
    const mid = idx.get(rootVal);
    node.left = build(lo, mid - 1);
    node.right = build(mid + 1, hi);
    return node;
  }
  return build(0, inorder.length - 1);
}`,
"container-with-most-water": `// O(n) time — two pointers, move shorter side
function maxArea(height) {
  let lo = 0, hi = height.length - 1, max = 0;
  while (lo < hi) {
    const area = Math.min(height[lo], height[hi]) * (hi - lo);
    if (area > max) max = area;
    if (height[lo] < height[hi]) lo++;
    else hi--;
  }
  return max;
}`,
"contains-duplicate": `// O(n) time — set membership
function containsDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}`,
"convert-sorted-array-to-binary-search-tree": `// O(n) time — TreeNode given; pick middle as root recursively
function sortedArrayToBST(nums) {
  function build(lo, hi) {
    if (lo > hi) return null;
    const mid = (lo + hi) >> 1;
    const node = new TreeNode(nums[mid]);
    node.left = build(lo, mid - 1);
    node.right = build(mid + 1, hi);
    return node;
  }
  return build(0, nums.length - 1);
}`,
"copy-list-with-random-pointer": `// O(n) time — Node given; map original->copy then wire pointers
function copyRandomList(head) {
  if (!head) return null;
  const map = new Map();
  let cur = head;
  while (cur) { map.set(cur, new Node(cur.val)); cur = cur.next; }
  cur = head;
  while (cur) {
    const copy = map.get(cur);
    copy.next = cur.next ? map.get(cur.next) : null;
    copy.random = cur.random ? map.get(cur.random) : null;
    cur = cur.next;
  }
  return map.get(head);
}`,
"count-primes": `// O(n log log n) time — Sieve of Eratosthenes
function countPrimes(n) {
  if (n < 2) return 0;
  const sieve = new Array(n).fill(true);
  sieve[0] = sieve[1] = false;
  for (let i = 2; i * i < n; i++) {
    if (sieve[i]) {
      for (let j = i * i; j < n; j += i) sieve[j] = false;
    }
  }
  return sieve.reduce((c, v) => c + (v ? 1 : 0), 0);
}`,
"course-schedule": `// O(V+E) time — Kahn's topological sort cycle detection
function canFinish(numCourses, prerequisites) {
  const indeg = new Array(numCourses).fill(0);
  const adj = Array.from({ length: numCourses }, () => []);
  for (const [a, b] of prerequisites) { adj[b].push(a); indeg[a]++; }
  const queue = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) queue.push(i);
  let done = 0;
  while (queue.length) {
    const c = queue.shift();
    done++;
    for (const nb of adj[c]) if (--indeg[nb] === 0) queue.push(nb);
  }
  return done === numCourses;
}`,
"course-schedule-ii": `// O(V+E) time — Kahn's topological sort order
function findOrder(numCourses, prerequisites) {
  const indeg = new Array(numCourses).fill(0);
  const adj = Array.from({ length: numCourses }, () => []);
  for (const [a, b] of prerequisites) { adj[b].push(a); indeg[a]++; }
  const queue = [], order = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) queue.push(i);
  while (queue.length) {
    const c = queue.shift();
    order.push(c);
    for (const nb of adj[c]) if (--indeg[nb] === 0) queue.push(nb);
  }
  return order.length === numCourses ? order : [];
}`,
"daily-temperatures": `// O(n) time — monotonic decreasing stack of indices
function dailyTemperatures(temperatures) {
  const res = new Array(temperatures.length).fill(0);
  const stack = [];
  for (let i = 0; i < temperatures.length; i++) {
    while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const j = stack.pop();
      res[j] = i - j;
    }
    stack.push(i);
  }
  return res;
}`,
"decode-string": `// O(n) time — stacks for counts and strings
function decodeString(s) {
  const numStack = [], strStack = [];
  let cur = "", num = 0;
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") num = num * 10 + Number(ch);
    else if (ch === "[") { numStack.push(num); strStack.push(cur); num = 0; cur = ""; }
    else if (ch === "]") { cur = strStack.pop() + cur.repeat(numStack.pop()); }
    else cur += ch;
  }
  return cur;
}`,
"diameter-of-binary-tree": `// O(n) time — TreeNode given; track max via depth recursion
function diameterOfBinaryTree(root) {
  let max = 0;
  function depth(node) {
    if (!node) return 0;
    const l = depth(node.left);
    const r = depth(node.right);
    max = Math.max(max, l + r);
    return Math.max(l, r) + 1;
  }
  depth(root);
  return max;
}`,
"edit-distance": `// O(m*n) time — Levenshtein DP table
function minDistance(word1, word2) {
  const m = word1.length, n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) dp[i][j] = dp[i - 1][j - 1];
      else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}`,
"evaluate-reverse-polish-notation": `// O(n) time — operand stack
function evalRPN(tokens) {
  const stack = [];
  const ops = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => Math.trunc(a / b),
  };
  for (const t of tokens) {
    if (t in ops) {
      const b = stack.pop(), a = stack.pop();
      stack.push(ops[t](a, b));
    } else stack.push(Number(t));
  }
  return stack[0];
}`,
"fibonacci-number": `// O(n) time, O(1) space — iterative
function fib(n) {
  if (n < 2) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) { const c = a + b; a = b; b = c; }
  return b;
}`,
"find-all-anagrams-in-a-string": `// O(n) time — sliding window frequency match
function findAnagrams(s, p) {
  const res = [];
  if (s.length < p.length) return res;
  const need = new Array(26).fill(0), win = new Array(26).fill(0);
  const A = "a".charCodeAt(0);
  for (const c of p) need[c.charCodeAt(0) - A]++;
  for (let i = 0; i < s.length; i++) {
    win[s.charCodeAt(i) - A]++;
    if (i >= p.length) win[s.charCodeAt(i - p.length) - A]--;
    if (i >= p.length - 1 && need.every((v, k) => v === win[k])) res.push(i - p.length + 1);
  }
  return res;
}`,
"find-all-numbers-disappeared-in-an-array": `// O(n) time, O(1) extra — index marking by negation
function findDisappearedNumbers(nums) {
  for (const n of nums) {
    const idx = Math.abs(n) - 1;
    if (nums[idx] > 0) nums[idx] = -nums[idx];
  }
  const res = [];
  for (let i = 0; i < nums.length; i++) if (nums[i] > 0) res.push(i + 1);
  return res;
}`,
"find-first-and-last-position-of-element-in-sorted-array": `// O(log n) time — two binary searches for bounds
function searchRange(nums, target) {
  const bound = (left) => {
    let lo = 0, hi = nums.length - 1, res = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (nums[mid] === target) { res = mid; if (left) hi = mid - 1; else lo = mid + 1; }
      else if (nums[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
    return res;
  };
  return [bound(true), bound(false)];
}`,
"find-median-from-data-stream": `// O(log n) add, O(1) find — two heaps (simulated, kept balanced)
class MedianFinder {
  constructor() { this.lo = []; this.hi = []; }
  _pushHeap(heap, val, cmp) {
    heap.push(val); let i = heap.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (cmp(heap[i], heap[p])) { [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } else break; }
  }
  _popHeap(heap, cmp) {
    const top = heap[0], last = heap.pop();
    if (heap.length) { heap[0] = last; let i = 0;
      while (true) { let s = i, l = 2*i+1, r = 2*i+2;
        if (l < heap.length && cmp(heap[l], heap[s])) s = l;
        if (r < heap.length && cmp(heap[r], heap[s])) s = r;
        if (s === i) break; [heap[i], heap[s]] = [heap[s], heap[i]]; i = s; } }
    return top;
  }
  addNum(num) {
    const maxCmp = (a, b) => a > b, minCmp = (a, b) => a < b;
    this._pushHeap(this.lo, num, maxCmp);
    this._pushHeap(this.hi, this._popHeap(this.lo, maxCmp), minCmp);
    if (this.hi.length > this.lo.length) this._pushHeap(this.lo, this._popHeap(this.hi, minCmp), maxCmp);
  }
  findMedian() {
    if (this.lo.length > this.hi.length) return this.lo[0];
    return (this.lo[0] + this.hi[0]) / 2;
  }
}`,
"find-minimum-in-rotated-sorted-array": `// O(log n) time — binary search on rotation
function findMin(nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return nums[lo];
}`,
"find-peak-element": `// O(log n) time — binary search toward higher neighbor
function findPeakElement(nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] < nums[mid + 1]) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
"find-the-duplicate-number": `// O(n) time, O(1) space — Floyd cycle detection
function findDuplicate(nums) {
  let slow = nums[0], fast = nums[0];
  do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow !== fast);
  slow = nums[0];
  while (slow !== fast) { slow = nums[slow]; fast = nums[fast]; }
  return slow;
}`,
"first-bad-version": `// O(log n) time — isBadVersion given; binary search boundary
function solution(isBadVersion) {
  return function (n) {
    let lo = 1, hi = n;
    while (lo < hi) {
      const mid = lo + ((hi - lo) >> 1);
      if (isBadVersion(mid)) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  };
}`,
"first-unique-character-in-a-string": `// O(n) time — frequency count then scan
function firstUniqChar(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] || 0) + 1;
  for (let i = 0; i < s.length; i++) if (count[s[i]] === 1) return i;
  return -1;
}`,
"fizz-buzz": `// O(n) time — modulo checks
function fizzBuzz(n) {
  const res = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) res.push("FizzBuzz");
    else if (i % 3 === 0) res.push("Fizz");
    else if (i % 5 === 0) res.push("Buzz");
    else res.push(String(i));
  }
  return res;
}`,
"flood-fill": `// O(n*m) time — DFS replacing connected same-color region
function floodFill(image, sr, sc, color) {
  const start = image[sr][sc];
  if (start === color) return image;
  const rows = image.length, cols = image[0].length;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || image[r][c] !== start) return;
    image[r][c] = color;
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  }
  dfs(sr, sc);
  return image;
}`
};
