/*
Graph

Defination - A graph is data structure that helps us to represent relationships or connection between objects.

it consists of :
 👉🏻 Vertices (nodes) - that represents entities or objects in the graph
 👉🏻 Edges -represents links or connections between vertices/nodes

 Mathematically , a graph is written as
 G = (V, E)


 here we show a graph where we show vertices, edge , degree , path and cycle

                7
              ╱ │
             ╱  3 ───── 5
            2 ╱  ╲
             1 ──  6
                   │
              9────┘


Connections:
2 ─ 7, 7 ─ 3, 3 ─ 5, 1 ─ 3, 3 ─ 6, 1 ─ 6, 6 ─ 9


if we see this - hame dikhta hai ki ye tree hai, but tree is a special type of graph, like if u see - 7 , 2 and 3
       7
      ╱ \
    2    3

    this is looking like tree but it is not , the reason is graph has cycle, if we see 3, 6 and 1
       3
      ╱ \
     1───6

    so graph is nodes and connections between nodes, and tree is a special type/kind of graph which has no cycle.


  -->  Terminology in Graph
   Vertices(Nodes) - means graph mein jo objects hote hai unko vertices ya nodes bolte hai
   Edges(Connections) - means graph mein jo connections hote hai unko edges bolte hai
   Degree - means graph mein jo vertices hote hai unke kitne edges hai , mtlb kitne connections hai unko degree bolte hai
   Path - means graph mein jo vertices hote hai unke beech ka connection ko path bolte hai [its a way to go from one node to another node](There can be multiple paths between two vertices){There can be no path also}
   Cycle - means graph mein jo vertices hote hai unke beech ka connection agar start aur end same vertex pe ho to usko cycle bolte hai (means jaha se start kiya wahi ghoom kr pahunch jaaye) [There can be multiple cycles in a graph]{There can be no cycle also}

   --> Visual Representation of Graph with Terminology

                                7  (vertex)
                              ╱ │  (edges)
                             ╱  3 ───── 5
                            2 ╱  ╲
                             1 ──  6     path: 2 → 7 → 3 → 6 → 9
                                   │     cycle: 1 → 3 → 6 → 1
                              9────┘

   Vertices: 1, 2, 3, 5, 6, 7, 9
   Edges: 2–7, 7–3, 3–5, 1–3, 3–6, 1–6, 6–9
   Degree: deg(1)=2, deg(2)=1, deg(3)=3, deg(5)=1,
           deg(6)=3, deg(7)=2, deg(9)=1

--> Types of Graphs

🔹 1. Undirected Graph
Edges ki direction nahi hoti. A-B matlab dono taraf.

A ─── B
│
C

A to B → ok
B to A → ok
{Facebook, Instagram, Twitter, LinkedIn are examples of undirected graph}

🔹 2. Directed Graph (Digraph)
Edges ki direction hoti hai. A → B matlab sirf A se B.

A ──► B
│
▼
C

A to B → ok
B to A → ❌
{Twitter, Instagram, YouTube are examples of directed graph}{If one person follows another person, it doesn't mean that the other person follows back.}

{
InDegree means - kitne edges aa rahe hai kisi vertex/node pe, aur OutDegree means - kitne edges ja rahe hai kisi vertex/node se
}

{
 If u give direction so it is directed graph,
if u give weight so it is weighted graph,
if u give direction and weight so it is directed weighted graph
}

🔹 3. Weighted Graph
Edges pe weight (cost).
{cost, distance, time, price, weight, etc. can be used as weight of edges}
for example, if we have a graph like this:- showing route distance between cities, then we can say that the weight of edges is distance between cities.

                 shimla
                   |
                 120 km
                   |
    chandigarh ── 250 km ── delhi



A ──5── B
│
2
│
C

A to B → cost 5
A to C → cost 2


🔹 4. Unweighted Graph
Edges pe weight nahi hota.
--> All edges are equal in weight (cost).
--> You only care about connections, not their cost/weight.


🔹 5. Cyclic Graph
Cyclic — Cycle hai (koi path jo wapas same vertex pe aaye) [means atleast one cycle exist karta hai]


🔹 6.Acyclic Graph
 — Cycle nahi hai [direction hai , but cycle nahi hai] {means no cycle exist in the graph} [DAG mein weight bhi ho sakta hai, aur weight nahi bhi ho sakta hai]
DAG — Directed Acyclic Graph (very important!)
Example of Acyclic Graph (DAG) — NPM packages, Version Control System (Git), Task Scheduling, Trees etc..
{Some people will confuse that tree is a acyclic graph or not, so answer is yes, tree is a acyclic graph and it also look like tree }
[so remember that thing - graph or directed graph is a general data strucuture and tree is special type of graph which is acyclic and connected] {Tree is special kind/type of graph} [whatever u can do with tree, u can do with graph also like BFS, DFS, Dijkstra, Bellman-Ford, A* etc..] {but u cant do with tree what u can do with graph like cycle detection, connected components, shortest path in weighted graph, etc..} [Tree represents hierarchical structure {Parent child relationship}, but graph represents network structure] {Tree is a special type of graph which is acyclic and connected, but graph is a general data structure which can be cyclic or acyclic, connected or disconnected}


🔹 7. Connected Graph
Connected — Har vertex reachable hai
atleast one path exist karta hai between any two vertices/nodes in the graph. [means all vertices are reachable from any vertex in the graph] {means there is a path between any two vertices in the graph} [means all vertices are connected to each other in the graph]

🔹 8. Disconnected Graph
Disconnected — Kuch components alag hain
[means there are multiple components in the graph that are not connected to each other]
            A ──────── B

        C ───────── D
                  /
                 /
                /
              E

    Here A and B are connected to each other, but C, D and E are not connected to A and B. So this is a disconnected graph.

*/
//==============================================================

//* We are using BFS for clonning a graph
//! Leetcode 133 — Clone Graph
class Node {
  constructor(val, neighbors) {
    this.val = val === undefined ? 0 : val;
    this.neighbors = neighbors === undefined ? [] : neighbors;
  }

}

var cloneGraph = function (root) {
  if (!root) return null;

  let queue = [root];
  let cloneRoot = new Node(root.val); // first argu is val second is neighbors

  let visited = new Map(); //tracking- originalRoot and cloneRoot is visited or not 

  visited.set(root, cloneRoot); // setting first key value pair in map

  while (queue.length) {
    let curr = queue.shift();

    // LeetCode uses the `neighbors` property for adjacent nodes.
    for (let singlePadosi of curr.neighbors) {
      if (!visited.has(singlePadosi)) {
        queue.push(singlePadosi);
        visited.set(singlePadosi, new Node(singlePadosi.val));
      }

      // making connection to cloneRoot curr to its neighbor
      let cloneCurr = visited.get(curr); // clone of curr one
      cloneCurr.neighbors.push(visited.get(singlePadosi));
    }
  }

  return cloneRoot;
};


//! Same Question solution using DFS
var cloneGraph = function (root) {
  if (!root) return null;

  let stack = [root];
  let cloneRoot = new Node(root.val);
  let visited = new Map();

  visited.set(root, cloneRoot);

  while (stack.length) {
    let curr = stack.pop();

    for (let singlePadosi of curr.neighbors) {
      if (!visited.has(singlePadosi)) {
        stack.push(singlePadosi);
        visited.set(singlePadosi, new Node(singlePadosi.val));
      }
      let cloneCurr = visited.get(curr);
      cloneCurr.neighbors.push(visited.get(singlePadosi));
    }
  }
  return cloneRoot;
}

//! same question DFS using recursion
var cloneGraph = function (root) {

  // Handle an empty graph.
  if (!root) return null;

  // Store cloned nodes.
  let visited = new Map();

  function dfs(curr) {
    // Return the existing clone.
    if (visited.has(curr)) return visited.get(curr);

    // Store the clone before its neighbors.
    let cloneCurr = new Node(curr.val);
    visited.set(curr, cloneCurr);

    // Clone and connect each neighbor.
    for (let neighbor of curr.neighbors) {
      cloneCurr.neighbors.push(dfs(neighbor)); // caliing dfs function for each neighbor of curr node
    }

    // Return the clone.
    return cloneCurr;
  }

  // Start DFS at the root.
  return dfs(root);
}


//! LeetCode 1971 — Find if Path Exists in Graph
//* BFS Solution
//? This question is just simple traversal - like a elem present in tree or in stack etc, node present in linkedlist etc
var validPath = function (n, edges, source, destination) {
  let map = {};
  for (let [x, y] of edges) { // [x,y] means in second example [[0,1]]
    // creating empty array so it will not throw error, if array exist so push otherwise create it
    if (!map[x]) map[x] = [];
    if (!map[y]) map[y] = [];
    // we are creating adjacent List like - {0: [1,2], 1: [0], 2: [0]}
    map[x].push(y);
    map[y].push(x);
  }
  // console.log(map);    

  let queue = [source]; // we add source in queue, because we have to start from source and check if destination is reachable or not
  let visited = new Set(); // we are using set to track visited nodes, so that we dont visit same node again and again because set will not allow duplicate values
  visited.add(source); // we are adding source in visited set, because we have already added it in queue

  while (queue.length) {
    let curr = queue.shift();

    if (curr === destination) return true;
    for (let padosi of map[curr] || []) { // if map[curr] is undefined then we will get empty array, so that we dont get error
      if (!visited.has(padosi)) {
        visited.add(padosi);
        queue.push(padosi);
      }
    }
  }
  return false;
}

//* DFS Recursive Solution
var validPath = function (n, edges, source, destination) {
  let map = {};
  for (let [x, y] of edges) {
    if (!map[x]) map[x] = [];
    if (!map[y]) map[y] = [];
    map[x].push(y);
    map[y].push(x);
  }

  let visited = new Set();
  visited.add(source);

  function dfs(curr) {
    if (curr === destination) return true;

    for (let padosi of map[curr] || []) {
      if (!visited.has(padosi)) {
        visited.add(padosi);
        if (dfs(padosi)) return true;
      }
    }
    return false;
  }
  return dfs(source);
}

//! LeetCode 797 - All Paths from Source to Target
/* 
Example 1 - graph = [[1,2],[3],[3],[]]
Output: [[0,1,3],[0,2,3]]

examples mein hame adjacenty list diya hua hai, jismein graph[0] = [1,2] means 0 se 1 aur 2 connected hai, graph[1] = [3] means 1 se 3 connected hai, graph[2] = [3] means 2 se 3 connected hai, graph[3] = [] means 3 se koi bhi connected nahi hai. So hame source se target tak ke sare paths find karne hai. because question is = " find all possible paths from node 0 to node n - 1 and return them in any order."

Example 2 - graph = [[4,3,1],[3,2,4],[3],[4],[]]
Output: [[0,4],[0,3,4],[0,1,3,4],[0,1,2,3,4],[0,1,4]]

same wahi adjacenty list hai, jismein graph[0] = [4,3,1] means 0 se 4,3 aur 1 connected hai, graph[1] = [3,2,4] means 1 se 3,2 aur 4 connected hai, graph[2] = [3] means 2 se 3 connected hai, graph[3] = [4] means 3 se 4 connected hai, graph[4] = [] means 4 se koi bhi connected nahi hai. So hame source se target tak ke sare paths find karne hai. because question is = " find all possible paths from node 0 to node n - 1 and return them in any order."
 */
var allPathsSourceTarget = function (graph) {
  let destination = graph.length - 1;
  let result = [];
  let visited = [];
  const backtrack = (currNode) => {
    visited.push(currNode);

    if (currNode === destination) {
      result.push([...visited]);
    }

    for (let padosi of graph[currNode]) {
      backtrack(padosi);
    }

    // graph[destination] hamesha empty array [] hota hai, toh loop khud hi skip ho jata hai aur pop() chal jata hai)

    visited.pop(); // (Loop khatam hone ke baad, wapas aate waqt means backtrack hoga to node ko path se nikaal do jisse sare path push na ho jaye)
  }
  backtrack(0); // 0 se n-1 tk jana hai isiliye 0 se start
  return result;
}

// educator's code
var allPathsSourceTarget = function (graph) {
  let start = 0;
  let target = graph.length - 1;
  let result = [];

  const dfs = (curr, path) => {
    if (curr === target) {
      result.push([...path]);
      return;
    }
    for (let padosi of graph[curr]) {
      path.push(padosi);
      dfs(padosi, path);
      path.pop();
    }

  }
  dfs(start, [start]);
  return result;
};

//! Leetcode 332. Reconstruct Itinerary
//* Heirhoizer's Algorithm
/* 
 ye algorithm basically ek graph traversal algorithm hai jo ki directed graph ke liye use hota hai. isme hame ek directed graph diya hua hota hai jismein hame ek starting node se start karna hota hai aur har edge ko exactly once traverse karna hota hai aur hame ek path return karna hota hai jismein har edge exactly once use ho.
*/
var findItinerary = function (tickets) {

  //? We cannot use Greedy approach here because we have to find the lexicographically smallest path, so we have to use backtracking here. 
  //? we sort the adjacency list to maintain the lexicographical order and then we use backtracking to find the path.
  //? we keep removing the edges from the list wherever we store to mark visited 

  // firstly we have to create adjacency list

  let map = {};
  for (let [from, to] of tickets) {
    if (!map[from]) map[from] = [];
    map[from].push(to);
    // we dont need to add reverse edge because it is directed graph, so we only add edge from "from" to "to"
  }

  // now we have to sort the adjacency list to maintain the lexicographical order
  for (let key in map) {
    map[key].sort();  // lexically means ex:- aman, akash so we use akash first then aman
  }

  let result = [];
  const backtrack = (curr) => {

    let destination = map[curr] || []; // if map[curr] is undefined then we will get empty array, so that we dont get error

    while (destination.length) {
      let padosi = map[curr].shift(); // we remove the first element from the list to mark visited
      backtrack(padosi);
    }

    result.push(curr); // we push the current node in the last because, there is a edge case where we cant return from one node to another node because maybe it is directed to only one way, so we need to traverse all the nodes first and then push the current node in the result, so that we can get the correct path.

    // result.unshift(curr);
  }

  backtrack('JFK'); // starting point is JFK because it mentioned in question
  return result.reverse(); // we reverse the result because we have pushed the nodes in the last, so we need to reverse it to get the correct path.

  // return result; // if we use result.unshift(curr) then we dont need to reverse the result, so we can just return the result.
}
//* we can also use result.unshift(curr) so instead of reversing the result we can just return using simple line return result;


/* 
///! Q: - Detect Cycle in an Undirected Connected Graph [Difficulty: Medium]

///? Problem Description:
///? You receive the graph as an array of edge pairs edges, where each pair [u, v] represents a bidirectional connection between nodes u and v. Implement hasCycle(edges) that:
///? - Builds an adjacency list from those pairs.
///? - Starts DFS from node 0 only.
///? - Returns true as soon as DFS encounters a neighbor that is visited and not the immediate parent.

///? Examples:

///? Example 1:
///? Input: edges = [[0, 1], [1, 2]]
///? Output: false

///? Example 2:
///? Input: edges = [[0, 1], [1, 2], [2, 0]]
///? Output: true

///* Constraints:
///* - Nodes are assumed to be integers that can act as object keys.
///* - Edges should always include the component that contains node 0; the function never explores other components.
///* - Inputs are expected to be well-formed arrays of two-item arrays; no explicit validation is performed.
///* - Self-loops or malformed inputs can lead to unexpected results because no guards are present.
*/

function hasCycle(edges) {
  //? Parent means the node we are coming from,
  //? we need to just check if the neighbor is visited and parent is not the same as the neighbor, then we have found a cycle.

  let graph = {};

  for (let [u, v] of edges) {
    if (!graph[u]) graph[u] = [];
    if (!graph[v]) graph[v] = [];
    graph[u].push(v);
    graph[v].push(u);
  }

  let visited = new Set();

  const dfs = (curr, parent) => {

    visited.add(curr);

    for (let neighbor of graph[curr] || []) {
      // node is node visited
      if (!visited.has(neighbor)) {
        return dfs(neighbor, curr);

        // now condition check here that node is visited so we came in else if
      } else if (neighbor !== parent) { // if neighbor is visited and neighbor does not have same parent as curr, then we have found a cycle
        return true;
      }
    }
    return false; // if we have visited all neighbors and did not find a cycle, then return false
  }

  return dfs(0, -1); // Start DFS from node 0 with no parent (-1) we can use null or undefined as well, but -1 is a good choice because it is not a valid node in the graph.
}

//! Topological Sort
//? Topological Sort ek aisa tarika hai jisse hum Directed Acyclic Graph (DAG) ke nodes ko ek linear order mein arrange karte hain, jahan agar node A se B par ek arrow (A -> B) jaata hai, toh A hamesha B se pehle aayega. Iska simple matlab hai dependencies ko sahi order mein lagana (jaise pehle socks pehenna, phir shoes)
// our example is like - agar hame react js seekhna hai toh hame pehle javascript seekhna hoga, agar next js seekhna hai toh hame pehle react js seekhna hoga,agar typescript seekhna hai toh hame pehle javascript seekhna hoga. bas yahi hai

// ! Uses
//* Iska main use task scheduling, dependency resolution, aur course prerequisite problems mein hota hai.Topological sort sirf directed acyclic graphs(DAGs) ke liye hi possible hai, kyunki agar graph mein cycle ho to linear order nahi banaya ja sakta.

/*
Important Rules (Zaroori Baatein)

• Sirf DAG par kaam karta hai. Graph mein arrows (directed edges) hone chahiye aur koi cycle (loop) nahi honi chahiye.
• Multiple answers ho sakte hain. Ek hi graph ke ek se zyada valid topological orders ban sakte hain.
• Real-life use. Course prerequisites, task scheduling, aur code build systems mein iska use hota ha
*/

//! There is 2 approaches to do topological sort -
// 1. DFS based approach
// 2. BFS based approach (Kahn's Algorithm)

/*
Generally when we see question we have a adjacency list ok, so let me teach u how to read it and how to make a graph from it, so that we can understand the question easily and we can solve it easily.

let's say we have a graph like this -
const adj =[
[],          // 0
[],          // 1
[3],         // 2 -> 3
[1],         // 3 -> 1
[0, 1]       // 4 -> 0,1
[0, 2]       // 5 -> 0,2
];

[
///! graph ki dependencies (shartein): bas yahi smjh lo aise hi smjhna padta hai

5 -> 0 aur 5 -> 2 (Matlab: 5 pehle, fir 0 aur 2)
2 -> 3 (Matlab: 2 pehle, fir 3)
3 -> 1 (Matlab: 3 pehle, fir 1)
4 -> 0 aur 4 -> 1 (Matlab: 4 pehle, fir 0 aur 1)
]

this is a adjacency list representation of a directed graph mtlb wo direction de rha hai na to kaise padhte hai isko
0 kisi se connected nahi hai
1 kisi se connected nahi hai
2 connect hai 3 se
3 connect hai 1 se
ab 4 connect hai 0 aur 1 se
5 connect hai 0 aur 2 se

aise starting s count krte hue aate hai to agar ham ek graph banaye to wo kuch is tarah dikhega -

                    4
                 /   \
                /     \
               /       \
              0         \
    5                   1
     \                 ^
      \               /
       \             /
        \           /
         2  ----->  3

5 , 0 s connect hai imagine kr lo main draw nhi kr pa rha hun ok
dhyan s smjho ki - 5 se 2arrow hai ek 0 ki taraf or ek 2 ki taraf,
2 se 3 ki taraf arrow hai,
3 se 1 ki taraf arrow hai,
4 se 0 aur 1 dono ki taraf arrow hai,
 so ye directed graph hai aur isme cycle bhi hai, because agar hum 4 s start krke dekhe to 4 → 0 → 2 → 3 → 1 → 4 wapas aa gaye, so ye cycle hai.
 
=============================
DFS means - hme ek node se start krke uske jitne depth ho ske depth tk jana hota hai and fir backtrack krna hota hai

agar ham topological sort intutive tareeke s lagaye to ham 5 se suru krege to agar ham 0 par jaye to 0 nahi aa skta qki topological sort mein hmne padha ki jis taraf arrow ho wo aage aata hai (A-->B , means A comes before B in topological sort) to 0 ke aage 4 hai or 4 connect hai 0 se means 4 aage aayega to abhi tk hamare pass h total ye h => [5, 4 , 0]

ab aage badhe to 4 ke bad 1 hai to = [5, 4 , 0, 1]
fir 1 ke bad 3 hai but arrow hai 1 <-- 3 , means 3 aage aayega  to = [5, 4, 0, 3, 1]
ab aage 2 hai 3 k bad, but arrow 2 --> 3 , means 2 aage aayega to = [5, 4, 0, 2, 3, 1]


Bas yahi hame program mein banana hai
///! Trick ye hai ki ya basic fundamental bhi bol skte hai -
phle ham poora graph ko traverse krke uske jitne depth ho paye tb tk jayege fir jab backtrack hoga tb hm push krege ya store krege

isse ye hoga ki hme topological order mil jayega mtlb kis node k phle konsa node aayega ya aana chahiye wo mil jayega
*/


//* DFS based approach
//! Q- Given a directed acyclic graph (DAG) with n vertices and adjacency list adj, return any topological ordering of the vertices.

/* 
Example 1:
Input: n = 3, adj = [[1],[2], []], Output: [0,1,2]
Explanation: The graph is 0 → 1 → 2. A valid topological ordering is [0, 1, 2].
Visual representation of the graph:
0 → 1 → 2  [Node 2 ke paas koi padosi nahi hai []]

Example 2:
Input: n = 4, adj = [[1,2],[3],[3],[]], Output: [0,1,2,3] or [0,2,1,3]
Explanation: The graph is 0 → 1 → 3 and 0 → 2 → 3. Valid topological orderings are [0, 1, 2, 3] and [0, 2, 1, 3].

Node 0 ke padosi hain [1, 2] (0 se 1 aur 0 se 2 edge)
Node 1 ka padosi hai [3] (1 se 3 edge)
Node 2 ka padosi hai [3] (2 se 3 edge)
Node 3 ke paas koi padosi nahi []

Visual representation of the graph:
           ┌──────> [1] ───────┐
           │                   │
         [0]                   ▼
           │                   [3]
           └──────> [2] ──────┘

Example 3: 
Input n = 1, adj = [[]], Output: [0]
Explanation: The graph has only one vertex, so the only valid topological ordering is [0].
*/

function topologicalSort(n, graph) {
  //! Always make sure that given graph can be connected graph or disconnected graph, 

  // visited array to keep track of visited nodes
  // let visited = new Array(n).fill(false); // initially all nodes are unvisited we can also use set to keep track of visited nodes like 

  let visited = new Set(); // initially all nodes are unvisited

  let result = []; // to store the topological order
  const dfs = (curr) => {
    visited.add(curr); // mark the current node as visited

    for (let padosi of graph[curr]) {
      // if the neighbor is not visited, then visit it
      if (!visited.has(padosi)) {
        dfs(padosi);
      }
      //! Trick - onces we explore all the neighbors of the current node, we push the current node in the result array, because we have to push the node after exploring all its neighbors, so that we can get the correct topological order.

      result.push(curr); // push the current node in the result array after exploring all its neighbors
    }
  }

  // loop through all vertices to ensure we cover disconnected components
  for (let i = 0; i < n; i++) {
    if (!visited.has(i)) {
      dfs(i); // i is the index of the vertex in the adjacency list, so we can use it as the current node , and we are making sure that if the node is not visited, then we call dfs on it, so that we can explore all its neighbors and push it in the result array after exploring all its neighbors. 
    }
  }

  return result.reverse(); // reverse the result to get the correct topological order
  // if we dont want to reverse the result, we can use unshift() instead of push() in the dfs function, but it is less efficient because unshift() has O(n) time complexity, while push() has O(1) time complexity.
}

let n = 6;
const adj = [
  [],          // 0
  [],          // 1
  [3],         // 2 -> 3
  [1],         // 3 -> 1
  [0, 1],       // 4 -> 0,1
  [0, 2]       // 5 -> 0,2
];

topologicalSort(n, adj); // [5,4,2,3,1,0] or any other valid topological ordering because there can be multiple answers like

// [4,5,0,2,3,1] or [5,4,2,3,0,1], [5,2,4,3,0,1] or [4,5,2,0,3,1] or [5,2,3,4,0,1] etc.
/*
///! graph ki dependencies (shartein):

5 -> 0 aur 5 -> 2 (Matlab: 5 pehle, fir 0 aur 2)
2 -> 3 (Matlab: 2 pehle, fir 3)
3 -> 1 (Matlab: 3 pehle, fir 1)
4 -> 0 aur 4 -> 1 (Matlab: 4 pehle, fir 0 aur 1)
*/

let n1 = 7;
const adj1 = [
  [],       // 0 -> koi outgoing edge nahi
  [0],      // 1 -> 0
  [1],      // 2 -> 1
  [1],      // 3 -> 1
  [],       // 4 -> koi outgoing edge nahi
  [2, 4],   // 5 -> 2, 4
  [4, 3],   // 6 -> 4, 3
  [5, 6]    // 7 -> 5, 6
];
topologicalSort(n1, adj1); // Output: [7, 6, 5, 4, 3, 2, 1, 0] or any other valid topological ordering because there can be multiple answers like
// [7, 5, 6, 4, 3, 2, 1, 0] or [7, 5, 4, 6, 3, 2, 1, 0] or [7, 6, 5, 3, 4, 2, 1, 0] etc.


//! BFS based approach (Kahn's Algorithm)