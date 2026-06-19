module.exports = {
"merge-sorted-array": `// O(m+n) — fill from the back
function merge(nums1, m, nums2, n) {
  let i = m - 1, j = n - 1, k = m + n - 1;
  while (j >= 0) nums1[k--] = (i >= 0 && nums1[i] > nums2[j]) ? nums1[i--] : nums2[j--];
}`,

"merge-two-sorted-lists": `// O(m+n) — splice nodes into a dummy list
function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (list1 && list2) {
    if (list1.val <= list2.val) { tail.next = list1; list1 = list1.next; }
    else { tail.next = list2; list2 = list2.next; }
    tail = tail.next;
  }
  tail.next = list1 || list2;
  return dummy.next;
}`,

"middle-of-the-linked-list": `// O(n) — slow/fast pointers
function middleNode(head) {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  return slow;
}`,

"min-stack": `// O(1) per op — track min alongside each value
class MinStack {
  constructor() { this.stack = []; }
  push(val) {
    const min = this.stack.length ? Math.min(val, this.stack[this.stack.length - 1][1]) : val;
    this.stack.push([val, min]);
  }
  pop() { this.stack.pop(); }
  top() { return this.stack[this.stack.length - 1][0]; }
  getMin() { return this.stack[this.stack.length - 1][1]; }
}`,

"minimum-size-subarray-sum": `// O(n) — sliding window
function minSubArrayLen(target, nums) {
  let left = 0, sum = 0, res = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      res = Math.min(res, right - left + 1);
      sum -= nums[left++];
    }
  }
  return res === Infinity ? 0 : res;
}`,

"minimum-window-substring": `// O(m+n) — sliding window with need counts
function minWindow(s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let required = need.size, formed = 0, left = 0;
  let best = [Infinity, 0, 0];
  const window = new Map();
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    window.set(c, (window.get(c) || 0) + 1);
    if (need.has(c) && window.get(c) === need.get(c)) formed++;
    while (formed === required) {
      if (right - left + 1 < best[0]) best = [right - left + 1, left, right];
      const lc = s[left];
      window.set(lc, window.get(lc) - 1);
      if (need.has(lc) && window.get(lc) < need.get(lc)) formed--;
      left++;
    }
  }
  return best[0] === Infinity ? "" : s.slice(best[1], best[2] + 1);
}`,

"missing-number": `// O(n) — XOR indices and values
function missingNumber(nums) {
  let res = nums.length;
  for (let i = 0; i < nums.length; i++) res ^= i ^ nums[i];
  return res;
}`,

"move-zeroes": `// O(n) — two pointers, swap non-zeros forward
function moveZeroes(nums) {
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) { [nums[i], nums[j]] = [nums[j], nums[i]]; j++; }
  }
}`,

"n-queens": `// O(n!) — backtracking with column/diagonal sets
function solveNQueens(n) {
  const res = [], cols = new Set(), diag1 = new Set(), diag2 = new Set();
  const board = Array.from({ length: n }, () => ".".repeat(n));
  function place(r, c, ch) {
    board[r] = board[r].slice(0, c) + ch + board[r].slice(c + 1);
  }
  function backtrack(r) {
    if (r === n) { res.push([...board]); return; }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || diag1.has(r - c) || diag2.has(r + c)) continue;
      cols.add(c); diag1.add(r - c); diag2.add(r + c); place(r, c, "Q");
      backtrack(r + 1);
      cols.delete(c); diag1.delete(r - c); diag2.delete(r + c); place(r, c, ".");
    }
  }
  backtrack(0);
  return res;
}`,

"network-delay-time": `// O(E log V) — Dijkstra from source k
function networkDelayTime(times, n, k) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) graph[u].push([v, w]);
  const dist = new Array(n + 1).fill(Infinity);
  dist[k] = 0;
  const pq = [[0, k]];
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }
    }
  }
  let max = 0;
  for (let i = 1; i <= n; i++) {
    if (dist[i] === Infinity) return -1;
    max = Math.max(max, dist[i]);
  }
  return max;
}`,

"next-greater-element-i": `// O(n+m) — monotonic stack maps each value to next greater
function nextGreaterElement(nums1, nums2) {
  const map = new Map(), stack = [];
  for (const num of nums2) {
    while (stack.length && stack[stack.length - 1] < num) map.set(stack.pop(), num);
    stack.push(num);
  }
  return nums1.map(n => map.has(n) ? map.get(n) : -1);
}`,

"next-greater-element-ii": `// O(n) — monotonic stack over circular array
function nextGreaterElements(nums) {
  const n = nums.length, res = new Array(n).fill(-1), stack = [];
  for (let i = 0; i < 2 * n; i++) {
    const num = nums[i % n];
    while (stack.length && nums[stack[stack.length - 1]] < num) res[stack.pop()] = num;
    if (i < n) stack.push(i);
  }
  return res;
}`,

"next-permutation": `// O(n) — find pivot, swap, reverse suffix
function nextPermutation(nums) {
  let i = nums.length - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;
  if (i >= 0) {
    let j = nums.length - 1;
    while (nums[j] <= nums[i]) j--;
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  let l = i + 1, r = nums.length - 1;
  while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; }
}`,

"number-of-connected-components-in-an-undirected-graph": `// O(E·α(n)) — union-find
function countComponents(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  let count = n;
  for (const [a, b] of edges) {
    const ra = find(a), rb = find(b);
    if (ra !== rb) { parent[ra] = rb; count--; }
  }
  return count;
}`,

"number-of-islands": `// O(m·n) — DFS flood fill
function numIslands(grid) {
  const rows = grid.length, cols = grid[0].length;
  let count = 0;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== "1") return;
    grid[r][c] = "0";
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  }
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (grid[r][c] === "1") { count++; dfs(r, c); }
  return count;
}`,

"number-of-provinces": `// O(n²) — DFS over adjacency matrix
function findCircleNum(isConnected) {
  const n = isConnected.length, visited = new Array(n).fill(false);
  let count = 0;
  function dfs(i) {
    visited[i] = true;
    for (let j = 0; j < n; j++)
      if (isConnected[i][j] === 1 && !visited[j]) dfs(j);
  }
  for (let i = 0; i < n; i++)
    if (!visited[i]) { count++; dfs(i); }
  return count;
}`,

"pacific-atlantic-water-flow": `// O(m·n) — DFS from both oceans inward
function pacificAtlantic(heights) {
  const rows = heights.length, cols = heights[0].length;
  const pac = Array.from({ length: rows }, () => new Array(cols).fill(false));
  const atl = Array.from({ length: rows }, () => new Array(cols).fill(false));
  function dfs(r, c, visited, prev) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || visited[r][c] || heights[r][c] < prev) return;
    visited[r][c] = true;
    dfs(r + 1, c, visited, heights[r][c]); dfs(r - 1, c, visited, heights[r][c]);
    dfs(r, c + 1, visited, heights[r][c]); dfs(r, c - 1, visited, heights[r][c]);
  }
  for (let r = 0; r < rows; r++) { dfs(r, 0, pac, -Infinity); dfs(r, cols - 1, atl, -Infinity); }
  for (let c = 0; c < cols; c++) { dfs(0, c, pac, -Infinity); dfs(rows - 1, c, atl, -Infinity); }
  const res = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (pac[r][c] && atl[r][c]) res.push([r, c]);
  return res;
}`,

"palindrome-linked-list": `// O(n) — reverse second half and compare
function isPalindrome(head) {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  let prev = null;
  while (slow) { const nxt = slow.next; slow.next = prev; prev = slow; slow = nxt; }
  let left = head, right = prev;
  while (right) {
    if (left.val !== right.val) return false;
    left = left.next; right = right.next;
  }
  return true;
}`,

"palindrome-partitioning": `// O(n·2^n) — backtracking with palindrome check
function partition(s) {
  const res = [], path = [];
  function isPal(l, r) {
    while (l < r) { if (s[l] !== s[r]) return false; l++; r--; }
    return true;
  }
  function backtrack(start) {
    if (start === s.length) { res.push([...path]); return; }
    for (let end = start; end < s.length; end++) {
      if (isPal(start, end)) {
        path.push(s.slice(start, end + 1));
        backtrack(end + 1);
        path.pop();
      }
    }
  }
  backtrack(0);
  return res;
}`,

"partition-equal-subset-sum": `// O(n·sum) — subset-sum DP
function canPartition(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false;
  const target = total / 2;
  const dp = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums)
    for (let j = target; j >= num; j--)
      if (dp[j - num]) dp[j] = true;
  return dp[target];
}`,

"partition-labels": `// O(n) — track last index of each char
function partitionLabels(s) {
  const last = {};
  for (let i = 0; i < s.length; i++) last[s[i]] = i;
  const res = [];
  let start = 0, end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last[s[i]]);
    if (i === end) { res.push(end - start + 1); start = i + 1; }
  }
  return res;
}`,

"pascals-triangle": `// O(n²) — build each row from the previous
function generate(numRows) {
  const res = [];
  for (let i = 0; i < numRows; i++) {
    const row = new Array(i + 1).fill(1);
    for (let j = 1; j < i; j++) row[j] = res[i - 1][j - 1] + res[i - 1][j];
    res.push(row);
  }
  return res;
}`,

"path-sum": `// O(n) — DFS tracking remaining sum
function hasPathSum(root, targetSum) {
  if (!root) return false;
  if (!root.left && !root.right) return targetSum === root.val;
  return hasPathSum(root.left, targetSum - root.val) || hasPathSum(root.right, targetSum - root.val);
}`,

"permutation-in-string": `// O(n) — sliding window of fixed length comparing counts
function checkInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const need = new Array(26).fill(0), win = new Array(26).fill(0);
  const a = "a".charCodeAt(0);
  for (let i = 0; i < s1.length; i++) {
    need[s1.charCodeAt(i) - a]++;
    win[s2.charCodeAt(i) - a]++;
  }
  const match = () => need.every((v, i) => v === win[i]);
  if (match()) return true;
  for (let i = s1.length; i < s2.length; i++) {
    win[s2.charCodeAt(i) - a]++;
    win[s2.charCodeAt(i - s1.length) - a]--;
    if (match()) return true;
  }
  return false;
}`,

"permutations": `// O(n·n!) — backtracking
function permute(nums) {
  const res = [], used = new Array(nums.length).fill(false), path = [];
  function backtrack() {
    if (path.length === nums.length) { res.push([...path]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true; path.push(nums[i]);
      backtrack();
      path.pop(); used[i] = false;
    }
  }
  backtrack();
  return res;
}`,

"permutations-ii": `// O(n·n!) — backtracking with dedup on sorted array
function permuteUnique(nums) {
  nums.sort((a, b) => a - b);
  const res = [], used = new Array(nums.length).fill(false), path = [];
  function backtrack() {
    if (path.length === nums.length) { res.push([...path]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i] || (i > 0 && nums[i] === nums[i - 1] && !used[i - 1])) continue;
      used[i] = true; path.push(nums[i]);
      backtrack();
      path.pop(); used[i] = false;
    }
  }
  backtrack();
  return res;
}`,

"plus-one": `// O(n) — add carry from the back
function plusOne(digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) { digits[i]++; return digits; }
    digits[i] = 0;
  }
  return [1, ...digits];
}`,

"power-of-two": `// O(1) — only one bit set
function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}`,

"powx-n": `// O(log n) — fast exponentiation
function myPow(x, n) {
  if (n < 0) { x = 1 / x; n = -n; }
  let result = 1;
  while (n > 0) {
    if (n & 1) result *= x;
    x *= x;
    n = Math.floor(n / 2);
  }
  return result;
}`,

"product-of-array-except-self": `// O(n) — prefix and suffix products
function productExceptSelf(nums) {
  const n = nums.length, res = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }
  return res;
}`,

"ransom-note": `// O(n+m) — count letters in magazine
function canConstruct(ransomNote, magazine) {
  const counts = {};
  for (const c of magazine) counts[c] = (counts[c] || 0) + 1;
  for (const c of ransomNote) {
    if (!counts[c]) return false;
    counts[c]--;
  }
  return true;
}`,

"redundant-connection": `// O(n·α(n)) — union-find, return edge that closes a cycle
function findRedundantConnection(edges) {
  const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  for (const [a, b] of edges) {
    const ra = find(a), rb = find(b);
    if (ra === rb) return [a, b];
    parent[ra] = rb;
  }
  return [];
}`,

"remove-duplicates-from-sorted-array": `// O(n) — two pointers
function removeDuplicates(nums) {
  if (nums.length === 0) return 0;
  let k = 1;
  for (let i = 1; i < nums.length; i++)
    if (nums[i] !== nums[i - 1]) nums[k++] = nums[i];
  return k;
}`,

"remove-duplicates-from-sorted-list": `// O(n) — skip equal neighbors
function deleteDuplicates(head) {
  let cur = head;
  while (cur && cur.next) {
    if (cur.val === cur.next.val) cur.next = cur.next.next;
    else cur = cur.next;
  }
  return head;
}`,

"remove-k-digits": `// O(n) — monotonic stack to keep smallest number
function removeKdigits(num, k) {
  const stack = [];
  for (const d of num) {
    while (k > 0 && stack.length && stack[stack.length - 1] > d) { stack.pop(); k--; }
    stack.push(d);
  }
  while (k-- > 0) stack.pop();
  const res = stack.join("").replace(/^0+/, "");
  return res === "" ? "0" : res;
}`,

"remove-nth-node-from-end-of-list": `// O(n) — two pointers gap of n
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let fast = dummy, slow = dummy;
  for (let i = 0; i < n; i++) fast = fast.next;
  while (fast.next) { fast = fast.next; slow = slow.next; }
  slow.next = slow.next.next;
  return dummy.next;
}`,

"reorder-list": `// O(n) — find middle, reverse second half, merge
function reorderList(head) {
  if (!head || !head.next) return;
  let slow = head, fast = head;
  while (fast.next && fast.next.next) { slow = slow.next; fast = fast.next.next; }
  let second = slow.next;
  slow.next = null;
  let prev = null;
  while (second) { const nxt = second.next; second.next = prev; prev = second; second = nxt; }
  let first = head;
  while (prev) {
    const n1 = first.next, n2 = prev.next;
    first.next = prev; prev.next = n1;
    first = n1; prev = n2;
  }
}`,

"reverse-linked-list": `// O(n) — iterative pointer reversal
function reverseList(head) {
  let prev = null;
  while (head) { const nxt = head.next; head.next = prev; prev = head; head = nxt; }
  return prev;
}`,

"reverse-nodes-in-k-group": `// O(n) — reverse each group of k nodes
function reverseKGroup(head, k) {
  let node = head;
  for (let i = 0; i < k; i++) {
    if (!node) return head;
    node = node.next;
  }
  let prev = reverseKGroup(node, k);
  let cur = head;
  for (let i = 0; i < k; i++) {
    const nxt = cur.next;
    cur.next = prev;
    prev = cur;
    cur = nxt;
  }
  return prev;
}`,

"reverse-string": `// O(n) — two pointers in place
function reverseString(s) {
  let l = 0, r = s.length - 1;
  while (l < r) { [s[l], s[r]] = [s[r], s[l]]; l++; r--; }
}`,

"reverse-words-in-a-string": `// O(n) — split, filter, reverse, join
function reverseWords(s) {
  return s.trim().split(/\\s+/).reverse().join(" ");
}`,

"roman-to-integer": `// O(n) — subtract when a smaller numeral precedes a larger
function romanToInt(s) {
  const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    if (i + 1 < s.length && map[s[i]] < map[s[i + 1]]) total -= map[s[i]];
    else total += map[s[i]];
  }
  return total;
}`,

"rotate-array": `// O(n) — reverse whole then both halves
function rotate(nums, k) {
  const n = nums.length;
  k %= n;
  function reverse(l, r) { while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; } }
  reverse(0, n - 1); reverse(0, k - 1); reverse(k, n - 1);
}`
};
