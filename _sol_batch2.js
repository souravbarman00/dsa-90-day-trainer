module.exports = {
"gas-station": `// O(n) time, O(1) space — greedy single pass
function canCompleteCircuit(gas, cost) {
  let total = 0, tank = 0, start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    total += diff;
    tank += diff;
    if (tank < 0) { start = i + 1; tank = 0; }
  }
  return total >= 0 ? start : -1;
}`,

"generate-parentheses": `// O(4^n / sqrt(n)) — backtracking over valid sequences
function generateParenthesis(n) {
  const res = [];
  function backtrack(cur, open, close) {
    if (cur.length === 2 * n) { res.push(cur); return; }
    if (open < n) backtrack(cur + '(', open + 1, close);
    if (close < open) backtrack(cur + ')', open, close + 1);
  }
  backtrack('', 0, 0);
  return res;
}`,

"group-anagrams": `// O(n*k log k) — group by sorted-key
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return [...map.values()];
}`,

"happy-number": `// O(log n) per step — cycle detection with a set
function isHappy(n) {
  const seen = new Set();
  while (n !== 1 && !seen.has(n)) {
    seen.add(n);
    n = String(n).split('').reduce((a, d) => a + d * d, 0);
  }
  return n === 1;
}`,

"house-robber": `// O(n) time, O(1) space — DP with two rolling vars
function rob(nums) {
  let prev = 0, cur = 0;
  for (const n of nums) {
    const next = Math.max(cur, prev + n);
    prev = cur;
    cur = next;
  }
  return cur;
}`,

"house-robber-ii": `// O(n) — rob linear range twice (skip first or last)
function rob(nums) {
  if (nums.length === 1) return nums[0];
  const robLine = (arr) => {
    let prev = 0, cur = 0;
    for (const n of arr) {
      const next = Math.max(cur, prev + n);
      prev = cur; cur = next;
    }
    return cur;
  };
  return Math.max(robLine(nums.slice(1)), robLine(nums.slice(0, -1)));
}`,

"implement-queue-using-stacks": `// O(1) amortized per op — two stacks
var MyQueue = function() {
  this.inStack = [];
  this.outStack = [];
};
MyQueue.prototype.push = function(x) {
  this.inStack.push(x);
};
MyQueue.prototype.transfer = function() {
  if (this.outStack.length === 0) {
    while (this.inStack.length) this.outStack.push(this.inStack.pop());
  }
};
MyQueue.prototype.pop = function() {
  this.transfer();
  return this.outStack.pop();
};
MyQueue.prototype.peek = function() {
  this.transfer();
  return this.outStack[this.outStack.length - 1];
};
MyQueue.prototype.empty = function() {
  return this.inStack.length === 0 && this.outStack.length === 0;
};`,

"implement-stack-using-queues": `// O(n) push, O(1) pop — single queue rotation
var MyStack = function() {
  this.q = [];
};
MyStack.prototype.push = function(x) {
  this.q.push(x);
  for (let i = 0; i < this.q.length - 1; i++) this.q.push(this.q.shift());
};
MyStack.prototype.pop = function() {
  return this.q.shift();
};
MyStack.prototype.top = function() {
  return this.q[0];
};
MyStack.prototype.empty = function() {
  return this.q.length === 0;
};`,

"insert-interval": `// O(n) — merge overlapping intervals in one pass
function insert(intervals, newInterval) {
  const res = [];
  let i = 0, n = intervals.length;
  while (i < n && intervals[i][1] < newInterval[0]) res.push(intervals[i++]);
  while (i < n && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
    i++;
  }
  res.push(newInterval);
  while (i < n) res.push(intervals[i++]);
  return res;
}`,

"insert-into-a-binary-search-tree": `// O(h) — descend BST then attach new node
function insertIntoBST(root, val) {
  if (!root) return new TreeNode(val);
  if (val < root.val) root.left = insertIntoBST(root.left, val);
  else root.right = insertIntoBST(root.right, val);
  return root;
}`,

"intersection-of-two-arrays": `// O(n + m) — set intersection
function intersection(nums1, nums2) {
  const set1 = new Set(nums1);
  const res = new Set();
  for (const n of nums2) if (set1.has(n)) res.add(n);
  return [...res];
}`,

"intersection-of-two-linked-lists": `// O(n + m) time, O(1) space — two-pointer switch
function getIntersectionNode(headA, headB) {
  let a = headA, b = headB;
  while (a !== b) {
    a = a ? a.next : headB;
    b = b ? b.next : headA;
  }
  return a;
}`,

"invert-binary-tree": `// O(n) — swap children recursively
function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}`,

"jump-game": `// O(n) — greedy farthest reach
function canJump(nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}`,

"jump-game-ii": `// O(n) — greedy BFS-style level expansion
function jump(nums) {
  let jumps = 0, curEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) { jumps++; curEnd = farthest; }
  }
  return jumps;
}`,

"k-closest-points-to-origin": `// O(n log n) — sort by squared distance
function kClosest(points, k) {
  return points
    .sort((a, b) => (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1]))
    .slice(0, k);
}`,

"koko-eating-bananas": `// O(n log max) — binary search on eating speed
function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  const hours = (k) => piles.reduce((s, p) => s + Math.ceil(p / k), 0);
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (hours(mid) <= h) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,

"kth-largest-element-in-a-stream": `// O(log k) per add — min-heap of size k
var KthLargest = function(k, nums) {
  this.k = k;
  this.heap = [];
  for (const n of nums) this.add(n);
};
KthLargest.prototype.add = function(val) {
  const h = this.heap;
  h.push(val);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p] <= h[i]) break;
    [h[p], h[i]] = [h[i], h[p]];
    i = p;
  }
  if (h.length > this.k) {
    h[0] = h.pop();
    let j = 0;
    while (true) {
      let l = 2 * j + 1, r = 2 * j + 2, s = j;
      if (l < h.length && h[l] < h[s]) s = l;
      if (r < h.length && h[r] < h[s]) s = r;
      if (s === j) break;
      [h[s], h[j]] = [h[j], h[s]];
      j = s;
    }
  }
  return h[0];
};`,

"kth-largest-element-in-an-array": `// O(n) average — quickselect
function findKthLargest(nums, k) {
  const target = nums.length - k;
  const quickselect = (lo, hi) => {
    const pivot = nums[hi];
    let p = lo;
    for (let i = lo; i < hi; i++) {
      if (nums[i] < pivot) { [nums[i], nums[p]] = [nums[p], nums[i]]; p++; }
    }
    [nums[p], nums[hi]] = [nums[hi], nums[p]];
    if (p === target) return nums[p];
    return p < target ? quickselect(p + 1, hi) : quickselect(lo, p - 1);
  };
  return quickselect(0, nums.length - 1);
}`,

"kth-smallest-element-in-a-bst": `// O(h + k) — inorder traversal with early stop
function kthSmallest(root, k) {
  const stack = [];
  let node = root;
  while (node || stack.length) {
    while (node) { stack.push(node); node = node.left; }
    node = stack.pop();
    if (--k === 0) return node.val;
    node = node.right;
  }
}`,

"largest-rectangle-in-histogram": `// O(n) — monotonic increasing stack
function largestRectangleArea(heights) {
  const stack = [];
  let maxArea = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i];
    while (stack.length && heights[stack[stack.length - 1]] >= h) {
      const height = heights[stack.pop()];
      const width = stack.length ? i - stack[stack.length - 1] - 1 : i;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}`,

"last-stone-weight": `// O(n log n) — repeatedly smash two heaviest
function lastStoneWeight(stones) {
  const arr = [...stones];
  while (arr.length > 1) {
    arr.sort((a, b) => a - b);
    const y = arr.pop(), x = arr.pop();
    if (y > x) arr.push(y - x);
  }
  return arr.length ? arr[0] : 0;
}`,

"letter-combinations-of-a-phone-number": `// O(4^n) — backtracking over digit mappings
function letterCombinations(digits) {
  if (!digits.length) return [];
  const map = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];
  const res = [];
  function backtrack(i, cur) {
    if (i === digits.length) { res.push(cur); return; }
    for (const c of map[+digits[i]]) backtrack(i + 1, cur + c);
  }
  backtrack(0, '');
  return res;
}`,

"linked-list-cycle": `// O(n) time, O(1) space — Floyd's tortoise and hare
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,

"linked-list-cycle-ii": `// O(n) time, O(1) space — Floyd's, then find entry
function detectCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      let ptr = head;
      while (ptr !== slow) { ptr = ptr.next; slow = slow.next; }
      return ptr;
    }
  }
  return null;
}`,

"longest-common-prefix": `// O(n*m) — compare characters across strings
function longestCommonPrefix(strs) {
  if (!strs.length) return '';
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) !== 0) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return '';
    }
  }
  return prefix;
}`,

"longest-common-subsequence": `// O(n*m) — 2D DP table
function longestCommonSubsequence(text1, text2) {
  const m = text1.length, n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = text1[i - 1] === text2[j - 1]
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}`,

"longest-consecutive-sequence": `// O(n) — set lookups, start runs only at sequence heads
function longestConsecutive(nums) {
  const set = new Set(nums);
  let longest = 0;
  for (const n of set) {
    if (!set.has(n - 1)) {
      let cur = n, len = 1;
      while (set.has(cur + 1)) { cur++; len++; }
      longest = Math.max(longest, len);
    }
  }
  return longest;
}`,

"longest-increasing-subsequence": `// O(n log n) — patience sorting with binary search
function lengthOfLIS(nums) {
  const tails = [];
  for (const n of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < n) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = n;
  }
  return tails.length;
}`,

"longest-repeating-character-replacement": `// O(n) — sliding window tracking max frequency
function characterReplacement(s, k) {
  const count = {};
  let left = 0, maxFreq = 0, res = 0;
  for (let right = 0; right < s.length; right++) {
    count[s[right]] = (count[s[right]] || 0) + 1;
    maxFreq = Math.max(maxFreq, count[s[right]]);
    while (right - left + 1 - maxFreq > k) {
      count[s[left]]--;
      left++;
    }
    res = Math.max(res, right - left + 1);
  }
  return res;
}`,

"longest-substring-without-repeating-characters": `// O(n) — sliding window with last-seen index map
function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let left = 0, res = 0;
  for (let right = 0; right < s.length; right++) {
    if (seen.has(s[right]) && seen.get(s[right]) >= left) {
      left = seen.get(s[right]) + 1;
    }
    seen.set(s[right], right);
    res = Math.max(res, right - left + 1);
  }
  return res;
}`,

"lowest-common-ancestor-of-a-binary-search-tree": `// O(h) — walk down using BST ordering
function lowestCommonAncestor(root, p, q) {
  let node = root;
  while (node) {
    if (p.val < node.val && q.val < node.val) node = node.left;
    else if (p.val > node.val && q.val > node.val) node = node.right;
    else return node;
  }
  return null;
}`,

"lowest-common-ancestor-of-a-binary-tree": `// O(n) — postorder; node where both sides found
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
}`,

"majority-element": `// O(n) time, O(1) space — Boyer-Moore voting
function majorityElement(nums) {
  let count = 0, candidate = null;
  for (const n of nums) {
    if (count === 0) candidate = n;
    count += n === candidate ? 1 : -1;
  }
  return candidate;
}`,

"majority-element-ii": `// O(n) time, O(1) space — Boyer-Moore for two candidates
function majorityElement(nums) {
  let c1 = null, c2 = null, n1 = 0, n2 = 0;
  for (const n of nums) {
    if (n === c1) n1++;
    else if (n === c2) n2++;
    else if (n1 === 0) { c1 = n; n1 = 1; }
    else if (n2 === 0) { c2 = n; n2 = 1; }
    else { n1--; n2--; }
  }
  return [c1, c2].filter(c => c !== null && nums.filter(x => x === c).length > nums.length / 3);
}`,

"max-consecutive-ones": `// O(n) — running count of consecutive ones
function findMaxConsecutiveOnes(nums) {
  let max = 0, cur = 0;
  for (const n of nums) {
    cur = n === 1 ? cur + 1 : 0;
    max = Math.max(max, cur);
  }
  return max;
}`,

"max-consecutive-ones-iii": `// O(n) — sliding window allowing k zeros
function longestOnes(nums, k) {
  let left = 0, zeros = 0, res = 0;
  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) zeros++;
    while (zeros > k) {
      if (nums[left] === 0) zeros--;
      left++;
    }
    res = Math.max(res, right - left + 1);
  }
  return res;
}`,

"maximal-rectangle": `// O(rows*cols) — histogram per row + stack
function maximalRectangle(matrix) {
  if (!matrix.length) return 0;
  const cols = matrix[0].length;
  const heights = new Array(cols).fill(0);
  let maxArea = 0;
  const largestInRow = () => {
    const stack = [];
    let best = 0;
    for (let i = 0; i <= cols; i++) {
      const h = i === cols ? 0 : heights[i];
      while (stack.length && heights[stack[stack.length - 1]] >= h) {
        const height = heights[stack.pop()];
        const width = stack.length ? i - stack[stack.length - 1] - 1 : i;
        best = Math.max(best, height * width);
      }
      stack.push(i);
    }
    return best;
  };
  for (const row of matrix) {
    for (let j = 0; j < cols; j++) heights[j] = row[j] === '1' ? heights[j] + 1 : 0;
    maxArea = Math.max(maxArea, largestInRow());
  }
  return maxArea;
}`,

"maximum-depth-of-binary-tree": `// O(n) — recursive depth
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,

"maximum-product-subarray": `// O(n) — track running max and min products
function maxProduct(nums) {
  let max = nums[0], min = nums[0], res = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const n = nums[i];
    if (n < 0) [max, min] = [min, max];
    max = Math.max(n, max * n);
    min = Math.min(n, min * n);
    res = Math.max(res, max);
  }
  return res;
}`,

"maximum-subarray": `// O(n) — Kadane's algorithm
function maxSubArray(nums) {
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}`,

"median-of-two-sorted-arrays": `// O(log(min(n,m))) — binary search partition
function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) [nums1, nums2] = [nums2, nums1];
  const m = nums1.length, n = nums2.length;
  let lo = 0, hi = m;
  while (lo <= hi) {
    const i = (lo + hi) >> 1;
    const j = ((m + n + 1) >> 1) - i;
    const l1 = i === 0 ? -Infinity : nums1[i - 1];
    const r1 = i === m ? Infinity : nums1[i];
    const l2 = j === 0 ? -Infinity : nums2[j - 1];
    const r2 = j === n ? Infinity : nums2[j];
    if (l1 <= r2 && l2 <= r1) {
      if ((m + n) % 2 === 1) return Math.max(l1, l2);
      return (Math.max(l1, l2) + Math.min(r1, r2)) / 2;
    } else if (l1 > r2) hi = i - 1;
    else lo = i + 1;
  }
  return 0;
}`,

"merge-intervals": `// O(n log n) — sort by start, merge overlaps
function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const res = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = res[res.length - 1];
    if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
    else res.push(intervals[i]);
  }
  return res;
}`,

"merge-k-sorted-lists": `// O(n log k) — divide and conquer pairwise merge
function mergeKLists(lists) {
  if (!lists.length) return null;
  const mergeTwo = (a, b) => {
    const dummy = new ListNode(0);
    let tail = dummy;
    while (a && b) {
      if (a.val <= b.val) { tail.next = a; a = a.next; }
      else { tail.next = b; b = b.next; }
      tail = tail.next;
    }
    tail.next = a || b;
    return dummy.next;
  };
  while (lists.length > 1) {
    const merged = [];
    for (let i = 0; i < lists.length; i += 2) {
      merged.push(mergeTwo(lists[i], lists[i + 1] || null));
    }
    lists = merged;
  }
  return lists[0];
}`
};
