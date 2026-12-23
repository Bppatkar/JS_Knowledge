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

//! Leetcode 394. Decode String
var decodeString = function (s) {
  // hame yaha pr nested example diye hue hai, example 2 - 3[a2[c]] -> 3[acc] -> 3 times acc ==> accaccacc
  //! "Whenever we have nested something - think about Recursion"
  // in nested one we have to solve the inner most nested one first
  // we go deeply in nested one with recursion ok
  // when we see a '[' opening bracket , we have go more deeply and solve it 
  // ch has 4 choice, a number, a alphabet, a opening bracket '[' and closing bracket ']'

  // when we see number 12c like this, so dont take only 1, it is twelve 12
  // when we get alphabet , means we can directly add to the answer
  // when we see '[' means - start recursion
  // when we see ']' means return the answer/result


  let i = 0;

  const recursive = () => {
    let num = 0;
    let result = '';

    while (i < s.length) {
      if (s[i] >= '0' && s[i] <= '9') {
        num = num * 10 + Number(s[i]);
      } else if (s[i] >= 'a' && s[i] <= 'z') {
        result += s[i]
      } else if (s[i] === '[') {
        i++;
        let inner = recursive(); //next character se recursion
        result += inner.repeat(num);
        num = 0; // reseting num
        continue; //neeche wale i++ ko skip karne ke liye
      } else {
        i++;
        return result;
      }
      i++;
    }
    return result;
  }
  return recursive();
}

//! Leetcode 38. Count and say
var countAndSay = function (n) {
  let result = '1';
  if (n === 1) return result;

  for (let i = 0; i < n - 1; i++) {
    // ye loop n-1 times chalega according to question

    let tempStr = ''; // yaha isiliye le rhe taki har bar reset ho jaye

    // start with first digit
    let firstOrPrevDigit = result[0];
    let sameDigitCount = 1;

    // j = 1 se suru kr rhe hai, because result[0] already started to track
    for (let j = 1; j < result.length; j++) {
      if (result[j] === firstOrPrevDigit) {
        // it means same digit
        sameDigitCount++;
      } else {
        // diff digit h
        tempStr = tempStr + sameDigitCount + firstOrPrevDigit;

        // new group start
        firstOrPrevDigit = result[j]; // tracking what prevDigit was
        sameDigitCount = 1; // reset
      }
    }
    tempStr = tempStr + sameDigitCount + firstOrPrevDigit;
    result = tempStr;
  }

  return result;
}

//! Leetcode 767. Reorganize String
var reorganizeString = function (s) {
  // Use a frequency map and a max priority queue.
  // Always use the character with the highest remaining frequency.

  const freqMap = {};
  for (const ch of s) {
    freqMap[ch] = (freqMap[ch] || 0) + 1;
  }

  const pq = new MaxPriorityQueueusingHeap();

  for (const ch in freqMap) {
    pq.enqueue(ch, freqMap[ch]);
  }

  let result = "";
  let previous = null;

  while (pq.heap.length > 0) {
    const current = pq.dequeue();

    result += current.val;
    current.priority--;

    if (previous !== null && previous.priority > 0) {
      pq.enqueue(previous.val, previous.priority);
    }

    previous = current;
  }
  // Agar saare characters use nahi hue (kuch previous mein bacha reh gaya),
  // toh reorganize karna possible nahi hai.
  if (result.length !== s.length) return "";

  for (let i = 1; i < result.length; i++) {
    if (result[i] === result[i - 1]) return "";
  }

  return result;
}

class MaxPriorityQueueusingHeap {
  constructor() {
    this.heap = [];
  }

  swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  enqueue(val, priority) {
    this.heap.push({ val, priority });
    this.heapifyUp(this.heap.length - 1);
  }

  heapifyUp(idx) {
    while (idx > 0) {
      const parentIdx = Math.floor((idx - 1) / 2);
      if (this.heap[idx].priority <= this.heap[parentIdx].priority) break;
      this.swap(idx, parentIdx);
      idx = parentIdx;
    }
  }

  dequeue() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const max = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.heapifyDown(0);
    return max;
  }

  heapifyDown(idx) {
    const heapLength = this.heap.length;

    while (true) {
      const left = 2 * idx + 1;
      const right = 2 * idx + 2;
      let largest = idx;

      if (left < heapLength && this.heap[left].priority > this.heap[largest].priority) {
        largest = left;
      }
      if (right < heapLength && this.heap[right].priority > this.heap[largest].priority) {
        largest = right;
      }
      if (largest === idx) break;
      this.swap(idx, largest);
      idx = largest;
    }
  }
}

//! Odd/Even Way to solve the problem
// create freqArr
// fill the even index first and then odd index
// like we found a:4 so we fill even index first, a _ a _ a _ a _
// means at every even index we fill a, then we fill odd index with next char
// like a:4 and b:3, so we fill even index first with a, then odd index with b
// a_a_a_a_b if our string is end we start from 0th index and fill the remaining char like- ababa_a_b looks like this, so we fill the remaining char in the empty index
// simply means - fill the remaining element at remaining even index and then odd index, if we still have remaining char then we fill the remaining char in the empty index
// One special case- if we given n=10 ok, and our freqArr has a elem which has freq > n/2, then we cannot fill the char in the string, so we return empty string
var reorganizeString1 = function (s) {
  let n = s.length;
  let freqArr = {};
  let maxFreq = 0;

  for (let ch of s) {
    freqArr[ch] = (freqArr[ch] || 0) + 1;
    maxFreq = Math.max(maxFreq, freqArr[ch]);
  }

  if (maxFreq > Math.ceil(n / 2)) return ""; // means agar koi char ka freq > n/2, then we cannot fill the char in the string, so we return empty string

  // now we fill the char in the string, we fill the even index first and then odd index
  let result = new Array(n);

  // sorting the freqArr in descending order, so that we can fill the char with highest freq first
  let chars = Object.keys(freqArr).sort((a, b) => freqArr[b] - freqArr[a]);

  let i = 0;
  for (let ch of chars) {
    let count = freqArr[ch];
    while (count > 0) {
      if (i >= n) { i = 1; } // if we reach the end of the string, we start from 1st index
      result[i] = ch;
      count--;
      i += 2;
    }
  }
  return result.join('');
}

//! Leetcode 686. Repeated String Match
//! Rabin Karp Algorithm ⭐ [IMP]
var repeatedStringMatch = function (a, b) { }


