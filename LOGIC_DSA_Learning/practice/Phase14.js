//! String {Advanced} - Phase 14

//! Leetcode 921. Minimum Add to Make Parentheses Valid
var minAddToMakeValid = function (s) {
  // we use bracket openCount and needBracketCount to keep track of the number of open brackets and the number of brackets we need to add

  let openCount = 0;
  let needBracketCount = 0;

  for (let ch of s) {
    if (ch === '(') {
      openCount++;
    } else {
      // when we encounter a closing bracket, we check if openCount is 0 and we need to add a bracket to make it valid
      if (openCount === 0) {
        ++needBracketCount;
      } else {
        openCount--; // if openCount is not 0, we can just decrement it
      }
    }
  }
  return openCount + needBracketCount; // we return the sum of openCount and needBracketCount to get the total number of brackets we need to add
}