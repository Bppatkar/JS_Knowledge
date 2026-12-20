//! Dp with Array [Advanced]

//! Leetcode 55. Jump Game
// Approach 1 [Naive Approach - Recursion]
var canJump = function (nums) {
  // Har index se aage pahunchne ke kai possible tareeke ho sakte hain,
  // aur subproblems repeat hote hain; isliye results ko dp mein cache karte hain.

  let dp = new Array(nums.length).fill(undefined);
  if (nums.length === 1) return true; // Sirf ek element hai, toh hum pehle se hi last index par hain.

  function jumpRecursive(idx) {
    if (idx >= nums.length - 1) return true; // Last index (ya uske aage) pahunch gaye, toh success.
    if (nums[idx] === 0) return false; // Yahan se jump nahi kar sakte, aur abhi last index bhi nahi hai.
    if (dp[idx] !== undefined) return dp[idx]; // Is index ka answer pehle calculate hua hai, wahi use karo.

    // jump ko 1 se shuru karte hain, kyunki 0 jump se aage nahi badhenge mtlb jump means 1 bar koodna isilye 1 s start kiya.
    // nums[idx] maximum jump distance hai, isliye har distance 1 se nums[idx] tak try karte hain.
    const maxJump = nums[idx];
    for (let jump = 1; jump <= maxJump; jump++) {
      // Current index idx se jump distance aage jaane par naya index idx + jump hoga.
      if (jumpRecursive(idx + jump)) {
        dp[idx] = true; // Koi ek jump bhi destination tak pahucha de, toh yahan se pahunchna possible hai.
        return true;
      }
    }
    dp[idx] = false; // Saare possible jumps fail hue, toh yahan se destination nahi pahunch sakte.
    return false;
  }
  return jumpRecursive(0); // Index 0 se check karna shuru karo.
}
// Time Complexity: O(n^n) - kyunki har index se maximum jump distance tak ke liye recursive calls ho sakti hain, aur har index ke liye ye process repeat hota hai.
// Space Complexity: O(n) - kyunki hum ek dp array use kar rahe hain jo n elements ko store karta hai.

// [Without Recursion] but TLE
var canJump = function (nums) {
  let end = nums.length - 1;

  function jumpRecursive(start) {

    if (start === end) return true;
    let ans = false;

    for (let jump = 1; jump <= nums[start]; jump++) {
      ans = ans || jumpRecursive(start + jump)
    }
    return ans;
  }
  return jumpRecursive(0);
}
// Time Complexity: O(n^n) - kyunki har index se maximum jump distance tak ke liye recursive calls ho sakti hain, aur har index ke liye ye process repeat hota hai.
// space Complexity: O(n) - kyunki recursion stack mein maximum n calls ho sakti hain.

// [same as above but with memoization]
var canJump = function (nums) {
  if (nums.length === 0) return false;
  if (nums.length === 1) return true;

  let end = nums.length - 1;
  let dp = new Array(nums.length).fill(undefined);
  dp[end] = true; // last index should be cached

  function jumpRecursive(start) {

    if (dp[start] !== undefined) return dp[start];

    if (start === end) return true;
    if (start >= end) return true;
    let ans = false;

    for (let jump = 1; jump <= nums[start]; jump++) {

      ans = ans || jumpRecursive(start + jump)
      if (ans) break;
    }
    dp[start] = ans;
    return ans;
  }
  return jumpRecursive(0);
}
// Time Complexity: O(n^2) - kyunki har index se maximum jump distance tak ke liye recursive calls ho sakti hain, aur har index ke liye ye process repeat hota hai.
// Space Complexity: O(n) - kyunki hum ek dp array use kar rahe hain jo n elements ko store karta hai, aur recursion stack mein maximum n calls ho sakti hain.


// Approach 2 [Greedy Approach]
var canJump = function (nums) {
  // yahan ham greedy rahege bade jump ke liye to reach the end of the array
  // because question is not asking about , how many ways to reach the end, but only asking can we reach the end or not ?

  let lastIdx = nums.length - 1; // last index ko track karte hain
  let farthestJump = 0; // abhi tak ka farthest jump distance track karte hain

  for (let i = 0; i < nums.length; i++) {
    // Current index reachable nahi hai, toh destination tak bhi nahi pahunch sakte. [you can see 2nd example in leetcode , if we reach 0, we cant go further because 0 means no jump possible from that index]
    if (i > farthestJump) return false;

    // ek ek krke har index ka farthest jump distance check karte hain , and maximum wala lenge being greedy
    // agar hama farthest jump, lastIdx ko cross kar jata hai, toh hum last index tak pahunch sakte hain

    farthestJump = Math.max(farthestJump, nums[i] + i); // current index se maximum jump distance calculate karte hain
    if (farthestJump >= lastIdx) return true; // agar farthest jump last index ko cross kar jata hai, toh hum last index tak pahunch sakte hain ya cross karke aage nikal sakte hain, toh return true
  }

  return false; // agar loop khatam hone ke baad bhi last index tak nahi pahunch paaye, toh return false
}
// Time Complexity: O(n) - kyunki hum array ke har element ko ek baar hi visit karte hain
// Space Complexity: O(1) - kyunki hum extra space nahi use kar rahe hain, sirf kuch variables use kiye hain

//! Leetcode 45. Jump Game II
// in above question , we only need to check if we can reach the end or not, but in this question we need to find the minimum number of jumps to reach the end , we can use same greedy approach 
var jump = function (nums) {
  // Humein array ke last index tak pahunchne ke liye minimum jumps count karne hain.

  let lastIdx = nums.length - 1; // Array ka last index, yahi hamara destination hai.
  let farthestJump = 0; // Ab tak kisi bhi index se pahunchne ke liye sabse door ka index.
  let minJump = 0; // Ab tak kiye gaye minimum jumps ko count karta hai.
  let currentJumpEnd = 0; // Current jump range ka end index track karta hai.

  for (let i = 0; i < lastIdx; i++) {
    // Current index se kitni door tak jump kar sakte hain, usko farthestJump mein update karo.
    farthestJump = Math.max(farthestJump, nums[i] + i);

    // Jab loop current jump ke end tak pahunch jaye, tab ek naya jump lena hai.
    if (i >= currentJumpEnd) {
      // first farthestJump hi currentJumpEnd hai, and jab first farthestJump pahuch jaye to hi new currentJumpEnd and minJump update hoga 
      currentJumpEnd = farthestJump;
      minJump++; // Naya jump count mein add karo.
    }
  }
  // Total minimum jumps return karo.
  return minJump;
}

//! Leetcode 1547. Minimum Cost to Cut a Stick
// without using DP, solve using recursion only 
var minCost = function (n, cuts) {
  function dfs(start, end) {
    if (start >= end) return 0; // Agar start aur end same hain ya start end se aage hai, toh koi cost and cut nahi lagegi.
    let minCost = Infinity; // Minimum cost ko initially infinity set karte hain.

    for (let cut of cuts) {
      if (cut > start && cut < end) {
        let currCost = (end - start) + dfs(start, cut) + dfs(cut, end);
        minCost = Math.min(minCost, currCost); // Minimum cost ko update karte hain.
      }
    }
    return minCost === Infinity ? 0 : minCost; // Agar koi valid cut nahi mila, toh cost 0 return karo.
  }
  return dfs(0, n);
}
// that code will give TLE because of recursion and overlapping subproblems, so we can use memoization to optimize it
// we have to memoize minCost

var minCost = function (n, cuts) {
  let dp = {};

  function dfs(start, end) {
    if (start >= end) return 0;
    let minCost = Infinity;

    let key = `${start}-${end}`;
    if (dp[key] !== undefined) return dp[key]; // Agar is range ka answer pehle calculate hua hai, toh wahi use karo.

    for (let cut of cuts) {
      if (cut > start && cut < end) {
        let currCost = (end - start) + dfs(start, cut) + dfs(cut, end);
        minCost = Math.min(minCost, currCost);
      }
    }
    minCost = minCost === Infinity ? 0 : minCost;
    dp[key] = minCost;

    return minCost;
  }
  return dfs(0, n);
}

//! Leetcode 887. Super Egg Drop
var superEggDrop = function (k, n) {
  // hama k eggs and n floors given hai, we have to find minimum number of attempts to reach floor from which egg will break, 

  // we can use 2d array to store egg and moves [moves means, try to drop egg from floor and check if it breaks or not]
  // we do one thing - 1+dp[k][m-1] means , we use 1 move that why 1+,
  // we use [k] means egg is not broken and [m-1]means we used one move

  // same other thing - 1+dp[k-1][m-1] means , we use 1 move that why 1+,
  // we use [k-1] means egg is broken and [m-1]means we used one move

  // thats how we can test egg will break or not, like we reach 1 floor and test - either egg will break or not, how we check
  // 1 + dp[k][m-1] means egg is not broken, so we can use same egg again and check for next floor, and 1 + dp[k-1][m-1] means egg is broken, so we have to use one less egg and check for lower floors

  // now we use 2d array to store egg and moves , or either we can use 1d array to store egg and moves, because we only need previous row to calculate current row, so we can optimize space complexity, here we are using 1d array ok

  let dp = new Array(k + 1).fill(0); // dp[i] means maximum floors we can check with i eggs and m moves

  let moves = 0; // moves means number of attempts we have made

  while (dp[k] < n) {
    moves++; // ek move add karte hain
    for (let i = k; i > 0; i--) {
      dp[i] = 1 + dp[i] + dp[i - 1]; // maximum floors we can check with i eggs and m moves
    }
  }
  return moves; // minimum number of moves to check n floors with k eggs
}

// same solution with 2d array but space complexity will be O(k*m) and time complexity will be O(k*m) where m is number of moves
var superEggDrop = function (k, n) {
  let dp = new Array(k + 1).fill(0).map(() => new Array(n + 1).fill(0)); // dp[i][j] means maximum floors we can check with i eggs and j moves
  let moves = 0;
  while (dp[k][moves] < n) {
    moves++;
    for (let i = 1; i <= k; i++) {
      dp[i][moves] = 1 + dp[i][moves - 1] + dp[i - 1][moves - 1]; // maximum floors we can check with i eggs and moves moves
    }
  }
  return moves; // minimum number of moves to check n floors with k eggs
}