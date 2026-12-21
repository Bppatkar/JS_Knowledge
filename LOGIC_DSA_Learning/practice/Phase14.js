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

//! Leetcode 151. Reverse Words in a String
var reverseWords = function (s) {
  s = s.trim();
  let words = s.split(/\s+/);
  // string looks like - "the sky is blue" => ["the", "sky", "is", "blue"]
  let left = 0, right = words.length - 1;

  while (left <= right) {
    // [words[left], words[right]] = [words[right], words[left]];
    let temp = words[left];
    words[left] = words[right];
    words[right] = temp;
    left++;
    right--;
  }
  return words.join(' ');
}

var reverseWords2 = function (s) {
  return s.trim().split(/\s+/).reverse().join(' ');
}