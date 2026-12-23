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
//==============================================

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
//* Brute Force solution
var repeatedStringMatch1 = function (a, b) {
  let count = 1;
  let repeatedStr = a;

  while (repeatedStr.length < b.length) {
    repeatedStr += a;
    ++count;
  }

  if (repeatedStr.includes(b)) return count;

  // handling the case where b is not fully contained in repeatedStr, but can be contained if we add one more a
  repeatedStr += a;
  count++;

  if (repeatedStr.includes(b)) return count;

  return -1;
}

//==============================================

//! solution using KMP Algorithm
function calculateLPS(subStr) {
  // creating empty array of subStr length filled with 0
  let lpsArr = new Array(subStr.length).fill(0);
  let i = 1, j = 0;

  // j i 
  // a a b a a a c
  // 0 1 0 1 2 2 0

  while (i < subStr.length) {
    if (subStr[i] === subStr[j]) {
      // if character matches
      lpsArr[i] = j + 1;
      i++; j++;
    } else {
      // if not matched we move ,i
      // make sure that if anything is mismatch we move back j to its previous matched index/ prefix
      if (j !== 0) {
        j = lpsArr[j - 1];
      } else {
        i++;
      }
    }
  }
  return lpsArr;
}

// LPS bahar se pass kr rhe hai, jisse bar bar calculate na karna pade
const searchStringInString = (str, subStr, lpsArr) => {

  // we put one pointer on str and one on subStr, and check
  // both start with 0 index because we compare from start point
  let i = 0, j = 0;
  while (i < str.length) {
    if (str[i] === subStr[j]) {
      // if matched so we only move i and j
      i++; j++;
    } else {
      // if not matched so we only move i because its has long length and
      // making sure the same thing we do in lpsCalculateTable 
      // if mismatch so we move back j
      if (j !== 0) {
        j = lpsArr[j - 1];
      } else {
        i++;
      }
    }
    // if our j is reached the subStr length means everything matches
    if (j === subStr.length) return true;
  }
  return false;
}

const repeatedStringMatch = (a, b) => {
  // 1. Calculate the LPS array for string b , but only for 1 time, because we can use it for all the repeated string of a
  const lpsArr = calculateLPS(b);

  let repeatedStr = a;
  let count = 1;

  // 2. jab tak repeatedStr ki length b.length+a.length se choti hai, tab tak hum repeatedStr ko a se repeat karte rahenge
  //  (Isse aage jaane par b kabhi match nahi kar sakta agar pehle nahi kiya)

  while (repeatedStr.length < b.length + a.length) {
    if (searchStringInString(repeatedStr, b, lpsArr)) {
      return count;
    }
    repeatedStr += a;
    count++;
  }

  // 3. agar abhi bhi match nahi hua, to ek aur baar repeat karenge, kyunki b ka start a ke end me ho sakta hai [one last time check because condition upar while loop mein < this , na ki <=]
  if (searchStringInString(repeatedStr, b, lpsArr)) {
    return count;
  }

  return -1;
}

//==============================================
// same question with Rabin Karp Algorithm
//! Rabin Karp Algorithm ⭐ [IMP]

/*
 * Rabin-Karp kya hai?
 *
 * Rabin-Karp ek string matching algorithm hai jo hashing (specifically Rolling Hash) ka use karke text mein pattern dhoondhta hai. Iska main idea simple hai:-
 
 *  har character ko baar-baar compare karne ke bajaye, pattern aur  text ke substrings ko ek numeric value (hash) mein convert kar dete hain.
 * Agar dono hash match hote hain, tabhi actual characters check kiye jaate hain, kyunki hash collision ho sakta hai.
 *
 ! Rabin-Karp kaise kaam karta hai?
 *
 * 1. Pattern ka hash calculate karte hain.
 * 2. Text ke pattern jitne length wale pehle substring ka hash calculate
 *    karte hain.
 * 3. Dono hash compare karte hain. Hash match hone par actual substring aur
 *    pattern ko compare karke match confirm karte hain.
 * 
 ! Spurious Hits - it means false alarm, jab hash match ho jaata hai lekin actual substring aur pattern match nahi karte. for ex. text is "abd" and its hash is 1+2+4 =7, and pattern is "adbdabda", hum first rolling hash mein text length ka substring 'adb' check krege to hash aayega 7, so hash match ho jaayega, lekin actual substring 'adb' aur pattern 'abd' match nahi karte. Isliye actual characters ko bhi check karna zaroori hai.
 ? For getting less Suprious Hits, we can use a better hash function like polynomial rolling hash or double hashing. like we can create "abc" as (10^0+1) + (10^1+2) + (10^2+3) = 321, and "acb" as (10^0+1) + (10^1+3) + (10^2+2) = 231, so hash will be different for both strings.

* LARGER THE BASE , LESSER THE SPURIOUS HITS

 ! There is multiple ways to implement better hash function, but we will use simple hash function for now.

 ? Now the problem is a-z is 26 character and A-Z is also 26, so we dont use 26 as a base or 10 as a base like we do above (10^0+1) + (10^1+2) + (10^2+3) = 321, In computer science, we use 256 as a base for hashing because it covers all ASCII characters and Rabin Karp Method suggested this. So we can use 256 as a base for our hash function.

 ! right now, our question is having only small letters, so we can use 26 as a base for our hash function. But if we want to make it more generic, we can use 256 as a base for our hash function.

 ? There is also a concept of Mod - 1e9+7, because if we do (256^0+1) + (256^1+2) + (256^2+3) so calcuation is huge thats why we use mod 1e9+7
 ? which is used so, our number does not exceed the limit of inteagers in our programming languages

 * 4. Window ko ek character aage slide karte hain. Rolling Hash ki madad se
 *    purana hash efficiently update hota hai: pehla character remove aur
 *    naya character add kar dete hain.
 ? like "abc" h hamare pass to 1+2+3=6, and we want to slide the window to "bcd", so we remove 'a' and add 'd', so new hash will be 2+3+4=9, so we can calculate new hash as oldHash - oldChar + newChar = 6 - 1 + 4 = 9, so we can calculate new hash in O(1) time.

 * 5. Ye process poore text mein repeat hota hai.
 *
 * Average time complexity O(N + M) aur worst case O(N * M) hoti hai, jab
 * bahut saare hash collisions ho jaate hain. Space complexity O(1) hoti hai
 * agar ek hi pattern search kar rahe hon.
 */
var repeatedStringMatch2 = function (a, b) {
  let count = 1;
  let repeatedStr = a;

  while (repeatedStr.length < b.length) {
    repeatedStr += a;
    ++count;
  }

  if (rabinKarp(repeatedStr, b)) return count;

  repeatedStr += a;
  count++;

  if (rabinKarp(repeatedStr, b)) return count;

  return -1;
}

// search pattern in text using Rabin Karp Algorithm
function rabinKarp(text, pattern) {
  let base = 256; // base for hashing
  let mod = 1e9 + 7; // mod for hashing to avoid overflow

  let patternHash = 0;
  let windowHash = 0;

  // calculate the hash of pattern and first window of text
  for (let i = 0; i < pattern.length; i++) {
    patternHash = (base * patternHash + pattern.charCodeAt(i)) % mod;
    windowHash = (base * windowHash + text.charCodeAt(i)) % mod;
  }

  // we calculate the power of base to the length of pattern - 1, which is used to remove the leftmost character from the hash
  let power = 1;
  for (let i = 0; i < pattern.length - 1; i++) {
    power = (power * base) % mod;
  }

  // run a loop to slide the window over text and check matches of patternHash and windowHash 
  for (let i = 0; i <= text.length - pattern.length; i++) {
    // check if the hash values match
    if (patternHash === windowHash) {
      // if hash values match, check if the actual strings match
      if (text.slice(i, i + pattern.length) === pattern) {
        return true; // pattern found
      }
    }
    // slide the window by removing the leftmost character and adding the next character
    windowHash = windowHash - (power * text.charCodeAt(i)) % mod;

    if (windowHash < 0) {
      windowHash += mod; // ensure windowHash is non-negative
    }

    // adding the next character to the hash
    windowHash = (windowHash * base + text.charCodeAt(i + pattern.length)) % mod;
  }
  return false; // pattern not found
}

//!Rabin-Karp vs KMP (Knuth-Morris-Pratt)
/*
 * Dono algorithms text mein pattern dhoondhte hain, lekin unka tareeka alag hai:
 *
 * | Feature       | Rabin-Karp                         | KMP                                |
 * |---------------|------------------------------------|------------------------------------|
 * | Core concept  | Rolling hash                       | Prefix-suffix / LPS array          |
 * | Worst-case    | O(N * M), hash collisions ke saath | O(N + M), guaranteed linear time   |
 * | Average time  | O(N + M)                           | O(N + M)                           |
 * | Extra space   | O(1) for a single pattern          | O(M) for the LPS array             |
 * | Best use case | Multiple patterns, plagiarism ya   | Single pattern with strict         |
 * |               | 2D pattern matching                | worst-case guarantee               |
 *
 ! Summary — kab kya use karein?
 * 
 * Multiple patterns, plagiarism detection, ya 2D matching ke liye Rabin-Karp.
 * Ek pattern ko strict worst-case guarantee ke saath dhoondhne ke liye KMP.
 * (N = text ki length, M = pattern ki length.)
 */



