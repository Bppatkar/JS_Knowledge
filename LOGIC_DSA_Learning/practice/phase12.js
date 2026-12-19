//! Trie
/* 
*Defination-  Trie is a tree-like data structure that is used to store strings efficiently, especially when  "prefix based operations" are required.

 - words are stored character by character
 - common prefix are shared among words
 - Each path represents a prefix
 - Some of them are marked as word end to indicate that a word ends at that node

* "It is also known as a 'prefix tree" ." 

!Some Real-life applications of Trie are:
1. Autocomplete feature in search engines and text editors.
2. Spell checking and correction.
3. IP routing (Longest prefix matching).
4. Storing a dictionary of words for word games like Scrabble.
5. Implementing a T9 predictive text input system.

! Why do we need it?

* Question: - How many words start with a given prefix = "ca" from lots of words given to us?
[car, cat, cap, cup, cupboard, cut, cutter, cot]

(root)
   `-- c
       |-- a
       |   |-- r*  (car)
       |   |-- t*  (cat)
       |   `-- p*  (cap)
       |-- u
       |   |-- p*  (cup)
       |   |   `-- b -- o -- a -- r -- d*  (cupboard)
       |   `-- t*  (cut)
       |       `-- t -- e -- r*  (cutter)
       `-- o
           `-- t*  (cot)

* = end of a word

when we create a trie from the above words, we can easily find how many words start with the prefix "ca" by traversing the trie and counting the number of words that share that prefix.

for searching a word in the trie, we can traverse the trie character by character and check if the word exists in the trie or not. [by doing this "Prefix search is very very very fast" ]

now like we have to search a word in trie, like = "cup"

? so we start with root, go to the child node 'c', then go to the child node 'u', then go to the child node 'p', and check if the node is marked as a word end. If it is, then the word "cup" exists in the trie.
----------------------------------------------------------------------

we show same thing in a coding:

Words: [ant, and, at, bat, bu]

(root)
   |-- a
   |   |-- n
   |   |   |-- t* (ant)
   |   |   `-- d* (and)
   |   `-- t* (at)
   `-- b
       |-- a
       |   `-- t* (bat)
       `-- u* (bu)

* = end of a word

to aisa kuch diya hai hame to code neeche dekho, ek class banate hai, jiska naam "TrieNode" hai, jisme hum childNodes aur isEndOfWord ko define karenge.
childNodes ek object hoga jisme hum child nodes ko store karenge aur isEndOfWord ek boolean hoga jo ye indicate karega ki kya ye node kisi word ka end hai ya nahi.

like aboe words [ant, and, at, bat, bu] ye diya hai to 'a' ke child nodes me 'n' aur 't' honge, aur 'b' ke child nodes me 'a' aur 'u' honge.

class TrieNode {
  constructor() {
    this.childNodes = {};
    this.isEndOfWord = false;
  }
}

-------------------------------------
ye upar poora TrieNode tha, mtlb node kon konse hai, 'a', 'n', 't', 'b', 'u' ye sab nodes hai, aur ye childNodes me store honge, aur isEndOfWord ye indicate karega ki kya ye node kisi word ka end hai ya nahi.

but poora Trie kon represent krta hai, "root" ,means root is our starting point to,

ye trie banane ke liye hume ek aur class banani padegi jiska naam "Trie" hoga, jisme hum insert, search aur startsWith methods ko define karenge.

! Trie only need a "Root node" everything start from root node,
 
class Trie {
  constructor() {
    this.root = new TrieNode();
  }
}

root is kind of a TrieNode, jisme childNodes aur isEndOfWord hoga, aur ye root node se hi hum insert, search aur startsWith methods ko call karenge.
-----------------------------------------------------------

! now see how 'Trie' Actually looks like in Object form:
* hamare pass maan lo ye words hai - [ant, and, at, bat, bu] to iska object from kuch is tarah hoga:
 
{
  root: {
    childNodes: {
      a: {
        childNodes: {
          n: {
            childNodes: {
              t: {
                childNodes: {},
                isEndOfWord: true
              }
            },
            isEndOfWord: true
          },
          d: {
            childNodes: {},
            isEndOfWord: true
          }
        },
        isEndOfWord: true
      },
      b: {
        childNodes: {
          a: {
            childNodes: {
              t: {
                childNodes: {},
                isEndOfWord: true
              }
            },
            isEndOfWord: true
          },
          u: {
            childNodes: {},
            isEndOfWord: true
          }
        },
        isEndOfWord: true
      }
    },
    isEndOfWord: false
  }
}

-------------------------------------------------
! Insert, Search and StartsWith or Prefix methods in Trie:

ab maan lo hume ye words insert karne hai - [ant, cat] to hum insert method ko call karenge aur har word ko insert karenge.
 
(root)
    |-- a
    |   |-- n
    |   |   |-- t* (ant)

    |-- c
    |   |-- a
    |   |   |-- t* (cat)
    

     ham ek ek word ko insert krte hai , node banate banate and jab hum last character tak pahuch jate hai to us node ko isEndOfWord = true kar dete hai, mtlb ye node kisi word ka end hai.

     !MIMP - ham koi bhi word aise node mein store nahi krte, ham bs edge pr likh dete hai , like 'a' likh diya and uske child node edge mein 'n' likh diya, aur uske child node edge mein 't' likh diya, and jab hum last character tak pahuch jate hai to us node ko isEndOfWord = true kar dete hai, mtlb ye node kisi word ka end hai. and jab pta krna ho ki koi word exist krta hai ya nahi to hum isEndOfWord ko check karenge, agar true hai to word exist krta hai otherwise nahi. and edges pr jo words likh diye the wo mila kr ek word ban jata hai, like 'a' + 'n' + 't' = 'ant', and ye word exist krta hai kyuki last node ka isEndOfWord = true hai.

    *Insert- ham ek ek character ko traverse krte hai, aur agar wo character already exist krta hai to uske child node pr chalte hai, otherwise new node create krte hai aur uske child node pr chalte hai, and jab last character tak pahuch jate hai to us node ko isEndOfWord = true kar dete hai.

    *Search - ham ek ek character ko traverse krte hai, aur agar wo character exist krta hai to uske child node pr chalte hai, otherwise return false, and jab last character tak pahuch jate hai to us node ka isEndOfWord check karte hai, agar true hai to word exist krta hai otherwise nahi.

    *Prefix - ham ek ek character ko traverse krte hai, aur agar wo character exist krta hai to uske child node pr chalte hai, otherwise return false, and jab last character tak pahuch jate hai to return true, mtlb ye prefix exist krta hai.

    ? Generally these 3 methods are used in Trie, but we can also implement delete method in Trie, but it is a bit complex and not required in most of the cases.

    *Delete - ham ek ek character ko traverse krte hai, aur agar wo character exist krta hai to uske child node pr chalte hai, otherwise return false, and jab last character tak pahuch jate hai to us node ka isEndOfWord check karte hai, agar true hai to word exist krta hai otherwise nahi. and agar word exist krta hai to us node ka isEndOfWord = false kar dete hai, and agar us node ke child nodes empty hai to us node ko delete kar dete hai and backtrack krte hai, and agar parent node ke child nodes empty hai to us node ko delete kar dete hai and backtrack krte hai, and ye process tab tak repeat hota hai jab tak root node tak nahi pahuch jate.


*/

//! Now we Implement Trie [whatever we discussed above] in code:

//! Leetcode Problem - 208. Implement Trie (Prefix Tree) [Medium]

var Trie = function () {
  this.root = {
    children: {},
    isEndofWord: false
  }
};

Trie.prototype.insert = function (word) {
  let curr = this.root;
  for (let char of word) {
    if (!curr.children[char]) {
      curr.children[char] = {
        children: {},
        isEndofWord: false
      }
    }
    curr = curr.children[char];
  }
  curr.isEndofWord = true;
};


Trie.prototype.search = function (word) {
  let curr = this.root;
  for (let char of word) {
    if (!curr.children[char]) {
      return false;
    }
    curr = curr.children[char]
  }
  return curr.isEndofWord;
};

Trie.prototype.startsWith = function (prefix) {
  let curr = this.root;
  for (let char of prefix) {
    if (!curr.children[char]) {
      return false;
    }
    curr = curr.children[char]
  }
  return true;
};

//==============================

//! Time and Space Complexity:

// * Time Complexity:
//? - Insert: O(n), where n is the length of the word being inserted.
//? - Search: O(n), where n is the length of the word being searched.
//? - StartsWith/Prefix: O(n), where n is the length of the prefix being searched.

//* Space Complexity:
//? - Insert: O(ALPHABET_SIZE * n), where n is the length of the word being inserted.
//? - Search: O(ALPHABET_SIZE * n), where n is the length of the word being searched.
//? - StartsWith/Prefix: O(ALPHABET_SIZE * n), where n is the length of the prefix being searched.

// There is overlap in the space used by the trie for different words, so the actual space used may be less than O(ALPHABET_SIZE * n) in practice.
// like word - 'appy' and 'apple' share the prefix 'app', so the space used for the prefix 'app' is shared between the two words, and the actual space used may be less than O(ALPHABET_SIZE * n) in practice.

//! This Data structure is belive in "Speed > Space" , means it is used when we want to search a word in a large dataset, and we want to do it fast, and we don't care about the space used by the data structure.

//==============================

//! When to use Trie?

//? - Prefix Search: When we want to search for words that start with a given prefix, a trie can provide efficient search times compared to other data structures like arrays or hash tables.
//? - Autocomplete: Tries are commonly used in autocomplete systems, where we want to suggest words based on the user's input prefix.
//? - Dictionary Based Applications: Tries can be used to implement dictionaries, spell checkers, and other applications that require efficient word lookups.
//? - Word Suggestions: Tries can be used to suggest words based on partial input, such as in search engines or text editors.
//? - Spell Checking: Tries can be used to implement spell checkers, where we want to check if a given word exists in a dictionary of valid words.


//! When not to use Trie?

//* When u want to exact search of a word, then Trie is not the best data structure to use, because it uses more space than other data structures like hash tables or arrays, and it may not provide significant performance benefits for exact word searches.

//* Memory Constraints: Tries can consume a lot of memory, especially when storing a large number of words with long prefixes. If memory usage is a concern, other data structures like hash tables or arrays may be more appropriate.

//* Dataset is small: If the dataset is small and the number of words is limited, using a trie may be overkill and other data structures like arrays or hash tables may be more efficient in terms of both time and space complexity.

//TODO- HashMap are better than Trie in terms of space complexity, but Trie is better than HashMap in terms of time complexity for prefix search and autocomplete features.

//=========================================

//! Leetcode 211. Design Add and Search Words Data Structure [Medium]

var WordDictionary = function () {
  this.root = {
    children: {},
    isEndofWord: false
  };
};


WordDictionary.prototype.addWord = function (word) {
  let curr = this.root;

  for (let char of word) {
    if (!curr.children[char]) {
      curr.children[char] = {
        children: {},
        isEndofWord: false
      };
    }
    curr = curr.children[char];
  }

  curr.isEndofWord = true;
};


WordDictionary.prototype.search = function (word) {
  function dfs(node, index) {
    if (index === word.length) return node.isEndofWord;

    let char = word[index];
    if (char === '.') {
      for (let child in node.children) {
        if (dfs(node.children[child], index + 1)) return true;
      }
      return false;
    }

    if (!node.children[char]) return false;
    return dfs(node.children[char], index + 1);
  }

  return dfs(this.root, 0);
};

//! Leetcode 212. Word Search II [Hard]
function findWords(board, words) {
  // creating trie

  let root = {
    children: {},
    isEndofWord: false
  };

  for (let word of words) {
    let curr = root;
    for (let char of word) {
      if (!curr.children[char]) {
        curr.children[char] = {
          children: {},
          isEndofWord: false
        };
      }
      curr = curr.children[char];
    }
    curr.isEndofWord = true;
  }

  if (board.length === 0 || board[0].length === 0) return [];

  let rows = board.length;
  let cols = board[0].length;
  let result = [];

  let dirs = [[0, 1], [1, 0], [-1, 0], [0, -1]];

  function dfs(r, c, node, prefix) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;

    let char = board[r][c];
    if (char === '#' || !node.children[char]) return;

    let nextNode = node.children[char];
    let currentWord = prefix + char;

    if (nextNode.isEndofWord) {
      result.push(currentWord);
      nextNode.isEndofWord = false; // to avoid duplicates
    }

    board[r][c] = '#'; // mark as visited

    for (let [dr, dc] of dirs) {
      dfs(r + dr, c + dc, nextNode, currentWord);
    }
    board[r][c] = char; // backtrack
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dfs(r, c, root, "");
    }
  }
  return result;
}