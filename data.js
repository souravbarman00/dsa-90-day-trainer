// 12-week Striver A2Z plan. Each problem:
// { title, slug (leetcode), diff: easy|med|hard, pattern: <visualizer key>,
//   hints: [pattern hint, approach hint, pseudo-code hint] }
// pattern keys map to animations in app.js: binarySearch, twoPointer, slidingWindow,
// sorting, array, hashing, linkedList, recursion, backtracking, stack, tree, bst,
// heap, graph, dp, greedy, math

const L = (t, slug, diff, pattern, hints) => ({ title: t, slug, diff, pattern, hints });

const WEEKS = [
{ t: "Week 1", topic: "Basics: language, math, recursion, hashing", days: [
  { d: "Day 1 — Warm-up & math", n: "Get comfortable in JS + basic math", q: [
    L("Fizz Buzz","fizz-buzz","easy","math",["Just conditionals and modulo.","Check %15 first, then %3, then %5, else the number.","for i 1..n: push 'FizzBuzz' if i%15==0 else 'Fizz' if i%3==0 else 'Buzz' if i%5==0 else i"]),
    L("Count Primes","count-primes","med","math",["Don't test each number for primality — that's slow.","Sieve of Eratosthenes: mark multiples of each prime as non-prime.","isP=[true]*n; for p=2..√n: if isP[p]: mark p*p,p*p+p,... false; count trues"]),
    L("Power of Two","power-of-two","easy","math",["A power of two has exactly one set bit.","n>0 and n&(n-1)==0 clears the lowest set bit.","return n>0 && (n & (n-1)) === 0"]),
    L("Happy Number","happy-number","easy","hashing",["You need to detect a cycle.","Use a Set of seen numbers, or Floyd's cycle detection.","while n!=1 && !seen.has(n): seen.add(n); n=sumOfSquaresOfDigits(n)"]),
  ]},
  { d: "Day 2 — Recursion basics", n: "Base case + recursive step", q: [
    L("Fibonacci Number","fibonacci-number","easy","recursion",["Classic recursion / memoization.","fib(n)=fib(n-1)+fib(n-2), base fib(0)=0, fib(1)=1. Memoize to avoid recompute.","memo={}; f(n)= n<2?n: memo[n] ?? (memo[n]=f(n-1)+f(n-2))"]),
    L("Pow(x, n)","powx-n","med","recursion",["Fast exponentiation halves the work.","x^n = (x^(n/2))^2; handle negative n via 1/x.","if n<0: x=1/x,n=-n; helper: if n==0 return 1; half=pow(x,n/2); return n%2? half*half*x : half*half"]),
    L("Reverse String","reverse-string","easy","twoPointer",["Two pointers from both ends.","Swap s[l] and s[r], move inward.","l=0,r=n-1; while l<r: swap; l++; r--"]),
    L("Climbing Stairs (recursion warm-up)","climbing-stairs","easy","recursion",["Same shape as Fibonacci.","ways(n)=ways(n-1)+ways(n-2).","memoized recursion or 2-variable iteration"]),
  ]},
  { d: "Day 3 — Hashing", n: "Frequency maps & sets", q: [
    L("Two Sum","two-sum","easy","hashing",["Avoid the O(n²) double loop.","Store each number's index in a map; look for target-num.","map={}; for i,x: if (target-x) in map return [map[target-x],i]; map[x]=i"]),
    L("Contains Duplicate","contains-duplicate","easy","hashing",["A Set tells you uniqueness instantly.","Add each to a set; if already present, duplicate found.","return new Set(nums).size !== nums.length"]),
    L("Valid Anagram","valid-anagram","easy","hashing",["Count letter frequencies.","Build a count map from s, decrement with t, all zero => anagram.","count chars of s; subtract chars of t; check all counts==0"]),
    L("Majority Element","majority-element","easy","array",["There's an O(1) space trick.","Boyer-Moore voting: keep a candidate and count.","count=0,cand; for x: if count==0 cand=x; count += x==cand?1:-1; return cand"]),
  ]},
  { d: "Day 4 — More hashing", n: "", q: [
    L("Group Anagrams","group-anagrams","med","hashing",["Anagrams share a canonical key.","Sort each word (or use a char-count signature) as the map key.","map[sortedWord].push(word); return Object.values(map)"]),
    L("Intersection of Two Arrays","intersection-of-two-arrays","easy","hashing",["Sets remove duplicates and give fast lookup.","Put nums1 in a set, keep elements of nums2 present in it.","setA=new Set(nums1); return [...new Set(nums2.filter(x=>setA.has(x)))]"]),
    L("First Unique Character","first-unique-character-in-a-string","easy","hashing",["Count, then scan.","Build frequency map; return first index with count 1.","freq map; for i,c: if freq[c]==1 return i; return -1"]),
  ]},
  { d: "Day 5 — Review + mixed", n: "Redo anything you struggled with", q: [
    L("Single Number","single-number","easy","math",["XOR cancels pairs.","a^a=0, a^0=a, so XOR everything.","return nums.reduce((a,b)=>a^b,0)"]),
    L("Ransom Note","ransom-note","easy","hashing",["Frequency counting again.","Count magazine letters; ensure note's letters are covered.","count magazine; for c in note: if --count[c]<0 return false"]),
    L("Roman to Integer","roman-to-integer","easy","math",["Smaller-before-larger means subtract.","Map symbols to values; subtract when current<next.","sum += val[c] < val[next] ? -val[c] : val[c]"]),
  ]},
]},

{ t: "Week 2", topic: "Sorting + Arrays (Easy)", days: [
  { d: "Day 1 — Sorting fundamentals", n: "Hand-implement one sort once", q: [
    L("Sort an Array","sort-an-array","med","sorting",["Implement merge sort or quick sort.","Merge sort: split, sort halves, merge. O(n log n).","mergeSort(a): if len<=1 return; split; merge(sort(L),sort(R))"]),
    L("Sort Colors","sort-colors","med","twoPointer",["Three buckets — Dutch National Flag.","Three pointers low/mid/high; swap 0s to front, 2s to back.","while mid<=high: if 0 swap(low,mid),low++,mid++; elif 1 mid++; else swap(mid,high),high--"]),
    L("Merge Sorted Array","merge-sorted-array","easy","twoPointer",["Fill from the back to avoid overwrites.","Pointers at ends of both arrays, write largest to end.","i=m-1,j=n-1,k=m+n-1; while j>=0: nums1[k--] = (i>=0 && nums1[i]>nums2[j]) ? nums1[i--] : nums2[j--]"]),
  ]},
  { d: "Day 2 — Arrays easy", n: "", q: [
    L("Remove Duplicates from Sorted Array","remove-duplicates-from-sorted-array","easy","twoPointer",["Slow/fast pointer pattern.","Slow marks write position; fast scans; write when value changes.","slow=0; for fast=1..n: if a[fast]!=a[slow]: a[++slow]=a[fast]; return slow+1"]),
    L("Move Zeroes","move-zeroes","easy","twoPointer",["Two pointers, write non-zeros first.","Move all non-zeros forward; fill rest with 0.","j=0; for x: if x!=0 a[j++]=x; while j<n a[j++]=0"]),
    L("Max Consecutive Ones","max-consecutive-ones","easy","array",["Track a running count.","Reset count at 0s, track the max.","cur=0,best=0; for x: cur = x? cur+1:0; best=max(best,cur)"]),
  ]},
  { d: "Day 3 — Arrays easy", n: "", q: [
    L("Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock","easy","array",["Track the minimum price so far.","Buy low, sell high — keep min price, max profit.","minP=∞; for p: best=max(best,p-minP); minP=min(minP,p)"]),
    L("Find the Duplicate Number","find-the-duplicate-number","med","twoPointer",["Treat values as next-pointers (cycle).","Floyd's tortoise & hare on the value-as-index graph.","slow=fast=nums[0]; advance; find intersection; reset one to start"]),
    L("Rotate Array","rotate-array","med","array",["Reversal trick rotates in place.","Reverse all, reverse first k, reverse rest.","k%=n; reverse(0,n-1); reverse(0,k-1); reverse(k,n-1)"]),
  ]},
  { d: "Day 4 — Arrays easy/med", n: "", q: [
    L("Two Sum II - Input Array Is Sorted","two-sum-ii-input-array-is-sorted","med","twoPointer",["Sorted array => two pointers.","Move left/right based on sum vs target.","l=0,r=n-1; while l<r: s=a[l]+a[r]; s==t return; s<t l++ else r--"]),
    L("Plus One","plus-one","easy","math",["Handle the carry, watch all-9s.","Add from the last digit, carry over; prepend 1 if needed.","for i from end: if d[i]<9 d[i]++ return; else d[i]=0; unshift 1"]),
    L("Pascal's Triangle","pascals-triangle","easy","array",["Each cell = sum of two above.","Build row by row from previous row.","row[j] = prev[j-1] + prev[j]"]),
  ]},
  { d: "Day 5 — Review", n: "", q: [
    L("Missing Number","missing-number","easy","math",["Sum formula or XOR.","Expected sum 0..n minus actual sum.","return n*(n+1)/2 - sum(nums)"]),
    L("Set Mismatch","set-mismatch","easy","hashing",["Find the dup and the missing.","Count frequencies; the one with 2 is dup, the absent is missing.","freq count over 1..n"]),
    L("Find All Numbers Disappeared in an Array","find-all-numbers-disappeared-in-an-array","easy","array",["Use indices as a hash (sign marking).","Mark nums[abs(x)-1] negative; positives' indices are missing.","for x: mark; collect indices still positive"]),
  ]},
]},

{ t: "Week 3", topic: "Arrays (Medium)", days: [
  { d: "Day 1", n: "", q: [
    L("Maximum Subarray","maximum-subarray","med","dp",["Kadane's algorithm.","Carry running sum; drop it when it goes negative.","cur=max(x,cur+x); best=max(best,cur)"]),
    L("Maximum Product Subarray","maximum-product-subarray","med","dp",["Negatives flip min and max.","Track both max and min product ending here.","swap min/max on negative; update both with x"]),
    L("Next Permutation","next-permutation","med","array",["Find pivot, swap, reverse suffix.","Find first i where a[i]<a[i+1] from right; swap with next-greater; reverse tail.","find pivot; find successor; swap; reverse(pivot+1,end)"]),
  ]},
  { d: "Day 2", n: "", q: [
    L("Merge Intervals","merge-intervals","med","sorting",["Sort by start first.","Sort, then merge overlapping into the last.","sort; if cur.start<=last.end: last.end=max(...); else push"]),
    L("Insert Interval","insert-interval","med","array",["Three phases: before, overlap, after.","Add all before, merge overlapping, add the rest.","collect <new, merge overlaps into new, collect >new"]),
    L("Spiral Matrix","spiral-matrix","med","array",["Track four boundaries.","Shrink top/bottom/left/right after each edge.","while bounds valid: walk right,down,left,up; shrink"]),
  ]},
  { d: "Day 3", n: "", q: [
    L("Rotate Image","rotate-image","med","array",["Transpose then reverse rows.","Transpose matrix in place, then reverse each row.","transpose; for each row: reverse"]),
    L("Set Matrix Zeroes","set-matrix-zeroes","med","array",["Use first row/col as markers.","Mark zero rows/cols in first row/col, then apply.","use row0/col0 flags; second pass zeroes"]),
    L("Product of Array Except Self","product-of-array-except-self","med","array",["Prefix and suffix products.","Left products pass, then multiply by right products.","res[i]=prefix; second pass res[i]*=suffix"]),
  ]},
  { d: "Day 4", n: "", q: [
    L("Subarray Sum Equals K","subarray-sum-equals-k","med","hashing",["Prefix sum + hashmap.","Count prefix sums; look for prefix-k.","map[0]=1; sum+=x; res+=map[sum-k]; map[sum]++"]),
    L("Longest Consecutive Sequence","longest-consecutive-sequence","med","hashing",["O(n) with a set, start only at sequence beginnings.","Only count up from numbers with no left neighbor.","set; for x if !set.has(x-1): walk x+1.. count"]),
    L("3Sum","3sum","med","twoPointer",["Sort then two-pointer per anchor.","Fix one number, two-pointer the rest, skip dups.","sort; for i: l=i+1,r=n-1; move on sum; skip duplicates"]),
  ]},
  { d: "Day 5 — Review", n: "", q: [
    L("4Sum","4sum","med","twoPointer",["Two nested loops + two pointers.","Fix two, two-pointer the rest, careful with overflow & dups.","for i,j: l,r two-pointer to target"]),
    L("Majority Element II","majority-element-ii","med","array",["At most two elements appear >n/3.","Extended Boyer-Moore with two candidates.","two candidates+counts; verify in 2nd pass"]),
    L("Maximum Subarray (revise)","maximum-subarray","med","dp",["Re-derive Kadane from scratch.","Run it without looking.","cur=max(x,cur+x)"]),
  ]},
]},

{ t: "Week 4", topic: "Binary Search", days: [
  { d: "Day 1 — On arrays", n: "Nail the template", q: [
    L("Binary Search","binary-search","easy","binarySearch",["Classic halving.","Compare mid; move l or r.","while l<=r: mid=(l+r)>>1; if a[mid]==t return; <t l=mid+1 else r=mid-1"]),
    L("Search Insert Position","search-insert-position","easy","binarySearch",["Lower-bound search.","Return l after the loop = insert point.","standard BS; return l"]),
    L("First Bad Version","first-bad-version","easy","binarySearch",["Find the boundary.","Binary search the first true.","if isBad(mid) r=mid else l=mid+1; return l"]),
  ]},
  { d: "Day 2", n: "", q: [
    L("Find First and Last Position","find-first-and-last-position-of-element-in-sorted-array","med","binarySearch",["Two binary searches.","Find leftmost and rightmost separately.","lowerBound(t) and upperBound(t)-1"]),
    L("Search in Rotated Sorted Array","search-in-rotated-sorted-array","med","binarySearch",["One half is always sorted.","Decide which half is sorted, check if target lies there.","if a[l]<=a[mid]: target in [l,mid]? else right half"]),
    L("Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array","med","binarySearch",["Compare mid to right end.","If a[mid]>a[r], min is right; else left.","if a[mid]>a[r] l=mid+1 else r=mid"]),
  ]},
  { d: "Day 3 — BS on answer", n: "Search the answer space", q: [
    L("Koko Eating Bananas","koko-eating-bananas","med","binarySearch",["Binary search the eating speed.","Feasibility check: can finish at speed k within h?","lo=1,hi=max; while lo<hi: if hours(mid)<=h hi=mid else lo=mid+1"]),
    L("Capacity To Ship Packages Within D Days","capacity-to-ship-packages-within-d-days","med","binarySearch",["Search the capacity.","Min capacity = max weight; feasibility counts days.","lo=max(w),hi=sum(w); BS on feasible(cap)"]),
    L("Sqrt(x)","sqrtx","easy","binarySearch",["Search for floor(√x).","Largest m with m*m<=x.","BS 0..x; if mid*mid<=x ans=mid,l=mid+1"]),
  ]},
  { d: "Day 4", n: "", q: [
    L("Find Peak Element","find-peak-element","med","binarySearch",["Move toward the bigger neighbor.","If a[mid]<a[mid+1] peak is right.","if a[mid]<a[mid+1] l=mid+1 else r=mid"]),
    L("Search a 2D Matrix","search-a-2d-matrix","med","binarySearch",["Treat as one sorted array.","Map index to row/col: r=idx/cols, c=idx%cols.","BS over 0..m*n-1"]),
    L("Single Element in a Sorted Array","single-element-in-a-sorted-array","med","binarySearch",["Pairs break after the single.","Use parity of mid to decide side.","ensure mid even; if a[mid]==a[mid+1] l=mid+2 else r=mid"]),
  ]},
  { d: "Day 5 — Hard + review", n: "", q: [
    L("Median of Two Sorted Arrays","median-of-two-sorted-arrays","hard","binarySearch",["Binary search the partition.","Partition smaller array so left halves<=right halves.","BS on cut of A; derive cut of B; check border conditions"]),
    L("Split Array Largest Sum","split-array-largest-sum","hard","binarySearch",["BS on the answer (max subarray sum).","Feasibility: can we split into <=k parts with cap?","lo=max,hi=sum; if parts(cap)<=k hi=cap else lo=cap+1"]),
  ]},
]},

{ t: "Week 5", topic: "Strings + Two Pointers / Sliding Window", days: [
  { d: "Day 1 — Strings", n: "", q: [
    L("Valid Palindrome","valid-palindrome","easy","twoPointer",["Two pointers, skip non-alphanumerics.","Compare lowercased chars from both ends.","l,r inward; skip non-alnum; compare"]),
    L("Reverse Words in a String","reverse-words-in-a-string","med","twoPointer",["Trim, split, reverse, join.","Or do it in place with two passes.","return s.trim().split(/\\s+/).reverse().join(' ')"]),
    L("Longest Common Prefix","longest-common-prefix","easy","array",["Shrink prefix against each word.","Compare char-by-char vertically.","take strs[0] as prefix; trim while not startsWith"]),
  ]},
  { d: "Day 2 — Two pointers", n: "", q: [
    L("Container With Most Water","container-with-most-water","med","twoPointer",["Move the shorter wall inward.","Area limited by shorter side; move it.","l,r; area=min(h)*width; move shorter pointer"]),
    L("Trapping Rain Water","trapping-rain-water","hard","twoPointer",["Water = min(maxL,maxR) - height.","Two pointers tracking left/right maxima.","move side with smaller max; add max-h"]),
    L("Remove Nth Node From End of List","remove-nth-node-from-end-of-list","med","linkedList",["Fast pointer leads by n.","Advance fast n steps, then move both.","fast n ahead; move both till fast end; unlink"]),
  ]},
  { d: "Day 3 — Sliding window", n: "", q: [
    L("Longest Substring Without Repeating Characters","longest-substring-without-repeating-characters","med","slidingWindow",["Expand right, shrink left on repeat.","Track last seen index; jump left past duplicates.","map last index; l=max(l,seen[c]+1); best=max(best,r-l+1)"]),
    L("Max Consecutive Ones III","max-consecutive-ones-iii","med","slidingWindow",["Window with at most k zeros.","Shrink when zero-count exceeds k.","expand r; if zeros>k shrink l; track max width"]),
    L("Minimum Size Subarray Sum","minimum-size-subarray-sum","med","slidingWindow",["Shrink while sum>=target.","Grow right, shrink left to minimize.","sum+=a[r]; while sum>=t: best=min; sum-=a[l++]"]),
  ]},
  { d: "Day 4 — Sliding window", n: "", q: [
    L("Permutation in String","permutation-in-string","med","slidingWindow",["Fixed-size window of counts.","Compare frequency of window to pattern.","slide window len(s1); match count arrays"]),
    L("Longest Repeating Character Replacement","longest-repeating-character-replacement","med","slidingWindow",["Window valid if size-maxFreq<=k.","Track max char frequency in window.","while (winLen - maxFreq) > k: shrink"]),
    L("Minimum Window Substring","minimum-window-substring","hard","slidingWindow",["Expand to cover, then contract.","Need-count map; shrink when all needs met.","grow r covering need; shrink l while valid; track min"]),
  ]},
  { d: "Day 5 — Review", n: "", q: [
    L("Find All Anagrams in a String","find-all-anagrams-in-a-string","med","slidingWindow",["Fixed window count match.","Slide window of len(p), compare counts.","maintain freq diff; record l when matched"]),
    L("Sliding Window Maximum","sliding-window-maximum","hard","slidingWindow",["Monotonic deque of indices.","Deque keeps decreasing values; front is max.","pop smaller from back; pop out-of-window front"]),
  ]},
]},

{ t: "Week 6", topic: "Linked List", days: [
  { d: "Day 1 — Basics", n: "", q: [
    L("Reverse Linked List","reverse-linked-list","easy","linkedList",["Re-point each next backward.","Track prev, cur, next; flip pointer.","while cur: nxt=cur.next; cur.next=prev; prev=cur; cur=nxt"]),
    L("Middle of the Linked List","middle-of-the-linked-list","easy","linkedList",["Fast/slow pointers.","Fast moves 2x; when it ends slow is middle.","while fast&&fast.next: slow=slow.next; fast=fast.next.next"]),
    L("Merge Two Sorted Lists","merge-two-sorted-lists","easy","linkedList",["Dummy head + splice smaller.","Attach the smaller node, advance.","dummy; tail; pick smaller each step; attach remainder"]),
  ]},
  { d: "Day 2 — Cycle & fast/slow", n: "", q: [
    L("Linked List Cycle","linked-list-cycle","easy","linkedList",["Floyd's cycle detection.","If fast meets slow, there's a cycle.","slow=slow.next; fast=fast.next.next; if equal => cycle"]),
    L("Linked List Cycle II","linked-list-cycle-ii","med","linkedList",["Find meeting, then walk from head.","After meet, move one ptr to head; step together to entry.","detect meet; p1=head,p2=meet; advance both till equal"]),
    L("Palindrome Linked List","palindrome-linked-list","easy","linkedList",["Find middle, reverse half, compare.","Reverse second half, compare with first.","mid; reverse 2nd; compare"]),
  ]},
  { d: "Day 3", n: "", q: [
    L("Remove Duplicates from Sorted List","remove-duplicates-from-sorted-list","easy","linkedList",["Skip equal neighbors.","If cur.val==next.val, unlink next.","while cur.next: if equal cur.next=cur.next.next else cur=cur.next"]),
    L("Add Two Numbers","add-two-numbers","med","linkedList",["Digit-by-digit with carry.","Sum nodes + carry, build result list.","carry; sum=a+b+carry; node=sum%10; carry=sum/10"]),
    L("Intersection of Two Linked Lists","intersection-of-two-linked-lists","easy","linkedList",["Two pointers switch heads.","After switching, they align at intersection.","a=a?a.next:headB; b=b?b.next:headA; meet at node"]),
  ]},
  { d: "Day 4 — Medium", n: "", q: [
    L("Reorder List","reorder-list","med","linkedList",["Mid + reverse + merge.","Split at middle, reverse second, weave.","find mid; reverse 2nd; interleave"]),
    L("Rotate List","rotate-list","med","linkedList",["Make it circular, then cut.","Connect tail to head, break at length-k%len.","len; k%=len; new tail at len-k-1"]),
    L("Swap Nodes in Pairs","swap-nodes-in-pairs","med","linkedList",["Swap adjacent with a dummy.","Re-point pairs; advance by two.","dummy; while pairs exist: swap & relink"]),
  ]},
  { d: "Day 5 — Hard + review", n: "", q: [
    L("Reverse Nodes in k-Group","reverse-nodes-in-k-group","hard","linkedList",["Reverse k at a time, leave remainder.","Check k nodes ahead; reverse group; recurse/iterate.","count k; reverse block; connect to next group"]),
    L("Copy List with Random Pointer","copy-list-with-random-pointer","med","linkedList",["Interleave clones, then split.","Insert copy after each node; wire randoms; detach.","A->A'->B->B'; set A'.random; separate"]),
    L("Merge k Sorted Lists","merge-k-sorted-lists","hard","heap",["Min-heap of heads, or merge pairwise.","Push heads to heap; pop min, push its next.","heap by val; pop->append->push next"]),
  ]},
]},

{ t: "Week 7", topic: "Recursion & Backtracking", days: [
  { d: "Day 1 — Subsets/combos", n: "", q: [
    L("Subsets","subsets","med","backtracking",["Include/exclude each element.","Build a decision tree; collect at each node.","backtrack(i,cur): push copy; for j>=i: choose, recurse, unchoose"]),
    L("Subsets II","subsets-ii","med","backtracking",["Sort to skip duplicates.","Skip j when nums[j]==nums[j-1] at same level.","sort; if j>i && nums[j]==nums[j-1] continue"]),
    L("Combination Sum","combination-sum","med","backtracking",["Reuse allowed — stay on same index.","Recurse with same i to allow reuse; subtract target.","backtrack(i,rem): if rem==0 record; for j>=i: if nums[j]<=rem recurse(j)"]),
  ]},
  { d: "Day 2", n: "", q: [
    L("Combination Sum II","combination-sum-ii","med","backtracking",["Each used once; skip dups.","Sort; advance index; skip same value at level.","recurse(j+1); skip duplicate siblings"]),
    L("Permutations","permutations","med","backtracking",["Track used elements.","Swap-based or used[] array.","for x not used: mark, recurse, unmark"]),
    L("Permutations II","permutations-ii","med","backtracking",["Skip duplicate choices per level.","Sort; skip used[j-1]==false && equal.","if dup && !used[j-1] continue"]),
  ]},
  { d: "Day 3 — Grid/board", n: "", q: [
    L("Word Search","word-search","med","backtracking",["DFS with backtrack on grid.","Mark visited, explore 4 dirs, restore.","dfs(r,c,k): match? mark; explore; unmark"]),
    L("Number of Islands","number-of-islands","med","graph",["Flood fill each land cell.","DFS/BFS to sink connected land, count starts.","for each '1': count++; flood neighbors to '0'"]),
    L("Letter Combinations of a Phone Number","letter-combinations-of-a-phone-number","med","backtracking",["Cartesian product via recursion.","For each digit, branch over its letters.","backtrack(i,path): if done record; for c in map[d]: recurse"]),
  ]},
  { d: "Day 4", n: "", q: [
    L("Generate Parentheses","generate-parentheses","med","backtracking",["Track open/close counts.","Add '(' if open<n; ')' if close<open.","recurse(open,close,path)"]),
    L("Palindrome Partitioning","palindrome-partitioning","med","backtracking",["Cut where prefix is a palindrome.","For each cut, if palindrome recurse on rest.","for end: if isPal(start,end) choose & recurse(end+1)"]),
  ]},
  { d: "Day 5 — Hard", n: "", q: [
    L("N-Queens","n-queens","hard","backtracking",["Place one queen per row.","Track columns + diagonals used.","for col: if safe place, recurse next row, remove"]),
    L("Sudoku Solver","sudoku-solver","hard","backtracking",["Try 1-9 in each empty cell.","Validate row/col/box; backtrack on dead ends.","find empty; try d valid; recurse; undo on fail"]),
  ]},
]},

{ t: "Week 8", topic: "Stacks & Queues", days: [
  { d: "Day 1 — Basics", n: "", q: [
    L("Valid Parentheses","valid-parentheses","easy","stack",["Stack matches open/close.","Push opens; on close, top must match.","for c: if open push; else if !match return false; end empty?"]),
    L("Min Stack","min-stack","med","stack",["Keep a parallel min.","Store min alongside each push.","push [val, min(val, curMin)]"]),
    L("Implement Queue using Stacks","implement-queue-using-stacks","easy","stack",["Two stacks: in & out.","Move in->out when out empty for FIFO.","push to in; pop: if out empty pour in->out; pop out"]),
  ]},
  { d: "Day 2 — Monotonic stack", n: "", q: [
    L("Next Greater Element I","next-greater-element-i","easy","stack",["Monotonic decreasing stack.","Map each number to its next greater.","for x: while stack top<x: map[top]=x; push x"]),
    L("Daily Temperatures","daily-temperatures","med","stack",["Stack of indices waiting for warmer.","Pop when current is warmer; record gap.","while temp[top]<cur: res[top]=i-top; push i"]),
    L("Next Greater Element II","next-greater-element-ii","med","stack",["Circular — loop twice.","Iterate 2n with modulo indices.","for i in 0..2n: use i%n; monotonic stack"]),
  ]},
  { d: "Day 3", n: "", q: [
    L("Largest Rectangle in Histogram","largest-rectangle-in-histogram","hard","stack",["Monotonic increasing stack of bars.","Pop taller bars to compute width*height.","push indices; on smaller, pop & area=h*(i-prevTop-1)"]),
    L("Evaluate Reverse Polish Notation","evaluate-reverse-polish-notation","med","stack",["Stack of operands.","On operator, pop two and apply.","num? push; op? b=pop,a=pop,push a op b"]),
  ]},
  { d: "Day 4", n: "", q: [
    L("Asteroid Collision","asteroid-collision","med","stack",["Stack resolves collisions.","Right-movers wait; left-mover collides with top.","while top>0 && cur<0: compare magnitudes"]),
    L("Remove K Digits","remove-k-digits","med","stack",["Greedily pop larger preceding digits.","Maintain increasing stack; drop k.","while k && stack top>digit: pop,k--; push"]),
    L("Decode String","decode-string","med","stack",["Two stacks: counts & strings.","On ']' pop and repeat.","push num & prev string at '['; on ']' build"]),
  ]},
  { d: "Day 5 — Review", n: "", q: [
    L("Implement Stack using Queues","implement-stack-using-queues","easy","stack",["Rotate queue on push.","After enqueue, rotate so newest is front.","enqueue x; rotate size-1 times"]),
    L("Maximal Rectangle","maximal-rectangle","hard","stack",["Row-by-row histogram.","Build heights per row, run largest-rectangle.","accumulate heights; apply histogram algo"]),
  ]},
]},

{ t: "Week 9", topic: "Binary Trees", days: [
  { d: "Day 1 — Traversals", n: "", q: [
    L("Binary Tree Inorder Traversal","binary-tree-inorder-traversal","easy","tree",["Left, node, right.","Recursive or stack-based.","inorder(L); visit; inorder(R)"]),
    L("Binary Tree Level Order Traversal","binary-tree-level-order-traversal","med","tree",["BFS with a queue.","Process level by level using queue size.","queue root; for each level: pop size nodes, push children"]),
    L("Maximum Depth of Binary Tree","maximum-depth-of-binary-tree","easy","tree",["Depth = 1 + max(child depths).","Simple recursion.","return 1+max(depth(L),depth(R))"]),
  ]},
  { d: "Day 2", n: "", q: [
    L("Same Tree","same-tree","easy","tree",["Compare structurally.","Both null ok; values + subtrees match.","p&&q && p.val==q.val && same(L) && same(R)"]),
    L("Symmetric Tree","symmetric-tree","easy","tree",["Mirror check.","Compare left.left with right.right etc.","mirror(a,b): a.val==b.val && mirror(a.L,b.R) && mirror(a.R,b.L)"]),
    L("Invert Binary Tree","invert-binary-tree","easy","tree",["Swap children recursively.","Swap L and R at every node.","[L,R]=[invert(R),invert(L)]"]),
  ]},
  { d: "Day 3", n: "", q: [
    L("Diameter of Binary Tree","diameter-of-binary-tree","easy","tree",["Longest path through any node.","At each node: leftH+rightH; track max.","height returns depth; update best=max(best,L+R)"]),
    L("Balanced Binary Tree","balanced-binary-tree","easy","tree",["Height check with early exit.","Return -1 to signal imbalance up the tree.","if abs(L-R)>1 mark unbalanced"]),
    L("Path Sum","path-sum","easy","tree",["Subtract as you descend.","Leaf with remaining==value => true.","return leaf? rem==val : recurse(L,rem-val)||recurse(R,...)"]),
  ]},
  { d: "Day 4 — Medium", n: "", q: [
    L("Lowest Common Ancestor of a Binary Tree","lowest-common-ancestor-of-a-binary-tree","med","tree",["Bubble up from both targets.","If both sides return non-null, current is LCA.","if found p or q return node; combine children"]),
    L("Binary Tree Right Side View","binary-tree-right-side-view","med","tree",["BFS, take last of each level.","Or DFS right-first, record first per depth.","level order; push last node each level"]),
    L("Construct Binary Tree from Preorder and Inorder Traversal","construct-binary-tree-from-preorder-and-inorder-traversal","med","tree",["Preorder gives root; inorder splits sides.","Index map for inorder positions.","root=pre[0]; split inorder; recurse sizes"]),
  ]},
  { d: "Day 5 — Hard", n: "", q: [
    L("Binary Tree Maximum Path Sum","binary-tree-maximum-path-sum","hard","tree",["Gain from each subtree, clamp negatives.","Path through node = node+max(0,L)+max(0,R).","update best; return node+max(0,max(L,R))"]),
    L("Serialize and Deserialize Binary Tree","serialize-and-deserialize-binary-tree","hard","tree",["Preorder with null markers.","Encode nulls; rebuild by consuming tokens.","serialize preorder w/ '#'; deserialize via queue"]),
  ]},
]},

{ t: "Week 10", topic: "BST + Heaps / Priority Queue", days: [
  { d: "Day 1 — BST", n: "", q: [
    L("Validate Binary Search Tree","validate-binary-search-tree","med","bst",["Carry min/max bounds.","Each node must lie in (low, high).","valid(node,lo,hi): lo<val<hi; recurse with tightened bounds"]),
    L("Search in a Binary Search Tree","search-in-a-binary-search-tree","easy","bst",["Go left or right by comparison.","BST property guides the path.","while node: if val==t return; t<val go left else right"]),
    L("Insert into a Binary Search Tree","insert-into-a-binary-search-tree","med","bst",["Find the null slot.","Recurse to correct side, attach leaf.","if null return new node; recurse side; return node"]),
  ]},
  { d: "Day 2 — BST", n: "", q: [
    L("Kth Smallest Element in a BST","kth-smallest-element-in-a-bst","med","bst",["Inorder yields sorted order.","Stop at the kth visited node.","inorder; decrement k; when 0 record"]),
    L("Lowest Common Ancestor of a BST","lowest-common-ancestor-of-a-binary-search-tree","med","bst",["Use BST ordering.","Both smaller=>left, both bigger=>right, else split.","while: if both<node left; both>node right; else node"]),
    L("Convert Sorted Array to BST","convert-sorted-array-to-binary-search-tree","easy","bst",["Middle = root for balance.","Recurse halves as subtrees.","mid root; build(left half); build(right half)"]),
  ]},
  { d: "Day 3 — Heaps", n: "", q: [
    L("Kth Largest Element in an Array","kth-largest-element-in-an-array","med","heap",["Min-heap of size k.","Keep k largest; root is answer. Or quickselect.","push; if size>k pop; return top"]),
    L("Top K Frequent Elements","top-k-frequent-elements","med","heap",["Count then heap / bucket sort.","Bucket by frequency for O(n).","freq map; bucket[count].push; collect from high"]),
    L("Last Stone Weight","last-stone-weight","easy","heap",["Max-heap smash two biggest.","Pop two, push difference.","while size>1: a=pop,b=pop; if a!=b push a-b"]),
  ]},
  { d: "Day 4 — Heaps", n: "", q: [
    L("K Closest Points to Origin","k-closest-points-to-origin","med","heap",["Max-heap of size k by distance.","Keep closest k; or quickselect.","push dist; if size>k pop largest"]),
    L("Task Scheduler","task-scheduler","med","greedy",["Schedule most frequent first.","Fill cooldown gaps with other tasks/idle.","maxFreq drives (maxF-1)*(n+1)+countOfMax"]),
    L("Find Median from Data Stream","find-median-from-data-stream","hard","heap",["Two heaps balance the halves.","Max-heap (low) + min-heap (high), keep balanced.","add, rebalance; median from tops"]),
  ]},
  { d: "Day 5 — Review", n: "", q: [
    L("Merge k Sorted Lists (revise)","merge-k-sorted-lists","hard","heap",["Re-derive the heap merge.","Heap of current heads.","pop min; push its next"]),
    L("Kth Largest Element in a Stream","kth-largest-element-in-a-stream","easy","heap",["Maintain min-heap size k.","Top is the kth largest at any time.","add: push, trim to k, return top"]),
  ]},
]},

{ t: "Week 11", topic: "Graphs", days: [
  { d: "Day 1 — Traversal", n: "BFS/DFS on grids", q: [
    L("Number of Islands","number-of-islands","med","graph",["Flood fill connected land.","Count DFS/BFS launches over '1's.","for '1': count++; sink neighbors"]),
    L("Flood Fill","flood-fill","easy","graph",["DFS/BFS from start cell.","Recolor connected same-color region.","dfs(r,c): if color==old recolor + explore"]),
    L("Rotting Oranges","rotting-oranges","med","graph",["Multi-source BFS.","Start from all rotten; count minutes (levels).","queue all rotten; BFS levels infect fresh"]),
  ]},
  { d: "Day 2", n: "", q: [
    L("Clone Graph","clone-graph","med","graph",["DFS/BFS with a visited map.","Map original->clone; copy edges.","clone(node): if seen return; copy; recurse neighbors"]),
    L("Course Schedule","course-schedule","med","graph",["Cycle detection / topo sort.","Kahn's BFS or DFS colors.","indegree; queue zeros; if processed<n cycle"]),
    L("Course Schedule II","course-schedule-ii","med","graph",["Topological order output.","Kahn's algorithm, record order.","BFS topo; push as indegree hits 0"]),
  ]},
  { d: "Day 3 — Topo / Union-Find", n: "", q: [
    L("Number of Provinces","number-of-provinces","med","graph",["Connected components.","DFS each unvisited node, count.","for each city unvisited: dfs; count++"]),
    L("Pacific Atlantic Water Flow","pacific-atlantic-water-flow","med","graph",["Reverse flow from oceans inward.","BFS/DFS from each ocean edge; intersect.","reachP, reachA from borders; answer = both"]),
    L("Surrounded Regions","surrounded-regions","med","graph",["Mark border-connected O's safe.","Flood from edges, flip the rest.","DFS edge O's->safe; flip remaining O->X"]),
  ]},
  { d: "Day 4 — Shortest path", n: "", q: [
    L("Network Delay Time","network-delay-time","med","graph",["Dijkstra from source.","Min-heap of (dist,node); relax edges.","dist[src]=0; pop min; relax neighbors; answer=max dist"]),
    L("Cheapest Flights Within K Stops","cheapest-flights-within-k-stops","med","graph",["Bellman-Ford limited to k+1 relaxations.","Relax edges k+1 times on a copy.","for k+1 rounds: relax all edges using prev dist"]),
    L("Word Ladder","word-ladder","hard","graph",["BFS over word transformations.","Each one-letter change is an edge.","BFS; generate neighbors by changing each char"]),
  ]},
  { d: "Day 5 — Hard + review", n: "", q: [
    L("Number of Connected Components in an Undirected Graph","number-of-connected-components-in-an-undirected-graph","med","graph",["Union-Find or DFS.","Count distinct roots / DFS launches.","union edges; count unique parents"]),
    L("Redundant Connection","redundant-connection","med","graph",["Union-Find detects the cycle edge.","The edge connecting already-unioned nodes.","for edge: if find(u)==find(v) return edge; else union"]),
  ]},
]},

{ t: "Week 12", topic: "Dynamic Programming + Greedy", days: [
  { d: "Day 1 — 1D DP", n: "", q: [
    L("Climbing Stairs","climbing-stairs","easy","dp",["Fibonacci recurrence.","ways(n)=ways(n-1)+ways(n-2).","two vars rolling sum"]),
    L("House Robber","house-robber","med","dp",["Take or skip each house.","dp[i]=max(dp[i-1], dp[i-2]+nums[i]).","rob=max(skip, take+prevPrev)"]),
    L("House Robber II","house-robber-ii","med","dp",["Circular — two linear runs.","Max of robbing [0..n-2] vs [1..n-1].","max(rob(0,n-2), rob(1,n-1))"]),
  ]},
  { d: "Day 2 — 1D DP", n: "", q: [
    L("Coin Change","coin-change","med","dp",["Unbounded knapsack (min coins).","dp[a]=min over coins of dp[a-coin]+1.","dp[0]=0; for a: dp[a]=min(dp[a-c]+1)"]),
    L("Longest Increasing Subsequence","longest-increasing-subsequence","med","dp",["O(n²) DP or O(n log n) patience.","Binary-search tails array for n log n.","for x: replace first tail>=x, or append"]),
    L("Word Break","word-break","med","dp",["dp over prefixes.","dp[i] true if some j: dp[j] && s[j..i] in dict.","dp[0]=true; dp[i]=any dp[j] && word(j,i)"]),
  ]},
  { d: "Day 3 — 2D / string DP", n: "", q: [
    L("Unique Paths","unique-paths","med","dp",["Grid DP, sum from top+left.","dp[i][j]=dp[i-1][j]+dp[i][j-1].","init edges 1; fill grid"]),
    L("Longest Common Subsequence","longest-common-subsequence","med","dp",["2D table on the two strings.","Match=>+diagonal; else max(up,left).","if a==b dp=1+diag else max(up,left)"]),
    L("Edit Distance","edit-distance","med","dp",["Insert/delete/replace transitions.","Min of three neighbors +1 (0 if match).","dp[i][j]=match? diag : 1+min(ins,del,rep)"]),
  ]},
  { d: "Day 4 — Knapsack / partition", n: "", q: [
    L("Partition Equal Subset Sum","partition-equal-subset-sum","med","dp",["Subset-sum to total/2.","Boolean DP over achievable sums.","dp[s] |= dp[s-num] (iterate sums descending)"]),
    L("Target Sum","target-sum","med","dp",["Reduce to subset-sum count.","Find subset with sum=(total+target)/2.","count ways dp[s]+=dp[s-num]"]),
    L("Best Time to Buy and Sell Stock with Cooldown","best-time-to-buy-and-sell-stock-with-cooldown","med","dp",["State machine: hold/sold/rest.","Track three states transitioning daily.","hold=max(hold, rest-price); sold=hold+price; rest=max(rest,sold)"]),
  ]},
  { d: "Day 5 — Greedy + finish 🎉", n: "You made it!", q: [
    L("Jump Game","jump-game","med","greedy",["Track farthest reachable.","If i>reach you're stuck.","reach=max(reach,i+nums[i]); fail if i>reach"]),
    L("Jump Game II","jump-game-ii","med","greedy",["BFS-like level jumps.","Extend current jump's range, count jumps.","when i==curEnd: jumps++; curEnd=farthest"]),
    L("Gas Station","gas-station","med","greedy",["If total>=0 a start exists.","Reset start when tank goes negative.","tank+=g-c; if tank<0 start=i+1,tank=0"]),
    L("Partition Labels","partition-labels","med","greedy",["Last occurrence defines the cut.","Extend window to last index of each char.","end=max(end,last[c]); if i==end cut"]),
  ]},
]},
];

module.exports = { WEEKS };
