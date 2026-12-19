# 🌈 ADVANCED DATA STRUCTURES — COMPLETE DEEP DIVE 🌈


# <span style="color:#FF6347">📚 PART 1 — TRIE (Prefix Tree)</span>

## <span style="color:#1E90FF">🌳 TRIE KYA HAI?</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

**Trie** (pronounced "try") ek **tree-based data structure** hai jo **strings** ko store karta hai — har node ek **character** represent karta hai, aur root se leaf tak ka path ek **word** banata hai.

**Real life examples:**

- 📖 Dictionary — word dhundhna, prefix check karna
- 🔍 Search bar — autocomplete (jaise Google)
- 📱 T9 keyboard — phone pe typing
- 🚫 Spam filter — banned words detect

**Main Use:** **Prefix-based** operations — `O(L)` me insert/search (L = word length).

</div>

---

## <span style="color:#32CD32">⚡ TRIE KA STRUCTURE</span>

<div style="background-color:#0d3320; padding:15px; border-radius:10px; border-left:5px solid #32CD32;">

**Words:** `["cat", "car", "cart", "dog"]`

```text
                (root)
              /    |    \
             c     d     ...
            /       \
           a         o
          / \         \
         t   r         g*
         *   |         
             t*        
             
* = end of word
```

**Dhyaan de:**

- Har node ek **character** store karta hai
- Root khaali hota hai
- Ek node pe **multiple children** ho sakte hain
- `isEnd` flag se pata chalta hai ki word khatam hua

</div>

---

## <span style="color:#FFD700">📐 TRIE NODE STRUCTURE</span>

<div style="background-color:#2d2d0d; padding:15px; border-radius:10px; border-left:5px solid #FFD700;">

```javascript
class TrieNode {
  constructor() {
    this.children = {};   // Character → TrieNode
    this.isEnd = false;   // Word ends here?
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }
}
```

**Alternative — Array of 26 (for lowercase only):**

```javascript
class TrieNode {
  constructor() {
    this.children = new Array(26).fill(null);
    this.isEnd = false;
  }
}

// char index = char.charCodeAt(0) - 'a'.charCodeAt(0)
```

**Kaunsa use kare?**

- **HashMap/Object** → any characters, sparse
- **Array of 26** → only lowercase, dense, fast

</div>

---

## <span style="color:#9370DB">💻 TRIE OPERATIONS</span>

### <span style="color:#FF69B4">🔍 1. Insert</span>

```javascript
insert(word) {
  let node = this.root;
  for (let ch of word) {
    if (!node.children[ch]) {
      node.children[ch] = new TrieNode();
    }
    node = node.children[ch];
  }
  node.isEnd = true;
}
```

**Time:** `O(L)` · **Space:** `O(L)` (new nodes)

### <span style="color:#FF69B4">🔍 2. Search (Exact Word)</span>

```javascript
search(word) {
  let node = this.root;
  for (let ch of word) {
    if (!node.children[ch]) return false;
    node = node.children[ch];
  }
  return node.isEnd;
}
```

**Time:** `O(L)`

### <span style="color:#FF69B4">🔍 3. StartsWith (Prefix Check)</span>

```javascript
startsWith(prefix) {
  let node = this.root;
  for (let ch of prefix) {
    if (!node.children[ch]) return false;
    node = node.children[ch];
  }
  return true;  // Prefix mile, word end hona zaroori nahi
}
```

**Time:** `O(L)`

**Key Difference:**

- `search("cat")` → true only if `cat` word stored
- `startsWith("cat")` → true if `cat`, `catapult`, `cats` — koi bhi

---

## <span style="color:#FF4500">🎯 TRIE KE PATTERNS</span>

### <span style="color:#FFD700">Pattern 1 — Insert & Search</span>

<div style="background-color:#3d1a0d; padding:15px; border-radius:10px; border-left:5px solid #FF4500;">

**LC 208 — Implement Trie (Prefix Tree)**

```javascript
class Trie {
  constructor() {
    this.root = { children: {}, isEnd: false };
  }

  insert(word) {
    let node = this.root;
    for (let ch of word) {
      if (!node.children[ch]) node.children[ch] = { children: {}, isEnd: false };
      node = node.children[ch];
    }
    node.isEnd = true;
  }

  search(word) {
    let node = this.root;
    for (let ch of word) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return node.isEnd;
  }

  startsWith(prefix) {
    let node = this.root;
    for (let ch of prefix) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return true;
  }
}
```

</div>

### <span style="color:#FFD700">Pattern 2 — Word Dictionary with Wildcard (LC 211)</span>

<div style="background-color:#3d1a0d; padding:15px; border-radius:10px; border-left:5px solid #FF4500;">

**Problem:** `.` kisi bhi character se match kare.

**Idea:** Recursion use karo jab `.` mile — saare children try karo.

```javascript
class WordDictionary {
  constructor() {
    this.root = { children: {}, isEnd: false };
  }

  addWord(word) {
    let node = this.root;
    for (let ch of word) {
      if (!node.children[ch]) node.children[ch] = { children: {}, isEnd: false };
      node = node.children[ch];
    }
    node.isEnd = true;
  }

  search(word) {
    function dfs(node, i) {
      if (i === word.length) return node.isEnd;

      let ch = word[i];
      if (ch === '.') {
        // Try all children
        for (let key in node.children) {
          if (dfs(node.children[key], i + 1)) return true;
        }
        return false;
      } else {
        if (!node.children[ch]) return false;
        return dfs(node.children[ch], i + 1);
      }
    }
    return dfs(this.root, 0);
  }
}
```

</div>

### <span style="color:#FFD700">Pattern 3 — Word Search II (LC 212) ⭐</span>

<div style="background-color:#3d1a0d; padding:15px; border-radius:10px; border-left:5px solid #FF4500;">

**Problem:** Grid me saare words dhundho jo dictionary me hain.

**Idea:** Trie banao saare words ka. Phir grid pe DFS + Trie traversal.

```javascript
function findWords(board, words) {
  // Trie banao
  let root = { children: {}, word: null };
  for (let word of words) {
    let node = root;
    for (let ch of word) {
      if (!node.children[ch]) node.children[ch] = { children: {}, word: null };
      node = node.children[ch];
    }
    node.word = word;
  }

  let rows = board.length, cols = board[0].length;
  let result = [];
  let dirs = [[0,1],[0,-1],[1,0],[-1,0]];

  function dfs(r, c, node) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;

    let ch = board[r][c];
    if (ch === '#' || !node.children[ch]) return;

    let next = node.children[ch];
    if (next.word) {
      result.push(next.word);
      next.word = null;  // Duplicate avoid
    }

    board[r][c] = '#';  // Mark visited
    for (let [dr, dc] of dirs) dfs(r + dr, c + dc, next);
    board[r][c] = ch;   // Backtrack
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dfs(r, c, root);
    }
  }
  return result;
}
```

**Time:** `O(m × n × 4^L)` where `L` = max word length

**Key Insight:** Trie se DFS pruning — jaise hi `node.children[ch]` nahi mila, wahi ruk jao.

</div>

### <span style="color:#FFD700">Pattern 4 — Autocomplete / Suggestions</span>

<div style="background-color:#3d1a0d; padding:15px; border-radius:10px; border-left:5px solid #FF4500;">

**Idea:** Prefix pe pahuncho, phir DFS karke saare words collect karo.

```javascript
function autocomplete(trie, prefix) {
  let node = trie.root;
  for (let ch of prefix) {
    if (!node.children[ch]) return [];
    node = node.children[ch];
  }

  let result = [];
  function dfs(curr, path) {
    if (curr.isEnd) result.push(prefix + path);
    for (let ch in curr.children) {
      dfs(curr.children[ch], path + ch);
    }
  }
  dfs(node, "");
  return result;
}
```

</div>

### <span style="color:#FFD700">Pattern 5 — Maximum XOR (Bitwise Trie)</span>

<div style="background-color:#3d1a0d; padding:15px; border-radius:10px; border-left:5px solid #FF4500;">

**LC 421 — Maximum XOR of Two Numbers**

**Idea:** Numbers ko **binary** me store karo Trie me. Har number ke liye **opposite bit** prefer karo maximum XOR ke liye.

```javascript
function findMaximumXOR(nums) {
  let root = {};
  // Insert all numbers in bitwise trie
  for (let num of nums) {
    let node = root;
    for (let i = 31; i >= 0; i--) {
      let bit = (num >> i) & 1;
      if (!node[bit]) node[bit] = {};
      node = node[bit];
    }
  }

  let maxXOR = 0;
  for (let num of nums) {
    let node = root, currXOR = 0;
    for (let i = 31; i >= 0; i--) {
      let bit = (num >> i) & 1;
      let opposite = 1 - bit;
      if (node[opposite]) {
        currXOR |= (1 << i);
        node = node[opposite];
      } else {
        node = node[bit];
      }
    }
    maxXOR = Math.max(maxXOR, currXOR);
  }
  return maxXOR;
}
```

**Time:** `O(n × 32)` = `O(n)`

**Use Cases:**

- Maximum XOR pair
- Maximum XOR subarray
- IP routing (longest prefix match)

</div>

---

## <span style="color:#32CD32">📊 TRIE COMPLEXITY SUMMARY</span>

<div style="background-color:#0d3320; padding:15px; border-radius:10px; border-left:5px solid #32CD32;">

| Operation | Time | Space |
|:---|:---:|:---:|
| **Insert** | `O(L)` | `O(L)` new nodes |
| **Search** | `O(L)` | `O(1)` |
| **StartsWith** | `O(L)` | `O(1)` |
| **Delete** | `O(L)` | `O(1)` |
| **Auto-complete** | `O(L + K)` | `O(K)` (K = results) |
| **Build Trie** | `O(N × L)` | `O(N × L)` |

**`L` = word length, `N` = number of words**

### 🔑 Trie vs HashMap

| Aspect | Trie | HashMap |
|:---|:---|:---|
| **Exact search** | `O(L)` | `O(1)` avg |
| **Prefix search** | ✅ `O(L)` | ❌ `O(N × L)` |
| **Sorted order** | ✅ Naturally | ❌ |
| **Space** | High (shared prefixes) | Low |
| **Use** | Prefix ops, autocomplete | Exact lookup |

</div>

---

## <span style="color:#00FA9A">💻 TRIE — MUST-KNOW LEETCODE PROBLEMS</span>

| # | Problem | Pattern |
|:---:|:---|:---|
| **208** | Implement Trie | Basics |
| **211** | Word Dictionary (wildcard) | DFS |
| **212** | Word Search II | Trie + Grid DFS |
| **648** | Replace Words | Prefix search |
| **1268** | Search Suggestions | Trie + DFS |
| **421** | Maximum XOR | Bitwise Trie |
| **677** | Map Sum Pairs | Trie + sum |
| **720** | Longest Word in Dictionary | Trie + DFS |
| **1032** | Stream of Characters | Trie reverse |
| **1858** | Longest Word with All Prefixes | Trie DFS |

---

---

# <span style="color:#FF6347">📚 PART 2 — DP + ARRAY (Advanced)</span>

## <span style="color:#1E90FF">🎯 KADANE'S VARIATIONS</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 1. Maximum Subarray (Basic)

```javascript
function maxSubArray(nums) {
  let curr = nums[0], max = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    max = Math.max(max, curr);
  }
  return max;
}
```

### 🔹 2. Maximum Product Subarray (LC 152)

**Farak:** Negative numbers ka dhyan rakh — product flip ho jata hai.

```javascript
function maxProduct(nums) {
  let maxProd = nums[0], minProd = nums[0], result = nums[0];

  for (let i = 1; i < nums.length; i++) {
    let temp = maxProd;
    maxProd = Math.max(nums[i], nums[i] * maxProd, nums[i] * minProd);
    minProd = Math.min(nums[i], nums[i] * temp, nums[i] * minProd);
    result = Math.max(result, maxProd);
  }
  return result;
}
```

**Idea:** Dono **max aur min** track karo — kyunki negative × negative = positive.

### 🔹 3. Maximum Subarray Circular (LC 918)

**Do cases:**

- Normal max subarray
- Circular max = Total - Min subarray

```javascript
function maxSubarraySumCircular(nums) {
  let total = 0;
  let maxSum = -Infinity, minSum = Infinity;
  let currMax = 0, currMin = 0;

  for (let x of nums) {
    total += x;
    currMax = Math.max(x, currMax + x);
    maxSum = Math.max(maxSum, currMax);
    currMin = Math.min(x, currMin + x);
    minSum = Math.min(minSum, currMin);
  }

  if (maxSum < 0) return maxSum;  // All negative
  return Math.max(maxSum, total - minSum);
}
```

</div>

---

## <span style="color:#1E90FF">🎯 PREFIX SUM + HASHMAP</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Subarray Sum = K (LC 560)

```javascript
function subarraySum(nums, k) {
  let map = new Map([[0, 1]]);  // prefix sum 0 has count 1
  let sum = 0, count = 0;

  for (let x of nums) {
    sum += x;
    if (map.has(sum - k)) count += map.get(sum - k);
    map.set(sum, (map.get(sum) || 0) + 1);
  }
  return count;
}
```

### 🔹 Subarray Sum Divisible by K (LC 974)

**Idea:** Prefix sum ka **mod K** track karo.

```javascript
function subarraysDivByK(nums, k) {
  let map = new Map([[0, 1]]);
  let sum = 0, count = 0;

  for (let x of nums) {
    sum += x;
    let mod = ((sum % k) + k) % k;  // Positive mod
    if (map.has(mod)) count += map.get(mod);
    map.set(mod, (map.get(mod) || 0) + 1);
  }
  return count;
}
```

### 🔹 Continuous Subarray Sum (LC 523)

**Idea:** Mod K ka prefix sum track karo, aur index store karo.

```javascript
function checkSubarraySum(nums, k) {
  let map = new Map([[0, -1]]);
  let sum = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    let mod = sum % k;
    if (map.has(mod)) {
      if (i - map.get(mod) >= 2) return true;
    } else {
      map.set(mod, i);
    }
  }
  return false;
}
```

</div>

---

## <span style="color:#1E90FF">🎯 MONOTONIC STACK (Array Problems)</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Next Greater Element (LC 496, 503)

```javascript
function nextGreater(nums) {
  let result = new Array(nums.length).fill(-1);
  let stack = [];  // indices

  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}
```

### 🔹 Largest Rectangle in Histogram (LC 84)

```javascript
function largestRectangleArea(heights) {
  let stack = [], maxArea = 0;
  heights.push(0);  // Sentinel

  for (let i = 0; i < heights.length; i++) {
    while (stack.length && heights[stack[stack.length - 1]] > heights[i]) {
      let h = heights[stack.pop()];
      let w = stack.length ? i - stack[stack.length - 1] - 1 : i;
      maxArea = Math.max(maxArea, h * w);
    }
    stack.push(i);
  }
  return maxArea;
}
```

### 🔹 Trapping Rain Water (LC 42)

```javascript
function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0, water = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
      right--;
    }
  }
  return water;
}
```

</div>

---

## <span style="color:#1E90FF">🎯 INTERVAL / MEETING PATTERNS</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Merge Intervals (LC 56)

```javascript
function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  let result = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    let last = result[result.length - 1];
    if (intervals[i][0] <= last[1]) {
      last[1] = Math.max(last[1], intervals[i][1]);
    } else {
      result.push(intervals[i]);
    }
  }
  return result;
}
```

### 🔹 Insert Interval (LC 57)

```javascript
function insert(intervals, newInterval) {
  let result = [], i = 0;

  // Before overlap
  while (i < intervals.length && intervals[i][1] < newInterval[0]) {
    result.push(intervals[i++]);
  }

  // Merge overlaps
  while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
    i++;
  }
  result.push(newInterval);

  // After
  while (i < intervals.length) result.push(intervals[i++]);

  return result;
}
```

</div>

---

## <span style="color:#1E90FF">🎯 SLIDING WINDOW (Advanced)</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Minimum Window Substring (LC 76)

```javascript
function minWindow(s, t) {
  let need = {}, have = {};
  for (let ch of t) need[ch] = (need[ch] || 0) + 1;

  let required = Object.keys(need).length;
  let formed = 0;
  let left = 0, minLen = Infinity, minStart = 0;

  for (let right = 0; right < s.length; right++) {
    let ch = s[right];
    have[ch] = (have[ch] || 0) + 1;
    if (need[ch] && have[ch] === need[ch]) formed++;

    while (formed === required) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        minStart = left;
      }
      let leftCh = s[left];
      have[leftCh]--;
      if (need[leftCh] && have[leftCh] < need[leftCh]) formed--;
      left++;
    }
  }
  return minLen === Infinity ? "" : s.slice(minStart, minStart + minLen);
}
```

### 🔹 Longest Substring with At Most K Distinct

```javascript
function lengthOfLongestSubstringKDistinct(s, k) {
  let map = new Map();
  let left = 0, max = 0;

  for (let right = 0; right < s.length; right++) {
    map.set(s[right], (map.get(s[right]) || 0) + 1);

    while (map.size > k) {
      map.set(s[left], map.get(s[left]) - 1);
      if (map.get(s[left]) === 0) map.delete(s[left]);
      left++;
    }
    max = Math.max(max, right - left + 1);
  }
  return max;
}
```

</div>

---

## <span style="color:#1E90FF">🎯 CYCLIC SORT (Index-Based Array)</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

**Kab use:** Array me numbers `1..n` range me ho, aur **missing/duplicate** dhundhna ho.

**Idea:** Har number ko uske **correct index** pe rakho (`nums[i]` → index `nums[i] - 1`).

### 🔹 First Missing Positive (LC 41)

```javascript
function firstMissingPositive(nums) {
  let n = nums.length;

  // Place each number at its correct index
  for (let i = 0; i < n; i++) {
    while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      let correctIdx = nums[i] - 1;
      [nums[i], nums[correctIdx]] = [nums[correctIdx], nums[i]];
    }
  }

  // Find first missing
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return n + 1;
}
```

### 🔹 Find All Duplicates (LC 442)

```javascript
function findDuplicates(nums) {
  let result = [];
  for (let i = 0; i < nums.length; i++) {
    let idx = Math.abs(nums[i]) - 1;
    if (nums[idx] < 0) result.push(idx + 1);
    else nums[idx] = -nums[idx];
  }
  return result;
}
```

</div>

---

## <span style="color:#00FA9A">💻 DP + ARRAY — MUST-KNOW PROBLEMS</span>

| # | Problem | Pattern |
|:---:|:---|:---|
| **53** | Maximum Subarray | Kadane |
| **152** | Maximum Product Subarray | Kadane 2D |
| **918** | Max Subarray Circular | Kadane variant |
| **560** | Subarray Sum = K | Prefix + HashMap |
| **974** | Divisible by K | Prefix mod |
| **523** | Continuous Subarray Sum | Prefix mod + index |
| **42** | Trapping Rain Water | Two pointer / Stack |
| **84** | Largest Rectangle | Monotonic stack |
| **85** | Maximal Rectangle | Stack + DP |
| **239** | Sliding Window Max | Monotonic Deque |
| **76** | Min Window Substring | Sliding window |
| **41** | First Missing Positive | Cyclic sort |
| **442** | Find All Duplicates | Marking |
| **128** | Longest Consecutive | HashSet |

---

---

# <span style="color:#FF6347">📚 PART 3 — STRING (Advanced)</span>

## <span style="color:#1E90FF">🎯 KMP ALGORITHM (Pattern Matching)</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

**KMP** = Knuth-Morris-Pratt — `O(n + m)` me pattern search (naive `O(n × m)`).

**Idea:**

1. **LPS array** banao (Longest Prefix Suffix) pattern ka
2. Mismatch hone pe LPS se **jump** karo — backtrack nahi karo poori tarah

### 🔹 LPS (Longest Prefix Suffix) Array

```javascript
function computeLPS(pattern) {
  let lps = new Array(pattern.length).fill(0);
  let i = 1, j = 0;

  while (i < pattern.length) {
    if (pattern[i] === pattern[j]) {
      lps[i] = j + 1;
      i++; j++;
    } else {
      if (j !== 0) j = lps[j - 1];
      else i++;
    }
  }
  return lps;
}
```

### 🔹 Search

```javascript
function kmpSearch(text, pattern) {
  let lps = computeLPS(pattern);
  let i = 0, j = 0;

  while (i < text.length) {
    if (text[i] === pattern[j]) {
      i++; j++;
    } else {
      if (j !== 0) j = lps[j - 1];
      else i++;
    }
    if (j === pattern.length) return i - j;  // Found at i-j
  }
  return -1;
}
```

**Time:** `O(n + m)` · **Space:** `O(m)`

### 🔹 Example

```text
pattern = "aabaaac"
lps =     [0, 1, 0, 1, 2, 2, 0]
            a a b a a a c
            0 1 0 1 2 2 0
```

**KMP ka Fayda:** Naive `O(n × m)`, KMP `O(n + m)`.

</div>

---

## <span style="color:#1E90FF">🎯 RABIN-KARP (Rolling Hash)</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

**Idea:** String ka **hash** compute karo, sliding window me update karo.

```javascript
function rabinKarp(text, pattern) {
  let n = text.length, m = pattern.length;
  let base = 26, mod = 1e9 + 7;

  let patternHash = 0, textHash = 0, power = 1;

  for (let i = 0; i < m; i++) {
    patternHash = (patternHash * base + pattern.charCodeAt(i)) % mod;
    textHash = (textHash * base + text.charCodeAt(i)) % mod;
    if (i > 0) power = (power * base) % mod;
  }

  for (let i = 0; i <= n - m; i++) {
    if (patternHash === textHash) {
      if (text.slice(i, i + m) === pattern) return i;
    }
    if (i < n - m) {
      textHash = (textHash - text.charCodeAt(i) * power % mod + mod) % mod;
      textHash = (textHash * base + text.charCodeAt(i + m)) % mod;
    }
  }
  return -1;
}
```

**Time:** `O(n + m)` average

</div>

---

## <span style="color:#1E90FF">🎯 Z-ALGORITHM</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

**Z-array:** `z[i]` = length of longest substring starting at `i` that matches prefix.

```javascript
function zArray(s) {
  let n = s.length;
  let z = new Array(n).fill(0);
  let l = 0, r = 0;

  for (let i = 1; i < n; i++) {
    if (i < r) z[i] = Math.min(r - i, z[i - l]);
    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] > r) {
      l = i;
      r = i + z[i];
    }
  }
  return z;
}
```

**Pattern search:** `pattern + "$" + text` pe Z-algorithm lagao. Jahan `z[i] === pattern.length` mile, wahan match.

</div>

---

## <span style="color:#1E90FF">🎯 ANAGRAM PATTERNS</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Valid Anagram (LC 242)

```javascript
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  let count = {};
  for (let ch of s) count[ch] = (count[ch] || 0) + 1;
  for (let ch of t) {
    if (!count[ch]) return false;
    count[ch]--;
  }
  return true;
}
```

### 🔹 Group Anagrams (LC 49)

```javascript
function groupAnagrams(strs) {
  let map = new Map();
  for (let s of strs) {
    let key = s.split("").sort().join("");
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return [...map.values()];
}
```

**Optimized Key (Count-based):**

```javascript
let count = new Array(26).fill(0);
for (let ch of s) count[ch.charCodeAt(0) - 97]++;
let key = count.join("#");
```

### 🔹 Find All Anagrams (LC 438)

```javascript
function findAnagrams(s, p) {
  let result = [];
  let need = new Array(26).fill(0);
  let have = new Array(26).fill(0);

  for (let ch of p) need[ch.charCodeAt(0) - 97]++;

  for (let i = 0; i < s.length; i++) {
    have[s.charCodeAt(i) - 97]++;

    if (i >= p.length) {
      have[s.charCodeAt(i - p.length) - 97]--;
    }

    if (i >= p.length - 1) {
      if (need.join() === have.join()) result.push(i - p.length + 1);
    }
  }
  return result;
}
```

</div>

---

## <span style="color:#1E90FF">🎯 PALINDROME PATTERNS</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Longest Palindromic Substring (LC 5) — Expand Around Center

```javascript
function longestPalindrome(s) {
  let start = 0, maxLen = 1;

  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      if (r - l + 1 > maxLen) {
        maxLen = r - l + 1;
        start = l;
      }
      l--; r++;
    }
  }

  for (let i = 0; i < s.length; i++) {
    expand(i, i);      // Odd length
    expand(i, i + 1);  // Even length
  }
  return s.slice(start, start + maxLen);
}
```

### 🔹 Palindromic Substrings (LC 647)

```javascript
function countSubstrings(s) {
  let count = 0;

  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      count++;
      l--; r++;
    }
  }

  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return count;
}
```

### 🔹 Manacher's Algorithm (Linear)

Advanced — `O(n)` me longest palindromic substring. Zyada deep hai, interview me rarely poochte hain.

</div>

---

## <span style="color:#1E90FF">🎯 STRING DP PATTERNS</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Edit Distance (LC 72)

```javascript
function minDistance(word1, word2) {
  let m = word1.length, n = word2.length;
  let dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}
```

### 🔹 Longest Common Subsequence (LC 1143)

```javascript
function longestCommonSubsequence(text1, text2) {
  let m = text1.length, n = text2.length;
  let dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = 1 + dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[m][n];
}
```

### 🔹 Word Break (LC 139)

```javascript
function wordBreak(s, wordDict) {
  let set = new Set(wordDict);
  let dp = new Array(s.length + 1).fill(false);
  dp[0] = true;

  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && set.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[s.length];
}
```

</div>

---

## <span style="color:#1E90FF">🎯 STACK-BASED STRING PROBLEMS</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Valid Parentheses (LC 20)

```javascript
function isValid(s) {
  let stack = [];
  let map = { ')': '(', '}': '{', ']': '[' };

  for (let ch of s) {
    if (ch === '(' || ch === '{' || ch === '[') {
      stack.push(ch);
    } else {
      if (stack.pop() !== map[ch]) return false;
    }
  }
  return stack.length === 0;
}
```

### 🔹 Decode String (LC 394)

```javascript
function decodeString(s) {
  let stack = [], curr = "", num = 0;

  for (let ch of s) {
    if (ch >= '0' && ch <= '9') {
      num = num * 10 + (+ch);
    } else if (ch === '[') {
      stack.push([curr, num]);
      curr = ""; num = 0;
    } else if (ch === ']') {
      let [prev, count] = stack.pop();
      curr = prev + curr.repeat(count);
    } else {
      curr += ch;
    }
  }
  return curr;
}
```

### 🔹 Remove Duplicate Letters (LC 316) — Monotonic Stack

```javascript
function removeDuplicateLetters(s) {
  let lastIdx = {};
  for (let i = 0; i < s.length; i++) lastIdx[s[i]] = i;

  let stack = [], seen = new Set();

  for (let i = 0; i < s.length; i++) {
    let ch = s[i];
    if (seen.has(ch)) continue;

    while (stack.length && stack[stack.length - 1] > ch && lastIdx[stack[stack.length - 1]] > i) {
      seen.delete(stack.pop());
    }
    stack.push(ch);
    seen.add(ch);
  }
  return stack.join("");
}
```

</div>

---

## <span style="color:#00FA9A">💻 STRING ADVANCED — MUST-KNOW LEETCODE PROBLEMS</span>

| # | Problem | Pattern |
|:---:|:---|:---|
| **28** | Find Index of First Occurrence | KMP |
| **459** | Repeated Substring Pattern | KMP |
| **214** | Shortest Palindrome | KMP |
| **5** | Longest Palindromic Substring | Expand Center |
| **647** | Palindromic Substrings | Expand Center |
| **242** | Valid Anagram | Count |
| **49** | Group Anagrams | Sort / Count key |
| **438** | Find All Anagrams | Sliding window |
| **76** | Min Window Substring | Sliding window |
| **3** | Longest Substring w/o Repeat | Sliding window |
| **72** | Edit Distance | DP |
| **1143** | LCS | DP |
| **139** | Word Break | DP |
| **20** | Valid Parentheses | Stack |
| **394** | Decode String | Stack |
| **316** | Remove Duplicate Letters | Stack |
| **14** | Longest Common Prefix | Vertical scan |
| **68** | Text Justification | Simulation |

---

---

# <span style="color:#FF6347">📚 PART 4 — ADVANCED ARRAY PATTERNS</span>

## <span style="color:#1E90FF">🎯 TWO POINTERS (Advanced)</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 3Sum (LC 15)

```javascript
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  let result = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;  // Skip dup
    let left = i + 1, right = nums.length - 1;

    while (left < right) {
      let sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++; right--;
      } else if (sum < 0) left++;
      else right--;
    }
  }
  return result;
}
```

### 🔹 Container with Most Water (LC 11)

```javascript
function maxArea(height) {
  let left = 0, right = height.length - 1, maxWater = 0;

  while (left < right) {
    let water = Math.min(height[left], height[right]) * (right - left);
    maxWater = Math.max(maxWater, water);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return maxWater;
}
```

### 🔹 Sort Colors (LC 75) — Dutch Flag

```javascript
function sortColors(nums) {
  let low = 0, mid = 0, high = nums.length - 1;

  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++; mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }
}
```

</div>

---

## <span style="color:#1E90FF">🎯 BINARY SEARCH ON ANSWER (Advanced)</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Split Array Largest Sum (LC 410)

```javascript
function splitArray(nums, k) {
  let left = Math.max(...nums), right = nums.reduce((a, b) => a + b, 0);

  while (left < right) {
    let mid = Math.floor((left + right) / 2);
    if (canSplit(nums, k, mid)) right = mid;
    else left = mid + 1;
  }
  return left;
}

function canSplit(nums, k, maxSum) {
  let count = 1, currSum = 0;
  for (let num of nums) {
    currSum += num;
    if (currSum > maxSum) {
      count++;
      currSum = num;
      if (count > k) return false;
    }
  }
  return true;
}
```

### 🔹 Median of Two Sorted Arrays (LC 4)

```javascript
function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) [nums1, nums2] = [nums2, nums1];

  let m = nums1.length, n = nums2.length;
  let left = 0, right = m;

  while (left <= right) {
    let cut1 = Math.floor((left + right) / 2);
    let cut2 = Math.floor((m + n + 1) / 2) - cut1;

    let l1 = cut1 === 0 ? -Infinity : nums1[cut1 - 1];
    let l2 = cut2 === 0 ? -Infinity : nums2[cut2 - 1];
    let r1 = cut1 === m ? Infinity : nums1[cut1];
    let r2 = cut2 === n ? Infinity : nums2[cut2];

    if (l1 > r2) right = cut1 - 1;
    else if (l2 > r1) left = cut1 + 1;
    else {
      if ((m + n) % 2 === 0) return (Math.max(l1, l2) + Math.min(r1, r2)) / 2;
      return Math.max(l1, l2);
    }
  }
}
```

</div>

---

## <span style="color:#1E90FF">🎯 INTERVAL / MATRIX PATTERNS</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 Spiral Matrix (LC 54)

```javascript
function spiralOrder(matrix) {
  let result = [];
  let top = 0, bottom = matrix.length - 1;
  let left = 0, right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    for (let i = left; i <= right; i++) result.push(matrix[top][i]);
    top++;
    for (let i = top; i <= bottom; i++) result.push(matrix[i][right]);
    right--;
    if (top <= bottom) {
      for (let i = right; i >= left; i--) result.push(matrix[bottom][i]);
      bottom--;
    }
    if (left <= right) {
      for (let i = bottom; i >= top; i--) result.push(matrix[i][left]);
      left++;
    }
  }
  return result;
}
```

### 🔹 Rotate Image (LC 48)

```javascript
function rotate(matrix) {
  let n = matrix.length;

  // Transpose
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }

  // Reverse each row
  for (let i = 0; i < n; i++) {
    matrix[i].reverse();
  }
}
```

### 🔹 Set Matrix Zeroes (LC 73)

```javascript
function setZeroes(matrix) {
  let rows = matrix.length, cols = matrix[0].length;
  let firstRowZero = false, firstColZero = false;

  // Check first row/col
  for (let j = 0; j < cols; j++) if (matrix[0][j] === 0) firstRowZero = true;
  for (let i = 0; i < rows; i++) if (matrix[i][0] === 0) firstColZero = true;

  // Mark using first row/col
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }

  // Set zeros
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) {
        matrix[i][j] = 0;
      }
    }
  }

  // First row/col
  if (firstRowZero) for (let j = 0; j < cols; j++) matrix[0][j] = 0;
  if (firstColZero) for (let i = 0; i < rows; i++) matrix[i][0] = 0;
}
```

</div>

---

## <span style="color:#00FA9A">💻 ADVANCED ARRAY — MUST-KNOW LEETCODE PROBLEMS</span>

| # | Problem | Pattern |
|:---:|:---|:---|
| **15** | 3Sum | Two pointer |
| **18** | 4Sum | Two pointer |
| **11** | Container with Water | Two pointer |
| **75** | Sort Colors | Dutch flag |
| **410** | Split Array Largest Sum | BS on answer |
| **4** | Median of Two Sorted | BS on partition |
| **54** | Spiral Matrix | Matrix traversal |
| **48** | Rotate Image | Transpose + reverse |
| **73** | Set Matrix Zeroes | In-place marking |
| **289** | Game of Life | In-place state |
| **31** | Next Permutation | In-place |
| **287** | Find Duplicate Number | Floyd's / BS |

---

---

# <span style="color:#FF6347">📚 PART 5 — ALGORITHM SELECTION GUIDE</span>

## <span style="color:#1E90FF">🔍 KAUNSA ALGORITHM KAB?</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 String Problems

| Situation | Algorithm |
|:---|:---|
| **Pattern search** | KMP / Rabin-Karp |
| **Anagram** | Count array / Sort |
| **Palindrome** | Expand center / Manacher |
| **Prefix search** | Trie |
| **Substring with condition** | Sliding window |
| **String DP** | Edit distance, LCS |

### 🔹 Array Problems

| Situation | Pattern |
|:---|:---|
| **Pair sum** | Two pointer / HashMap |
| **Subarray sum = k** | Prefix sum + HashMap |
| **Max subarray** | Kadane |
| **Next greater** | Monotonic stack |
| **Range query** | Prefix sum / Segment tree |
| **Missing/duplicate** | Cyclic sort |
| **Top K** | Heap |

### 🔹 Advanced Scenarios

| Situation | Data Structure |
|:---|:---|
| **Prefix matching** | Trie |
| **Groups/cycles** | Union-Find |
| **Range min/max query** | Segment tree |
| **Range sum query with updates** | Fenwick tree (BIT) |
| **Order statistics** | Balanced BST / Skip list |

</div>

---

## <span style="color:#FFD700">📊 COMPLEXITY REFERENCE — FINAL</span>

<div style="background-color:#2d2d0d; padding:15px; border-radius:10px; border-left:5px solid #FFD700;">

| Data Structure | Access | Search | Insert | Delete | Space |
|:---|:---:|:---:|:---:|:---:|:---:|
| **Array** | `O(1)` | `O(n)` | `O(n)` | `O(n)` | `O(n)` |
| **Linked List** | `O(n)` | `O(n)` | `O(1)` | `O(1)` | `O(n)` |
| **Stack** | `O(1)` top | `O(n)` | `O(1)` | `O(1)` | `O(n)` |
| **Queue** | `O(1)` front | `O(n)` | `O(1)` | `O(1)` | `O(n)` |
| **HashMap** | — | `O(1)` avg | `O(1)` avg | `O(1)` avg | `O(n)` |
| **HashSet** | — | `O(1)` avg | `O(1)` avg | `O(1)` avg | `O(n)` |
| **BST (balanced)** | `O(log n)` | `O(log n)` | `O(log n)` | `O(log n)` | `O(n)` |
| **BST (skewed)** | `O(n)` | `O(n)` | `O(n)` | `O(n)` | `O(n)` |
| **Heap** | `O(1)` root | `O(n)` | `O(log n)` | `O(log n)` | `O(n)` |
| **Trie** | — | `O(L)` | `O(L)` | `O(L)` | `O(N×L)` |
| **Union-Find** | — | `O(α(n))` | — | — | `O(n)` |

**`α(n)` = inverse Ackermann — almost `O(1)`**

</div>

---

## <span style="color:#9370DB">🎯 KAB KAUNSA DS USE KARE?</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #9370DB;">

| Problem Type | Best DS |
|:---|:---|
| **FIFO order** | Queue |
| **LIFO order** | Stack |
| **Fast lookup** | HashMap |
| **Unique elements** | HashSet |
| **Sorted dynamic data** | BST / Heap |
| **Min/Max fast** | Heap |
| **Prefix matching** | Trie |
| **Range queries** | Segment tree / BIT |
| **Groups / cycles** | Union-Find |
| **Priority-based** | Priority Queue (Heap) |

</div>

---

---

# <span style="color:#FF6347">📚 PART 6 — SLIDING WINDOW PATTERNS (COMPLETE)</span>

## <span style="color:#1E90FF">🎯 TYPES OF SLIDING WINDOW</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

### 🔹 1. Fixed Size Window

**Template:**

```javascript
let sum = 0;
for (let i = 0; i < n; i++) {
  sum += arr[i];
  if (i >= k) sum -= arr[i - k];
  if (i >= k - 1) result = Math.max(result, sum);
}
```

**Problems:** Maximum sum subarray size K, Average of subarrays

### 🔹 2. Variable Size — Longest Valid

**Template:**

```javascript
let left = 0, maxLen = 0;
for (let right = 0; right < n; right++) {
  // Add arr[right]
  while (!isValid()) {
    // Remove arr[left]
    left++;
  }
  maxLen = Math.max(maxLen, right - left + 1);
}
```

**Problems:** Longest substring without repeating, Longest with K distinct

### 🔹 3. Variable Size — Smallest Valid

**Template:**

```javascript
let left = 0, minLen = Infinity;
for (let right = 0; right < n; right++) {
  // Add arr[right]
  while (isValid()) {
    minLen = Math.min(minLen, right - left + 1);
    // Remove arr[left]
    left++;
  }
}
```

**Problems:** Minimum window substring, Smallest subarray sum ≥ K

### 🔹 4. Sliding Window with Deque (Max/Min)

**Problems:** Sliding window maximum, shortest subarray sum ≥ K

</div>

---

## <span style="color:#00FA9A">💻 SLIDING WINDOW — KEY PROBLEMS</span>

| # | Problem | Type |
|:---:|:---|:---|
| **643** | Maximum Average Subarray I | Fixed |
| **3** | Longest Substring w/o Repeat | Variable longest |
| **76** | Minimum Window Substring | Variable smallest |
| **239** | Sliding Window Maximum | Deque |
| **424** | Longest Repeating Character | Variable |
| **567** | Permutation in String | Fixed + count |
| **438** | Find All Anagrams | Fixed + count |
| **1004** | Max Consecutive Ones III | Variable |
| **992** | Subarrays with K Different | Variable count |
| **209** | Min Size Subarray Sum | Variable smallest |
| **862** | Shortest Subarray Sum ≥ K | Deque |

---

---

# <span style="color:#FF6347">📚 PART 7 — BIT MANIPULATION (BONUS)</span>

## <span style="color:#1E90FF">🎯 BIT OPERATIONS</span>

<div style="background-color:#1a1a2e; padding:15px; border-radius:10px; border-left:5px solid #1E90FF;">

| Operation | Symbol | Matlab |
|:---|:---:|:---|
| **AND** | `&` | Both 1 → 1 |
| **OR** | `\|` | Either 1 → 1 |
| **XOR** | `^` | Different → 1 |
| **NOT** | `~` | Flip all bits |
| **Left Shift** | `<<` | Multiply by 2 |
| **Right Shift** | `>>` | Divide by 2 |

### 🔹 Common Bit Tricks

```javascript
// Check if odd
(n & 1) === 1

// Check if power of 2
(n > 0) && (n & (n - 1)) === 0

// Get i-th bit
(n >> i) & 1

// Set i-th bit
n | (1 << i)

// Clear i-th bit
n & ~(1 << i)

// Toggle i-th bit
n ^ (1 << i)

// Count set bits
function countBits(n) {
  let count = 0;
  while (n) { count += n & 1; n >>= 1; }
  return count;
}

// Lowest set bit
n & -n
```

### 🔹 XOR Properties

- `a ^ a = 0`
- `a ^ 0 = a`
- `a ^ b ^ a = b`

**Use:** Find single number, find missing number.

```javascript
function singleNumber(nums) {
  let result = 0;
  for (let num of nums) result ^= num;
  return result;
}
```

</div>

---

## <span style="color:#00FA9A">💻 BIT MANIPULATION — KEY PROBLEMS</span>

| # | Problem | Pattern |
|:---:|:---|:---|
| **136** | Single Number | XOR |
| **137** | Single Number II | Bit count |
| **191** | Number of 1 Bits | Count |
| **338** | Counting Bits | DP |
| **231** | Power of Two | Bit trick |
| **268** | Missing Number | XOR |
| **190** | Reverse Bits | Bit ops |
| **371** | Sum of Two Integers | XOR + AND |
| **201** | Range Bitwise AND | Bit ops |
| **78** | Subsets | Bitmask |

---

---

# <span style="color:#FF6347">📚 PART 8 — FINAL SUMMARY</span>

<div style="background-color:#0d3320; padding:15px; border-radius:10px; border-left:5px solid #32CD32;">

### 🔹 Trie

1. **Prefix tree** — character-based
2. **`O(L)` insert/search**
3. **Use:** Autocomplete, word search, XOR
4. **Bitwise Trie** — XOR problems

### 🔹 DP + Array

1. **Kadane** — max subarray
2. **Prefix sum + HashMap** — subarray sum = K
3. **Monotonic stack** — next greater, histogram
4. **Cyclic sort** — missing/duplicate in 1..n
5. **Interval patterns** — merge, insert

### 🔹 String Advanced

1. **KMP** — `O(n+m)` pattern search
2. **Rabin-Karp** — rolling hash
3. **Z-algorithm** — prefix match
4. **Expand center** — palindromes
5. **Monotonic stack** — remove duplicates
6. **Sliding window** — substrings

### 🔹 Algorithm Selection

| Problem | Algorithm |
|:---|:---|
| Prefix matching | Trie |
| Subarray sum | Prefix sum |
| Max subarray | Kadane |
| Next greater | Monotonic stack |
| Pattern search | KMP |
| Palindrome | Expand center |
| Anagram | Count/Sort |
| Missing/duplicate | Cyclic sort |
| Bit tricks | XOR/AND/OR |

### 🔥 Golden Rules

> **"Prefix → Trie. Substring → Sliding window. Palindrome → Expand center. Pattern → KMP."**

> **"Subarray sum = K → Prefix sum + HashMap"**

> **"Missing/duplicate in 1..n → Cyclic sort"**

> **"Bit manipulation me XOR ka jaadu — `a^a=0`, `a^0=a`"**

</div>
