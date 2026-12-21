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

// without any built-in functions
var reverseWords1 = function (s) {
  let result = "";
  let i = s.length - 1;

  // Scan from right to left, skipping spaces and copying each word.
  while (i >= 0) {
    while (i >= 0 && s[i] === " ") {
      i--;
    }

    if (i < 0) {
      break;
    }

    let end = i;
    while (i >= 0 && s[i] !== " ") {
      i--;
    }

    if (result !== "") {
      result += " ";
    }

    let start = i + 1;
    while (start <= end) {
      result += s[start];
      start++;
    }
  }

  return result;
};

var reverseWords2 = function (s) {
  return s.trim().split(/\s+/).reverse().join(' ');
}
var reverseWords3 = function (s) {

  let wordArr = [];
  let word = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== " ") {
      word += s[i];
    } else {
      if (word.length > 0) {
        wordArr.unshift(word);
        word = "";
      }
    }
  }
  if (word.length > 0) {
    wordArr.unshift(word);
  }
  return wordArr.join(' ');
}

var reverseWords4 = function (s) {
  let wordArr = [];
  let word = "";

  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] !== " ") {
      word += s[i];
    } else {
      if (word.length > 0) {
        wordArr.push(word);
        word = "";
      }
    }
  }
  if (word.length > 0) {
    wordArr.push(word);
  }
  return wordArr.map(word => word.split('').reverse().join('')).join(' ');
}

var reverseWords5 = function (s) {
  s = s.trim() + " ";
  let wordArr = [];
  let word = "";

  for (let ch of s) {
    if (ch !== " ") {
      c
      word += ch;
    } else if (word.length) {
      wordArr.unshift(word);
      word = "";
    }
  }
  return wordArr.join(' ');
}

//! Leetcode 1781. Sum of Beauty of All Substrings
// we have to generate all the substring so it is a O(n^2) solution and then we have to find the beauty of each substring which is O(n) so the overall time complexity is O(n^3)

// we play the smart move, we generate substring with O(n^2) and then we find the beauty of each substring with O(1) using a frequency array of size 26 to keep track of the frequency of each character in the substring and then we find the max and min frequency in the frequency array and then we return the difference between max and min frequency as the beauty of the substring
var beautySum = function (s) {
  let breautySum = 0;
  // generating all the substring
  for (let i = 0; i < s.length; i++) {
    let freqArr = new Array(26).fill(0);
    for (let j = i; j < s.length; j++) {
      // we keep increasing the frequency of char in the frequency array
      let idx = s.charCodeAt(j) - 97;
      freqArr[idx]++;

      // now go to freqArr and find the max and min frequency of the substring
      let maxFreq = 0, minFreq = Infinity;

      // now we find beauty as per question, diff btw max and min
      for (let k = 0; k < 26; k++) {
        if (freqArr[k] > 0) {
          maxFreq = Math.max(maxFreq, freqArr[k]);
          minFreq = Math.min(minFreq, freqArr[k]);
        }
      }

      breautySum += maxFreq - minFreq;
    }
  }
  return breautySum;
}