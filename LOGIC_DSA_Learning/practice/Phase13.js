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