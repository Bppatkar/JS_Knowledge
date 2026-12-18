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

       [4]                 [5]
      /   \               /   \
     v     v             v     v
   [0]    [1]           [0]   [2]
            ^                   |
            |                   v
            +───── [3] <────────+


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

    }
    result.push(curr); // push the current node in the result array after exploring all its neighbors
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


//! BFS based approach (also called - Kahn's Algorithm) ⭐ Interview favorite

/*
///! Kahn's Algorithm for Topological Sorting
///? Ye algorithm Indegree count ka use krke Topological sort nikalta hai, Hmne Graph mein concept padha tha Indegree and outdegree ka, Indegree means kitne edges aa rahe hai kisi vertex/node pe, aur OutDegree means kitne edges ja rahe hai kisi vertex/node se.

is algorithm mein ham indegree count krte hai and bfs to queue use krta hi hai or dfs stack use krta hai ye hmne phle s padha hai

ham generally bfs mein queue mein se ham shift krte hai means takeout from the queue and process it but yaha par
ham queue mein sirf wo elem put krege jiska indegree 0 hoga, means wo elem kisi bhi node se connected nahi hoga,

hamare pass ye adjacency list hai
const adj = [
  [],          // 0
  [],          // 1
  [3],         // 2 -> 3
  [1],         // 3 -> 1
  [0, 1],       // 4 -> 0,1
  [0, 2]       // 5 -> 0,2
];

graph visually is tarah dikhega -
       [4]                 [5]
      /   \               /   \
     v     v             v     v
   [0]    [1]           [0]   [2]
            ^                   |
            |                   v
            +───── [3] <────────+

iska indegree count is tarah hoga -

| Node / Index | 0 | 1 | 2 | 3 | 4 | 5 |
|--------------|---|---|---|---|---|---|
| Indegree     | 2 | 2 | 1 | 1 | 0 | 0 |


ab ham bfs mein queue mein push krege wo elem jinka inndegree 0 hai, to queue = [4,5]
now we takeout one elem and process it to hmne 4 nikala and isko proccess kr rhe to answer arr mein add kr lenge result = [4] and aba hamara curr = 4 , and hm sare neighbors process krege 4 ke to

ab jab 4 ke neighbors process karege to ek *INTRESTING THING* karege
4 ke neighbors hai 0 aur 1, to ham 0 or 1 ke indegree ko 1 se kam kr denge, to ab indegree count is tarah hoga -

| Node / Index | 0 | 1 | 2 | 3 | 4 | 5 |
|--------------|---|---|---|---|---|---|
| Indegree     | 1 | 1 | 1 | 1 | 0 | 0 |

now 4 process ho gya to we takeout next elem from queue which is 5 and process it to hmne 5 nikala and isko proccess kr rhe to answer arr mein add kr lenge result = [4,5] and aba hamara curr = 5 , and hm sare neighbors process krege 5 ke to

ab jab 5 ke neighbors process karege to ek *INTRESTING THING* karege
5 ke neighbors hai 0 aur 2, to ham 0 or 2 ke indegree ko 1 se kam kr denge, to ab indegree count is tarah hoga -
| Node / Index | 0 | 1 | 2 | 3 | 4 | 5 |
|--------------|---|---|---|---|---|---|
| Indegree     | 0 | 1 | 0 | 1 | 0 | 0 |

"AB dhyan do"
index 0 or 2 ka indegree count 0 ho gya hai, to ab ham 0 or 2 ko queue mein push kr denge, to queue = [0,2]

ab curr = 0, to hm 0 ke neighbors process krege but 0 ke neighbors nahi hai to kuch nahi hoga, ab hm next elem queue se nikalege which is 2, to curr = 2, to hm 2 ke neighbors process krege to 2 ke neighbor hai 3, to hm 3 ka indegree count ko 1 se kam kr denge, or yaha par hamara result array hai = [4,5,0,2] and ab indegree count is tarah hoga -
| Node / Index | 0 | 1 | 2 | 3 | 4 | 5 |
|--------------|---|---|---|---|---|---|
| Indegree     | 0 | 1 | 0 | 0 | 0 | 0 |

ab 3 ka indegree count 0 ho gya hai, to ab ham 3 ko queue mein push kr denge, to queue = [3] , and hamara result array hai = [4,5,0,2, 3]
ab curr = 3, to hm 3 ke neighbors process krege to 3 ke neighbor hai 1, to hm 1 ka indegree count ko 1 se kam kr denge, to ab indegree count is tarah hoga -
| Node / Index | 0 | 1 | 2 | 3 | 4 | 5 |
|--------------|---|---|---|---|---|---|
| Indegree     | 0 | 0 | 0 | 0 | 0 | 0 |

and resultArray = [4,5,0,2,3,1]

jab queue khatam ho gya to hmara result array = [4,5,0,2,3,1] which is a valid topological ordering of the graph.

///! Only IMP thing or TRICK to remember in Kahn's Algorithm is that -
1. We need to keep track of indegree count of each node.
2. We need to push the nodes with indegree 0 in the queue.
3. We need to process the neighbors of the current node and decrease their indegree count by 1.
4. If any neighbor's indegree count becomes 0, we need to push it in the queue.
5. We need to keep track of the result array and push the current node in it after processing its neighbors.
 */

// using same above example

function topologicalSortKahn(n, graph) {

  // creating indegree array
  let indegree = new Array(n).fill(0);

  // calculating indegree of each node
  for (let i = 0; i < n; i++) {
    for (let node of graph[i]) {
      indegree[node]++; // initially indegree of all nodes is 0, so we are increasing the indegree of the node by 1 for each incoming edge
    }
  }
  // console.log(indegree); // [2, 2, 1, 1, 0, 0]

  let queue = [];
  let resultArr = [];
  // push indegree 0 nodes in queue from indegree array

  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) {
      queue.push(i);
    }
  }

  // while(queue.length) take out curr elem from queue and explore neighbors, reduce their indedgree by 1

  while (queue.length) {
    let curr = queue.shift(); // taking out the first elem from queue

    resultArr.push(curr);

    // explore neighbors of curr node and decrease their indegree by 1

    for (let padosi of graph[curr]) {
      indegree[padosi]--;
      if (indegree[padosi] === 0) {
        queue.push(padosi);
      }
    }
  }

  return resultArr;

}
topologicalSortKahn(n, adj); // [4,5,0,2,3,1] 

//!============================================================

///! Shortest Path Algorithms in Graphs [can be asked directly in interview or some modified version or modified question] ⭐⭐🌟🔑⭐⭐ 

///* These are Major Algorithms for finding Shortest Path in Graphs ⭐⭐⭐⭐⭐
/*
1st one is - unweighted graph but drawback is that it does not work for weighted graph, so we use 2nd one

2nd one is - weighted graph but drawback is that it does not work for negative weights, so we use 3rd one

3rd one is - weighted graph with negative weights but drawback is that it does not work for negative weight cycles, so we use 4th one beacause above all 3 algorithms are single source shortest path algorithms, but 4th one is all pairs shortest path algorithm, so we use 4th one.

4th one is - weighted graph with negative weights and shortest path between all pairs of vertices/nodes

/// -------------------------------------------------------

//* see - unweighted graph
///? 1. BFS (unweighted graph) - Shortest path in unweighted graph [unweighted graph means edges do not have any weight or cost associated with them or weights are same for all edges for example 1m, 1km, 1ft, 1kg, 1lb etc., so we can use BFS (BFS - Breadth-First Search) to find the shortest path in unweighted graph, it is based on BFS, it is not actually the BFS ok]

//* now see in - weighted graph
///? 2. Dijkstra's Algorithm (weighted graph) - Shortest path in weighted graph [PQ + Greedy] {Priority Queue/Min Heap is used to get the minimum distance node from the source node + Greedy approach is used to get the minimum distance node from the source node} [in above one graph is unweighted, so we use based on BFS approch, and here is weighted graph, so we use Dijkstra's algorithm]

//* now see in - weighted graph with negative weights
///? 3. Bellman-Ford Algorithm (weighted graph with negative weights) {in that algorithm we use dynamic programming mtlb ham jaise dp mein optimization ke liye koi dsa ya variable use krte the same waise hi yha distanceArr lenge and use update krte jayenge and only n-1 times relax krenge because n times hi krege to n to n times means cycle ban jayega isiliye 1 kam , means n-1 times krege and isme hame negative cycle bhi detect ho jati hai hame bs relax krna hai sabhi edges ko} - Shortest path in weighted graph with negative weights

///! Above all 3 algorithms are single source means there is only one source node from where we have to find the destination/target node, but if we want to find all pairs of shorted path then we have to use 4th one which is Floyd-Warshall Algorithm, because it is all pairs shortest path algorithm, so we can find the shortest path between all pairs of vertices/nodes in a graph.

//* now see in - weighted graph with -ve weight and shortest path between all pairs of vertices/nodes
///? 4. Floyd-Warshall Algorithm (all pairs shortest path) - Shortest path between all pairs of vertices


///* Shorted Path means -
 maan lo ki hamare pass ek graph hai jisme nodes randomly ek doosre s connected hai, aur hame ek source node se ek destination node tk ka shortest path find karna hai, means hame ye find karna hai ki source node se destination node tk ka shortest path kya hai, aur ye shortest path ka matlab hai ki source node se destination node tk ka minimum distance kya hai, ya minimum number of edges kya hai, ya minimum weight kya hai, ya minimum cost kya hai, ya minimum time kya hai, ya minimum fuel kya hai, ya minimum energy kya hai, ya minimum steps kya hai, ya minimum clicks kya hai, ya minimum moves kya hai, ya minimum jumps kya hai, ya minimum turns kya hai, ya minimum rotations kya hai, ya minimum flips kya hai, ya minimum swaps kya hai, ya minimum changes kya hai, ya minimum edits kya hai, ya minimum operations kya hai, ya minimum transformations kya hai, ya minimum conversions kya Hai, ya minimum replacements kya Hai, ya minimum deletions kya Hai, ya minimum insertions kya Hai.
///! ==========================================================


///! 1. Shortest Path in Unweighted Graph using BFS
 for example we have this graph

        [1] ───────> [3] ───────> [5]
      /               ^
    /                 |
  v                   |
[0] (src)             |
  \                   |
    \                 |
      v               |
       [2] ───────> [4]


Distance Table (from Source = 0)
Unweighted graph mein BFS use karne se hum hamesha shortest path (minimum edges) nikalte hain.
node 0 se start krte hai to 0 se 0 tak ka distance 0,
0 se 1 tak ka distance 1,
0 se 2 tak ka distance 1,
0 se 3 tak ka distance 2,
0 se 4 tak ka distance 2,
0 se 5 tak ka distance 3, so ye distance table hame milega -
┌──────────┬───┬───┬───┬───┬───┬───┐
│ Node     │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │
├──────────┼───┼───┼───┼───┼───┼───┤
│ Distance │ 0 │ 1 │ 1 │ 2 │ 2 │ 3 │
└──────────┴───┴───┴───┴───┴───┴───┘

ham 0 se start krte hue aage badh rhe hai to first level par pahuche jaha 1 and 2 hai to distance increase hua 0+1 = 1
fir next level mein 3 and 4 hai to distance increase hua 1+1 = 2 and next level mein 5 hai to distance increase hua 2+1 = 3, mtlb ham level wise traverse kr rhe hai isiliye ham yaha level order traversal means BFS use kr rhe hai

now here is adjacency list representation of the graph above is visualls ok
const graph = [
  [1, 2],    // Node 0 is connected to Node 1 and Node 2
  [3],       // Node 1 is connected to Node 3
  [4],       // Node 2 is connected to Node 4
  [5],       // Node 3 is connected to Node 5
  [3],        // Node 4 is connected to Node 3
  []         // Node 5 has no outgoing edges
];

*/



function shortestDistanceOnUnweightedGraphBFS(graph, source) {
  // desetination is the last node in the graph, so we can get it by getting the length of the graph - 1
  // we need to create a distance array to keep track of the distance of each node from the source node, and we will initialize it with Infinity for all nodes except the source node which will be 0.

  let n = graph.length;
  let distanceArr = new Array(n).fill(Infinity); // infinity isiliye liya qki , maan lo koi ek aisi node hai jo kahin connected nahi hai to to source node se uska distance infinity hoga, or ham infinity waise v use kr rhe hai qki 0,1 aise numbers ya true false use nhi kr skte distance mein
  distanceArr[source] = 0; // distance of source node from itself is 0

  // bfs using queue
  let queue = [source]; // initially we will push the source node in the queue

  while (queue.length) {
    let curr = queue.shift(); // first elem takeout from the queue

    for (let padosi of graph[curr]) {
      if (distanceArr[padosi] === Infinity) { // if the neighbor is not visited yet, then we will update its distance and push it in the queue
        distanceArr[padosi] = distanceArr[curr] + 1; // updating the distance of the neighbor from the source node, means distance of neighbor = distance of current node + 1
        queue.push(padosi); // push the neighbor in the queue to explore its neighbors later
      }
    }
  }
  return distanceArr; // return the distance array which contains the shortest distance of each node from the source node
}

shortestDistanceOnUnweightedGraphBFS(graph, 0); // source node is 0 means start from node 0

//! right now we are finding the shortest "distance" from source node to target,
//* now if question is find the shortest "path" from source node to target node, so here is solution for that [hamne upar yahi solve kiya tha using backtracking and dfs, but here we will use bfs to find the shortest path from source node to target node] so answer should be -  [0,1,3,5] 

// 0 se 5 tk ka shortest path is [0,1,3,5] because 0 se 1 jaa skte hai, 1 se 3 jaa skte hai, 3 se 5 jaa skte hai, so ye shortest path hai from source node to target node ,


function shortestPathOnUnweightedGraphBFS(graph, source, target) {
  //? upar wala same logic use karenge, bas ek modification ye hai ki jaise upar hamne upar hasCycle mein kiya tha ki parent ka concept use kiya tha, waise hi yaha par bhi parent ka concept use karenge, but yaha par parent ka matlab hai ki current node ka parent node kya hai, means current node ke padosi kaun hai jisse humne current node tk aaya hai, so that we can backtrack from target node to source node to find the shortest path from source node to target node.

  // firstly we will create a distance array to keep track of the distance of each node from the source node, and we will initialize it with Infinity for all nodes except the source node which will be 0.

  let n = graph.length;

  // tracking distance creating array
  let distanceArr = new Array(n).fill(Infinity);
  distanceArr[source] = 0; // 0 se 0 ki distance 0

  // parent track krne ke liye ek array banayenge and use -1 se fill krege , we can use null or undefined as well, but -1 is a good choice because it is not a valid node in the graph.

  let parentArr = new Array(n).fill(-1);
  parentArr[source] = -1; // parentArr mein source rakh diya,or source ka koi parent nahi hota

  // BFS use krenge
  let queue = [source];

  while (queue.length > 0) {
    let curr = queue.shift(); // takingout first elem

    // check - agar target mil gya to BFS aage mt chalao 
    if (curr === target) break;

    // otherwise exploring padosies
    for (let padosi of graph[curr]) {
      if (distanceArr[padosi] === Infinity) {
        distanceArr[padosi] = distanceArr[curr] + 1;


        // padosi ka parent curr hai to store kro
        parentArr[padosi] = curr;

        // pushing padosi in queue to further exploring 
        queue.push(padosi);
      }
    }
  }

  // if we do not find target - means distance Infinity hi reh gya ya fir hame aisa graph mila hai jisme koi aisi node h jo baki nodes se connected hi nahi hai
  if (distanceArr[target] === Infinity) {
    return [];
  }

  // now backtrack [jisse ham source p laut sake]
  let pathResult = [];
  // ulta chalenge ab target s source ki taraf
  let currNode = target;

  while (currNode !== -1) {
    pathResult.push(currNode);
    currNode = parentArr[currNode];
  }

  return pathResult.reverse(); // backtrack kr rhe na isliye wo ulta aaya hoga tbhi hm reverse kr rhe hai
}
shortestPathOnUnweightedGraphBFS(graph, 0, 5); // source node is 0 and target node is 5

//* ==================================================

//! Humne upar dekha unweighted Graph ka concept for finding shortest path, now we see same thing but in wieghted graph isi ko khte hai 'Dijkstra's Algorithm' [ye algorithm Priority Queue/Min Heap ka use krke shortest path find krta hai, aur ye greedy approach ka use krta hai, greedy approach ka matlab hai ki hamesha minimum distance node ko select karna, aur fir uske neighbors ko explore karna, aur ye process tab tk repeat karte rahenge jab tk hum target node tk nahi pahuch jate ya fir queue khatam nahi ho jata]


/**
 * GRAPH VISUALIZATION (directed edges; numbers are weights):
 *  
 *       [0] ──────2──────> [1] ──────7──────> [3] ──────1──────> [6]
 *        │                 └──────1──────> [2] ──────3──────> [4] ──────2──────> [3]
 *        └──────4──────> [2]                 │                   └──────5──────> [6]
 *                                            └──────1──────> [5] ──────3──────> [4]
 *                                                                  └──────8──────> [6]
 */


//? ya fir adjacency list hame mil skti hai aise
//  Format: graph[currentNode] = [ [neighbor1, weight1], [neighbor2, weight2] ]
//
// const graph = [
//   /* 0 */[[1, 2], [2, 4]],
//   /* 1 */[[3, 7], [2, 1]],
//   /* 2 */[[4, 3], [5, 1]],
//   /* 3 */[[6, 1]],
//   /* 4 */[[3, 2], [6, 5]],
//   /* 5 */[[4, 3], [6, 8]],
//   /* 6 */[]
// ];

//? maan lo source 0 se, 2 tak jana hai, to rasta hai 0 se 1 fir 1 se 2, to total weight = 2 + 1 = 3, aur 0 se 2 direct jaa skte hai to weight = 4, so shortest path is 0 → 1 → 2 with total weight of 3. 
// aise hi krke ab source se sabhi nodes tak ka shortest distance find karna hai, aur ye Dijkstra's Algorithm ka kaam hai, aur ye algorithm greedy approach ka use krta hai mtlb we are greedy about something and being greedy we reach our solution afterward, means hamesha minimum distance node ko select krta hai mtlb hame minimum ko hi select krna hai to isiliye "min-heap", - to abhi tak simple way mein kahe to - we will have to greedy for shortest distance/path/weight aur fir uske neighbors ko explore krta hai, aur ye process tab tk repeat krta hai jab tk hum target node tk nahi pahuch jate ya fir queue khatam nahi ho jata

//* source ka source se distance 0, and baki ka distance Infinity, and hame source se target tk ka shortest path find karna hai, to same level order, BFS jaise hi hoga, but difference ye hai ki BFS mein hamesha same level ke nodes ko explore krte hai, aur Dijkstra's Algorithm mein hamesha minimum distance node ko explore krte hai, to ham yahan priority queue matlab min-heap ka use karenge, 

///! U can see phase8 where is heap notes
class MinHeap {
  constructor(comparator) {
    this.heap = [];
    this.compare = comparator; // comparator function to compare two elements in the heap
  }

  getLeftChildIndex(idx) { return (2 * idx) + 1; }
  getRightChildIndex(idx) { return (2 * idx) + 2; }
  getParentIndex(idx) { return Math.floor((idx - 1) / 2); }

  insert(val) {
    this.heap.push(val);
    let lastIdx = this.heap.length - 1;
    this.heapifyUp(lastIdx);
  }

  heapifyUp(idx) {
    while (idx > 0) {
      let parentIdx = this.getParentIndex(idx);
      if (this.compare(this.heap[idx], this.heap[parentIdx])) {
        [this.heap[idx], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[idx]]
        idx = parentIdx;
      } else {
        break;
      }
    }
  }

  deleteRoot() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    let root = this.heap[0];
    let lastIdx = this.heap.length - 1;
    this.heap[0] = this.heap[lastIdx]; // last element ko root pe le aao

    this.heap.pop(); // last element ko remove krdo
    this.heapifyDown(0);
    return root;
  }

  heapifyDown(idx) {
    let leftChildIdx = this.getLeftChildIndex(idx);
    let rightChildIdx = this.getRightChildIndex(idx);


    let smallestIdx = idx;
    let heapLength = this.heap.length;

    if (leftChildIdx < heapLength && this.compare(this.heap[leftChildIdx], this.heap[smallestIdx])) {
      smallestIdx = leftChildIdx;
    }

    if (rightChildIdx < heapLength && this.compare(this.heap[rightChildIdx], this.heap[smallestIdx])) {
      smallestIdx = rightChildIdx;
    }

    if (smallestIdx !== idx) {  // agar smallestIdx change hua hai to swap krdo
      [this.heap[idx], this.heap[smallestIdx]] = [this.heap[smallestIdx], this.heap[idx]];
      this.heapifyDown(smallestIdx);

    }
  }
  peek() { return this.heap[0] ?? null; }
  size() { return this.heap.length; }
  isEmpty() { return this.heap.length === 0; }


}
const graph = {
  0: [{ node: 1, weight: 2 }, { node: 2, weight: 4 }],
  1: [{ node: 3, weight: 7 }, { node: 2, weight: 1 }],
  2: [{ node: 4, weight: 3 }, { node: 5, weight: 1 }],
  3: [{ node: 6, weight: 1 }],
  4: [{ node: 3, weight: 2 }, { node: 6, weight: 5 }],
  5: [{ node: 4, weight: 3 }, { node: 6, weight: 8 }],
  6: [] // 6 se koi edge nahi jaa rahi
};

function shortestPathOnWeightedGraphDijkstra(graph, source, target) {
  // Dijkstra's algorithm requires all edge weights to be non-negative.
  let n = Object.keys(graph).length; // number of nodes in the graph

  let distanceArr = new Array(n).fill(Infinity); // distance array to keep track of the shortest distance from source to each node

  distanceArr[source] = 0; // distance of source node from itself is 0

  // now we use priority queue to keep track of the minimum distance node, we can use min-heap for this purpose, [we can also use simple array and sort based on weight, after each insertion, but in real implementation we should use min-heap for better performance]

  // we store node and its distance in the priority queue like - [node, weight]
  // [node 0, weight 0] means node 0 with distance 0 from source
  // [node 1, weight infinity and + weight (2)] so [node1, weight 2] means node 1 with distance 2 from source
  // [node 2, weight infinity and + weight (4)] so [node2, weight 4] means node 2 with distance 4 from source

  let priorityQueue = new MinHeap((a, b) => a[1] < b[1]); // min-heap based on distance

  // adding source node in the priority queue with distance 0
  priorityQueue.insert([source, 0]);

  while (!priorityQueue.isEmpty()) {
    // here we are greedy, that we will always take the minimum distance node from the priority queue, so we use min-heap or priority queue for this purpose, above is min-heap code

    let [currNode, currDistance] = priorityQueue.deleteRoot(); // taking out the first elem from the priority queue

    // hme ignore krna hai wo node jiska distance already minimum distance se bada hai, to hme usko explore nahi krna hai, to isiliye ye check kr rhe hai ki agar currDistance > distanceArr[currNode] to continue krdo, means ignore krdo, because we have already found a shorter path to this node, so we don't need to explore it again.
    if (currDistance > distanceArr[currNode]) continue;

    // if we reach the target node, we can return the distance
    if (currNode === target) {
      return currDistance; // return the shortest distance from source to target
    }

    // exploring neighbors of the current node
    for (const neighbor of graph[currNode]) {
      let nextNode = neighbor.node; // nextNode is the neighbor node of currNode
      let nextWeight = neighbor.weight; // nextWeight is the weight of the edge from currNode to nextNode

      ///* -------------------------------------------------
      // if the distance of the nextNode from source is 
      // greater than the distance of currNode from source "+"" 
      // weight of the edge from currNode to nextNode 
      ///* -------------------------------------------------

      if (distanceArr[nextNode] > currDistance + nextWeight) {
        distanceArr[nextNode] = currDistance + nextWeight; // update the distance of the nextNode from source

        // pushing the nextNode with its updated distance in the priority queue again
        priorityQueue.insert([nextNode, distanceArr[nextNode]]); // push the nextNode with its updated distance in the priority queue
      }
    }
  }
  // if we reach here, it means we did not find the target node, so we return -1 or Infinity or any other value to indicate that there is no path from source to target

  // solution will be distanceArr[target] which is the shortest distance from source to target so we can return distanceArr[target] instead of -1, but if there is no path from source to target, then distanceArr[target] will be Infinity, so we can return -1 to indicate that there is no path from source to target
  return distanceArr[target] !== Infinity ? distanceArr[target] : -1; // return the shortest distance from source to target if it exists, otherwise return -1
}

shortestPathOnWeightedGraphDijkstra(graph, 0, 5); // source node is 0 and target node is 5

//* ==================================================

//! Humne upar dekha, unweighted graph ka concept for finding shortest path using BFS, and weighted graph ka concept for finding shortest path using Dijkstra's Algorithm, now we see same thing but in wieghted graph with negative weights using Bellman-Ford Algorithm [ye algorithm greedy approach ka use nahi krta hai, ye algorithm dynamic programming ka use krta hai mtlb aise dp mein hm optimize krne k liye koi data structure use nahi krte hai, but yaha par hm optimization krne k distanceArr update ho rha hai ya nahi check kr rhe hai, aur ye process ham n-1 times krte hai, agar n times krege to cycle ban jayegi, and ye process tab tk repeat krta hai jab tk hum target node tk nahi pahuch jate ya fir distanceArr update hona band nahi ho jata, and ye algorithm negative weight cycle ko detect krne ke liye bhi use hota hai, agar graph mein negative weight cycle hai to hame -Infinity return karna hai, aur agar nahi hai to hame distanceArr[target] return karna hai.]


function shortestPathOnWeightedGraphWithNegativeWeightsBellmanFord(n, graph, source, target) {

  let distanceArr = new Array(n).fill(Infinity);
  distanceArr[source] = 0; // distance of source node from itself is 0

  /*
  /// Relax all edges means, like source 0 se example, node 1 ka weight 6 hai to 0 + 6 = 6, abhi node 1 ka distance Infinity hai, to 6 < Infinity, to update krdo node 1 ka distance 6, and same for all edges, and repeat this process n-1 times, because in worst case, the shortest path can have at most n-1 edges. n-1 ka matlab hai ki hamare pass total n nodes hai, to shortest path mein maximum n-1 edges ho skte hai, because agar n edges honge to ek cycle ban jayegi, aur hame shortest path chahiye, to hame cycle nahi chahiye, to isiliye n-1 times relax krna hai. [to seedhe bole to graph mein 0 se 6 tak nodes hai, means total 7 nodes hai, to hame 7-1 times repeat krna hai, and every time new shortest path dhundhte jana hai, and distanceArr update krte jana hai, agar weight add krne par choti value milti hai to update krdo, aur agar nahi milti to distanceArr wahi rahega, and repeat this process n-1 times, and after n-1 times, distanceArr mein source se target ka shortest distance mil jayega, and agar target tak pahuchne ka path nahi hai to distanceArr[target] Infinity hi rahega, and agar target tak pahuchne ka path hai to distanceArr[target] finite value hi rahega. "Yahi logic hai Bellman-Ford Algorithm ka"]
  ///! agar graph mein koi negative weight cycle ban jata hai to Bellman-Ford Algorithm kaam nahi karega, kuch negative weights ho to chalega but negative ka cycle nahi hona chahiye, to isiliye hame ye check karna hai ki kya graph mein negative weight cycle hai ya nahi, agar hai to hame -Infinity return karna hai, aur agar nahi hai to hame distanceArr[target] return karna hai.
*/

  // Ab har edge ko maximum n-1 baar relax karenge; update na ho to jaldi ruk sakte hain.
  for (let i = 0; i < n - 1; i++) {  // n means, graph ki total nodes, and hame cycle create nahi krna hai ,qki agar hm firse n times hi relax krege to cycle ban jayegi isiliye hame n-1 times relax karna hai, and ,

    //   ab dekho hame to n-1 times relax krna hai, but maan lo ki jaise hame yaha pr 0 se 6 tk means total 7 nodes hai to hame n-1 means 7-1=6 times relax krna hai, but maan lo ki 4th time mein hame shortest path mil gyi to 5th and 6th time mein distanceArr update nahi hoga, to isiliye hame ye check karna hai ki kya distanceArr update ho rha hai ya nahi, agar update ho rha hai to continue krdo, aur agar update nahi ho rha hai to break krdo, means shortest path mil chuki hai. isiliye flag lagayege 'updated'

    let updated = false; // initially updated is false, means distanceArr update nahi hua hai

    for (let [from, to, weight] of graph) {
      if (distanceArr[from] !== Infinity && distanceArr[from] + weight < distanceArr[to]) {
        distanceArr[to] = distanceArr[from] + weight; // update the distance of the to node from source node {0+6< Infinity, so update krdo, 6}
        updated = true; // distanceArr update ho gya hai
      }
    }

    //now check if distanceArr update ho rha hai ya nahi, agar update ho rha hai to continue krdo, aur agar update nahi ho rha hai to break krdo, means shortest path mil chuki hai.
    if (!updated) break; // agar update nahi ho rha hai to break krdo, means shortest path mil chuki hai.
  }


  //! maan lo interviewer khta hai, write a code to detect negative weight cycle also

  // ab ek edge case maan lo hamare pass graph hai - {from, to,weight} [0,1,4], [1,2,-1], [2,3,-2], and [3,1,0] and yaha pr ham bellman ford algorithm lagayenge to hame ye milega ki 
  // 0 se 1 ka distance 0+4 =4,
  // 1 se 2 ka distance 4-1 = 3,
  // 2 se 3 ka distance 3-2 = 1,
  // 3 se 1 ka distance 1+0 = 1, 

  //to ab 1 ka distance 4 se 1 ho gya, 
  // to ab 1 se 2 ka distance 1-1 = 0, to ab 2 ka distance 3 se 0 ho gya, to ab 2 se 3 ka distance 0-2 = -2, to ab 3 ka distance 1 se -2 ho gya, to ab 3 se 1 ka distance -2+0 = -2, to ab 1 ka distance 1 se -2 ho gya, to ab ye cycle repeat hota rahega aur hamesha distanceArr update hota rahega, 

  // aur hamesha choti value milti rahegi, to isiliye hame ye check karna hai ki kya graph mein negative weight cycle hai ya nahi, agar hai to hame -Infinity ua null return kar denge , aur agar nahi hai to hame distanceArr[target] return karna hai, iske liye other example lenge jisme negative cycle ho ok.


  for (let [from, to, weight] of graph) {
    if (distanceArr[from] !== Infinity && distanceArr[from] + weight < distanceArr[to]) {
      // agar ye condition true hoti jayegi to iska matlab hai ki graph mein negative weight cycle hai, to hame -Infinity ya null return kar denge, aur agar nahi hai to hame distanceArr[target] return karna hai.
      console.log("Graph has negative weight cycle");
      return -Infinity; // ya fir null return kar denge, because target tak negative cycle pahunchta hai, isliye finite shortest path nahi hai.
    }
  }

  // if we reach here, it means we did not find any negative weight cycle, so we can return the shortest distance from source to target
  return distanceArr[target] !== Infinity ? distanceArr[target] : -1; // return the shortest distance from source to target if it exists, otherwise return -1

}

const graphWithNegativeWeights = [
  //[from, to, weight]
  [0, 1, 6],
  [0, 2, 5],
  [0, 3, 5],
  [1, 4, -1],
  [2, 4, 1],
  [3, 2, -2],
  [3, 5, -1],
  [4, 6, 3],
  [5, 6, 3]
]

const graphWithNegativeWeightsAdjList = [
  // [from, to, weight]
  [0, 1, 4],
  [1, 2, -1],
  [2, 3, -2],
  [3, 1, 0]
]

shortestPathOnWeightedGraphWithNegativeWeightsBellmanFord(7, graphWithNegativeWeights, 0, 6); // source node is 0 and target node is 6

shortestPathOnWeightedGraphWithNegativeWeightsBellmanFord(4, graphWithNegativeWeightsAdjList, 0, 3); // source node is 0 and target node is 3, and graph has negative weight cycle, so return -Infinity or null, because target node is reachable from negative weight cycle, so finite shortest path does not exist.

//* ==================================================

//! Floyd-Warshall Algorithm (all pairs shortest path) - Shortest path between all pairs of vertices

//* Humne upar 3 methods dekhi, shortest path find krne ke
// 1st - unweighted graph using BFS isme hmne bfs jaisa hi kiya, but difference ye hai ki hame distanceArr bhi maintain krna pada, aur parentArr bhi maintain krna pada, and backtrack krke shortest path find kiya, and ye algorithm O(V+E) time complexity mein kaam karta hai, because hame har node aur har edge ko explore karna padta hai, and space complexity O(V) hai, because hame distanceArr aur parentArr maintain karna padta hai.
// 2nd - weighted graph using Dijkstra's Algorithm isme hmne greedy approach ka use kiya, aur priority queue/min-heap ka use kiya, and ye algorithm O((V+E)logV) time complexity mein kaam karta hai, because hame har node aur har edge ko explore karna padta hai, and priority queue mein insert aur delete operation logV time complexity mein hota hai, and space complexity O(V) hai, because hame distanceArr aur priority queue maintain karna padta hai.
// 3rd - weighted graph with negative weights using Bellman-Ford Algorithm isme hmne dynamic programming ka use kiya, and ye algorithm O(V*E) time complexity mein kaam karta hai, because hame n-1 times relax karna padta hai, and har time hame har edge ko explore karna padta hai, and space complexity O(V) hai, because hame distanceArr maintain karna padta hai, and ye algorithm negative weight cycle ko detect karne ke liye bhi use hota hai, agar graph mein negative weight cycle hai to hame -Infinity return karna hai, aur agar nahi hai to hame distanceArr[target] return karna hai.

///* ab ham last method dekhege, Floyd-Warshall Algorithm, jisme hame all pairs shortest path find karna hai, means hame har node se har node tak ka shortest path find karna hai, aur ye algorithm O(V^3) time complexity mein kaam karta hai, because hame har node se har node tak ka shortest path find karna padta hai, and space complexity O(V^2) hai, because hame distanceArr maintain karna padta hai, jisme hame har node se har node tak ka shortest distance store karna padta hai.
// iska logic ye hai ki maan lo hame node i se node j tak ka shortest path find karna hai, to hame ye check karna hai ki kya koi aisa node k hai, jisse hame i se k aur k se j ka shortest path milta hai, to hame ye check karna hai ki kya distanceArr[i][j] > distanceArr[i][k] + distanceArr[k][j], 

// agar haan to update krdo distanceArr[i][j] = distanceArr[i][k] + distanceArr[k][j], 

//aur ye process hame har node k ke liye repeat karna padta hai, means hame har node k ko "intermediate" node ke roop mein consider karna padta hai, aur ye process hame har pair of nodes (i,j) ke liye repeat karna padta hai, means hame har node i se har node j tak ka shortest path find karna padta hai, aur ye process hame har node k ke liye repeat karna padta hai, means hame har node k ko intermediate node ke roop mein consider karna padta hai, aur ye process hame O(V^3) time complexity mein complete hota hai.

// simple way mein kahu to - source se destination tk ka shortest path find krne ke liye hame har node middle node ko try krna hota ki kahin middle node se jaane par distance kam ho raha hai ya nahi, like  hame I ----> J ka shortest path find karna hai, to I ----> k-----> J

// ye K jo middle mein hai wo hai-  "Try all possible other nodes" bas yahi hai, mtlb we have to try out all the possible way to I to J through K

// ye Directed Weighted Graph ke liye kaam karta hai, aur ye algorithm negative weight cycle ko detect karne ke liye bhi use hota hai mtlb agar graph mein -ve weight bhi hai to bhi ye kaam krta hai and agar graph mein negative weight cycle hai to hame -Infinity ya null jo return karna hai wo kr denge, aur agar nahi hai to hame distanceArr[i][j] return karna hai, jisme hame har node se har node tak ka shortest distance store karna padta hai.

/*

 * GRAPH VISUALIZATION (directed edges; numbers are weights):
 *
 *       [1] ─────────2────────> [2]
 *        ^  <────────7────────  ^ |
 *        |                      | |
 *       1|                    8 | | 3
 *        |                      | |
 *        |                      | | 
 *        |                      | ↓
 *       [4] <────────2──────── [3]
 *         \
 *          \─────────5────────> [2]  (Diagonal)
 */

/* 
///! Ab kaam kya karna hai wo dekho

ab ek distanceArr banayenge joki 2D matrix hoga jisme distanceArr[i][j] = distance from node i to node j, isme ham graph se values lenge, jo value nahi hogi usko Infinity se fill krege ok.

grapg mein dekho, 1 se 2 ka distance 2 hai, 1 se 3 ka distance Infinity hai because direct koi edge nahi hai, 1 se 4 ka distance Infinity hai qki arrow 4 to 1 hai not 1 to 4, 2 se 1 ka distance 7 hai, 2 se 3 ka distance 3 hai, 2 se 4 ka distance Infinity hai, 3 se 1 ka distance Infinity hai, 3 se 2 ka distance 8 hai, 3 se 4 ka distance 2 hai, and finally 4 se 1 ka distance 1 hai, and 4 se 2 ka distance 5 hai, and 

finally diagonal means same node to same node ka distance hamesha zero hoga, mtlb 1 to 1 ka distance 0, 2 se 2 ka distance 0, 3 se 3 ka distance 0, 4 se 4 ka distance 0 to abse ye likhunga ki digonal same rhega



Initial distance matrix:

|Dist| 1 | 2 | 3 | 4 |
|---:|:-:|:-:|:-:|:-:|
| 1  | 0 | 2 | ∞ | ∞ |
| 2  | 7 | 0 | 3 | ∞ |
| 3  | ∞ | 8 | 0 | 2 |
| 4  | 1 | 5 | ∞ | 0 |


///* ab yaha se floyd warshall suru hoga , ab ham lenge k = 1, 
 
means ab ham check karenge ki kya koi aisa path hai jisme node 1 ko intermediate node ke roop mein use karke distanceArr[i][j] ko update kiya jaa sakta hai ya nahi, 

means kya distanceArr[i][j] > distanceArr[i][1] + distanceArr[1][j], 
     
to new matrix aisa dikhega - hm just phle wale matrix  ab upar wale 2d matrix mein se values lenge ok, diagonal to fill kr liye phle hi baki bacha update krege

|k=1 | 1 | 2 | 3 | 4 |
|---:|:-:|:-:|:-:|:-:|
| 1  | 0 |   |   |   |
| 2  |   | 0 |   |   |
| 3  |   |   | 0 |   |
| 4  |   |   |   | 0 |
-----------------------------------------------

ab  upar wale matrix mein se values lenge and update krenge, to 
distanceArr[1][2]  joki 2 hai to and yaha k = 1 hai to aise dekhege
distanceArr[1][1 means k] + distanceArr[1 means k][2] = 0+2 =2  fill krege

now distanceArr[1][3]  joki ∞ hai to and yaha k = 1 hai to aise dekhege
distanceArr[1][1 means k] + distanceArr[1 means k][3] = 0+∞ =∞  fill krege  

ab distanceArr[1][4]  joki ∞ hai to and yaha k = 1 hai to aise dekhege
distanceArr[1][1 means k] + distanceArr[1 means k][4] = 0+∞ =∞  fill krege

ab distanceArr[2][1]  joki 7 hai to and yaha k = 1 hai to aise dekhege
distanceArr[2][1 means k] + distanceArr[1 means k][1] = 7+0 =7  fill krege

ab distanceArr[2][2]  digonal hai to 0 fill krege

ab distanceArr[2][3]  joki 3 hai to and yaha k = 1 hai to aise dekhege
distanceArr[2][1 means k] + distanceArr[1 means k][3] = 7+∞ =∞  fill krege, but 3 < ∞ so fill 3 qki 3 , Infinity se better hai

ab distanceArr[2][4]  joki ∞ hai to and yaha k = 1 hai to aise dekhege
distanceArr[2][1 means k] + distanceArr[1 means k][4] = 7+∞ =∞  fill krege, but ∞ < ∞ nahi hai to fill ∞

ab distanceArr[3][1]  joki ∞ hai to and yaha k = 1 hai to aise dekhege
distanceArr[3][1 means k] + distanceArr[1 means k][1] = ∞+0 =∞  fill krege

ab distanceArr[3][2]  joki 8 hai to and yaha k = 1 hai to aise dekhege
distanceArr[3][1 means k] + distanceArr[1 means k][2] = ∞+2 =∞  fill krege, but 8 < ∞ so fill 8 qki 8 , Infinity se better hai

ab distanceArr[3][3]  digonal hai to 0 fill krege
ab distanceArr[3][4]  joki 2 hai to and yaha k = 1 hai to aise dekhege
distanceArr[3][1 means k] + distanceArr[1 means k][4] = ∞+∞ =∞  fill krege, but 2 < ∞ so fill 2 qki 2 , Infinity se better hai

ab distanceArr[4][1]  joki 1 hai to and yaha k = 1 hai to aise dekhege
distanceArr[4][1 means k] + distanceArr[1 means k][1] = 1+0 =1  fill krege

ab distanceArr[4][2]  joki 3 hai to and yaha k = 1 hai to aise dekhege
distanceArr[4][1 means k] + distanceArr[1 means k][2] = 1+2 =3  fill krege

ab distanceArr[4][3]  joki ∞ hai to and yaha k = 1 hai to aise dekhege
distanceArr[4][1 means k] + distanceArr[1 means k][3] = 1+∞ =∞  fill krege, but ∞ < ∞ nahi hai to fill ∞

ab distanceArr[4][4]  digonal hai to 0 fill krege

|k=1 | 1 | 2 | 3 | 4 |
|---:|:-:|:-:|:-:|:-:|
| 1  | 0 | 2 | ∞ | ∞ |
| 2  | 7 | 0 | 3 | ∞ |
| 3  | ∞ | 8 | 0 | 2 |
| 4  | 1 | 3 | ∞ | 0 |

-------------------------------------------
ab yahi cheez k = 2 ke liye repeat karenge, means ab ham check karenge ki kya koi aisa path hai jisme node 2 ko intermediate node ke roop mein use karke distanceArr[i][j] ko update kiya jaa sakta hai ya nahi, and digonal same hi fill karenge, and ab distanceArr[i][j] > distanceArr[i][2] + distanceArr[2][j],
formulla same hi hai , upar wale matrix mein s values lenge and k jaise yaha 2 hai to k ko intermediate node ke roop mein consider karenge and agar dono ko add krne par choti value milti hai to matrix update krege nahi to infinity hi fill krege 

upar matrix mein - se phle diagonal bhar lo fir baki bache fill krenge to
distanceArr[1][2]  joki 2 hai to and yaha k = 2 hai to aise dekhege

distanceArr[1][2 means k] + distanceArr[2 means k][2] = 2+0 =2  fill krege
aise hi baki , agar kahin koi values choti milti hai to wo to ∞ se to better hi hogi to fill kr denge otherwise Infinity hi rhne denge

like last mein dekho distanceArr[4][1] joki 1 hai to and yaha k = 2 hai to aise dekhege
distanceArr[4][2 means k] + distanceArr[2 means k][1] = 3+7 =10  fill krege, but 1 < 10 so fill 1 qki 1 , 10 se better hai

ab main bas table bana de rha hun

|k=2 | 1 | 2 | 3 | 4 |
|---:|:-:|:-:|:-:|:-:|
| 1  | 0 | 2 | 5 | ∞ |
| 2  | 7 | 0 | 3 | ∞ |
| 3  |15 | 8 | 0 | 2 |
| 4  | 1 | 3 | 6 | 0 |

------------------------------------------------------
now k = 3 check krenge and is time main bs table update kr rha hun ok
hame bs choti value use krna hai, Math.min smjh lo ok, dono ko add krne par choti value milti hai to update krdo otherwise previous value hi fill rhne do

|k=3 | 1 | 2 | 3 | 4 |
|---:|:-:|:-:|:-:|:-:|
| 1  | 0 | 2 | 5 | 7 |
| 2  | 7 | 0 | 3 | 5 |
| 3  |15 | 8 | 0 | 2 |
| 4  | 1 | 3 | 6 | 0 |

see hamare matrix mein ab ek bhi Infinity value nahi hai , sare numeric hi hai
------------------------------------------------------------
now we do one more time k = 4 , ye last time hai because graph mein total 4 nodes hai to hmne check kiya k =1, k = 2, k = 3,ab last krege k = 4

|k=4 | 1 | 2 | 3 | 4 |
|---:|:-:|:-:|:-:|:-:|
| 1  | 0 | 2 | 5 | 7 |
| 2  | 6 | 0 | 3 | 5 |
| 3  | 3 | 5 | 0 | 2 |
| 4  | 1 | 3 | 6 | 0 |


Ye hamare pass final distanceArr hai jisme hame har node se har node tak ka shortest distance mil gya hai, aur agar graph mein negative weight cycle hota to ye algorithm detect kr leta aur -Infinity ya fir null jo bhi return krna hota wo return kr deta, aur agar nahi hota to hame distanceArr[i][j] return krta jisme hame har node se har node tak ka shortest distance milta hai.

///! upar shortest path ki hamne 3 methods dekhi, un sabhi mein source fix tha, aur target bhi fix tha, but is method mein source bhi fix nahi hai aur target bhi fix nahi hai, means hame har node se har node tak ka shortest path find karte hai
*/


//! Now come to code same theory

//upar jo visulaize kiya hai usko graph ke form mein represent karenge, jisme hame har edge ka weight bhi milega, and agar koi edge nahi hai to usko Infinity se represent karenge, and diagonal same node to same node ka distance 0 hoga, and ye graph directed weighted graph hai, means har edge ka direction aur weight dono important hai.
const graphForFloydWarshall = [
  // [from, to, weight]
  [1, 2, 2],
  [1, 3, Infinity],
  [1, 4, Infinity],
  [2, 1, 7],
  [2, 3, 3],
  [2, 4, Infinity],
  [3, 1, Infinity],
  [3, 2, 8],
  [3, 4, 2],
  [4, 1, 1],
  [4, 2, 5],
  [4, 3, Infinity]
]


function floydWarshall(vertces, graph) {
  // create initial distanceArr with Infinity and diagonal with 0
  let distanceArr = Array.from({ length: vertces }, (_, i) => Array.from({ length: vertces }, (_, j) => i == j ? 0 : Infinity));

  // console.log("Initial distanceArr:", distanceArr);

  // fill distanceArr with graph values mtlb, agar graph mein edge hai to uska weight fill krdo otherwise Infinity hi fill rhega, and diagonal same node to same node ka distance 0 hoga

  for (let [from, to, weight] of graph) {
    distanceArr[from - 1][to - 1] = weight; // from and to ko 0 index based array mein convert kr diya qki hamare graph mein 1 se start ho rha hai but array mein 0 se start hota hai, to from-1 and to-1 kr diya, and weight ko fill kr diya
  }

  // console.log("Initial distanceArr after filling graph values:", distanceArr);

  // now we will run the Floyd-Warshall algorithm, means we will try all possible intermediate nodes k, and check if distanceArr[i][j] > distanceArr[i][k] + distanceArr[k][j], if yes then update distanceArr[i][j] = distanceArr[i][k] + distanceArr[k][j]

  for (let k = 0; k < vertces; k++) { // ye k times chalega like k = 0, k = 1, k = 2, k = 3, means total 4 times chalega because graph mein total 4 nodes hai and values modify krne k liye 2d matrix mein 2 loops chahiye i and j ke liye,

    for (let i = 0; i < vertces; i++) {
      for (let j = 0; j < vertces; j++) {
        // now we just need to implement formulla
        // formulla ye tha ki agar, i and j ke beech mein k intermediate node ke roop mein use karne par choti value milti hai to update krdo otherwise previous value hi fill rhne do

        if (distanceArr[i][k] !== Infinity && distanceArr[k][j] !== Infinity) {
          distanceArr[i][j] = Math.min(distanceArr[i][k] + distanceArr[k][j], distanceArr[i][j]); // original value and new path ka minimum
        }
      }
    }
  }

  // console.log("Final distanceArr:", distanceArr);

  // Negative weight cycle check: agar diagonal element < 0 ho jaye
  for (let i = 0; i < vertces; i++) {
    if (distanceArr[i][i] < 0) {
      console.log("Graph has negative weight cycle");
      return null;
    }
  }

  return distanceArr;

}

floydWarshall(4, graphForFloydWarshall); // 4 is total number of vertices in the graph

//=============================================================

//! Comparing Above All 4 Shortest Path Graph Algorithm
/*
Comparison: V = vertices/nodes, E = edges.

1. BFS (Breadth-First Search)
   - Kaise kaam karta hai: Queue se nodes ko level-by-level explore karta hai; pehli baar node par pahunchne par uska minimum number of edges wala route milta hai.
   - Kab use karein: Unweighted graph, ya jab sabhi edges ka weight same ho. Yeh single-source shortest path ke liye hai.
   - Complexity: Time O(V + E), space O(V).
   - Negative edges: Weighted edges ko unke costs ke hisaab se compare nahi karta.
   - Negative cycle: Detect nahi karta.
   - Advantage: Chhote aur unweighted graphs ke liye simple aur fast.
   - Drawback: Alag-alag edge weights hon to minimum total cost wala route nahi dhoondh sakta.
   - Better kab: Graph unweighted/equal-weight ho; is case mein yeh weighted-graph algorithms se simpler hai.

2. Dijkstra's Algorithm
   - Kaise kaam karta hai: Greedy approach se har baar minimum tentative distance wala node chunta hai, phir uske neighbors ki distances relax karta hai; aam taur par min-heap/priority queue use hoti hai.
   - Kab use karein: Non-negative weighted graph mein ek source se shortest paths ke liye.
   - Complexity: Min-heap/priority queue ke saath aam taur par time O((V + E) log V), space O(V).
   - Negative edges: Support nahi karta; negative edge hone par result galat ho sakta hai.
   - Negative cycle: Detect nahi karta.
   - Advantage: Non-negative weighted graphs mein aam taur par Bellman-Ford se faster.
   - Drawback: Negative edge weights ke liye sahi choice nahi.
   - Better kab: Weights non-negative hon aur ek source se paths chahiye.

3. Bellman-Ford Algorithm
   - Kaise kaam karta hai: Sabhi edges ko maximum V - 1 baar relax karta hai; ek aur pass se reachable negative-weight cycle check karta hai.
   - Kab use karein: Negative edge weights ho sakti hain aur ek source se shortest paths chahiye.
   - Complexity: Time O(V x E), space O(V).
   - Negative edges: Support karta hai.
   - Negative cycle: Source se reachable negative-weight cycle detect karta hai. Cycle ke through reachable affected destinations ka finite shortest path nahi hota.
   - Advantage: Negative edges handle karta hai aur reachable negative cycle detect kar sakta hai.
   - Drawback: Dijkstra se slower; sirf ek source se reachable negative cycles check karta hai.
   - Better kab: Single-source problem mein negative edges hon.

4. Floyd-Warshall Algorithm
   - Kaise kaam karta hai: Har vertex ko intermediate node maan kar har pair (i, j) ke liye direct distance aur i-to-k-to-j route compare karta hai.
   - Kab use karein: Har source se har destination tak shortest distances chahiye (all-pairs); chhote ya dense graphs mein useful.
   - Complexity: Time O(V^3), space O(V^2).
   - Negative edges: Support karta hai.
   - Negative cycle: Detect kar sakta hai; agar kisi node i ke liye distance[i][i] < 0 ho, to graph mein negative cycle hai. Cycle se affected pairs ka finite shortest distance nahi hota.
   - Advantage: Ek run mein sabhi node-pairs ki shortest distances nikalta hai.
   - Drawback: Bade sparse graphs ke liye O(V^3) time aur O(V^2) space mehenga ho sakta hai.
   - Better kab: All-pairs shortest paths chahiye aur graph itna chhota ho ki O(V^3) acceptable ho.

Kaunsa better hai?
- Unweighted/equal-weight graph, single source: BFS.
- Non-negative weighted graph, single source: Dijkstra.
- Negative edges, single source: Bellman-Ford.
- Har node-pair ke shortest paths: Floyd-Warshall.
- Koi ek algorithm hamesha best nahi hota; graph ke weights aur single-source vs all-pairs requirement ke hisaab se choose karein.

Yaad rakhein:
- BFS, Dijkstra aur Bellman-Ford single-source algorithms hain; Floyd-Warshall all-pairs algorithm hai.
- Negative edge ka hona negative cycle hone ke barabar nahi. Bellman-Ford reachable negative cycle detect karta hai; Floyd-Warshall all-pairs calculation mein negative cycle ko diagonal distance check se detect karta hai.
*/

//! Practice Questions: Which Shortest-Path Algorithm Fits?
/*
///! 1. Question: Unweighted graph mein shortest path find karne ke liye kaunsa algorithm use karoge?
   Answer: BFS.
   Reason: BFS level-by-level explore karta hai, isliye minimum number of edges wala path pehle milta hai.

///! 2. Question: Weighted graph hai aur saare edge weights non-negative hain. Single source se shortest paths kaise find karoge?
   Answer: Dijkstra's Algorithm.
   Reason: Min-heap/priority queue ki madad se har step par minimum-distance node process karta hai.

///! 3. Question: Weighted graph mein negative edge weights hain. Single source se shortest paths ke liye kya use karoge?
   Answer: Bellman-Ford Algorithm.
   Reason: Yeh negative edges support karta hai aur source se reachable negative-weight cycle detect bhi kar sakta hai.

///! 4. Question: Har node se har doosre node tak shortest distance chahiye. Kaunsa algorithm fit hai?
   Answer: Floyd-Warshall Algorithm.
   Reason: Yeh ek run mein all-pairs shortest distances calculate karta hai; negative edges allowed hain, par affected pairs ke liye negative cycle nahi honi chahiye.

///! 5. Question: Graph mein negative-weight cycle hai ya nahi, yeh kaise check karoge?
   Answer: Bellman-Ford se chosen source se reachable negative cycle check karo. Agar graph ke kisi bhi hissa mein cycle check karni ho, to har component cover karna (jaise super-source use karna) ya Floyd-Warshall ke baad diagonal distance[i][i] < 0 check karna hoga.

///! 6. Question: Bahut bade graph mein jaldi single-source result chahiye. Kaunsa algorithm choose karoge?
   Answer: Agar edge weights non-negative hain, to min-heap/priority queue ke saath Dijkstra.
   Reason: Yeh aam taur par Bellman-Ford se faster hai. Agar graph unweighted ho, to BFS use karo. Negative edges hon to Dijkstra sahi nahi hai.

///! 7. Question: Graph chhota, dense, aur adjacency-matrix form mein hai; sabhi node-pairs ke shortest paths chahiye. Kya use karoge?
   Answer: Floyd-Warshall Algorithm.
   Reason: Yeh matrix par all-pairs shortest paths efficiently express karta hai; iska time O(V^3) aur space O(V^2) hai.
*/

//=============================================================
//! Spanning Tree
//? Spanning Tree: ye ek subgraph hai jo original graph ke saare vertices/node ko connect karta hai,
//? cycle nahi banata, and
//? exactly n-1 edges hoti hai, jisme n is number of vertices/node in the graph.

// Spanning tree ka use minimum spanning tree (MST) find karne ke liye hota hai, jisme hame graph ke saare vertices ko connect karna hota hai with minimum total edge weight, and cycle nahi banani hoti. Minimum spanning tree ka use network design, clustering, and other optimization problems mein hota hai.

//* all nodes -- connected ---- no cycle  -- n-1 edges

//* Minimum Spanning Tree (MST) ka mtlb hai ki, original graph ke kai sare spanning trees ho skte hai, lekin unme se jis kisi bhi spanning tree ka total edge weight minimum ho [kai sare spanning tree bana lo and sbhi ke total weight count kro jiska sbse kam ho wo jyada better hai], usko minimum spanning tree (MST) kehte hai. MST ka use network design, clustering, and other optimization problems mein hota hai.

/*
1. Original graph (undirected; edge labels are weights):

(1) ──5── (2) ──6── (4) ──9── (6)
 │         │         │         │
 7         1         2         9
 │         │         │         │
(3)───────(3)──2── (4)         │
 │                   │         │
 6                   3         8
 │                   │         │
(5)─────────────────(5)───────(6)

Edges ko clearly dekhne ke liye:
  (1)-(2): 5     (1)-(3): 7     (2)-(3): 1
  (2)-(4): 6     (3)-(4): 2     (3)-(5): 6
  (4)-(5): 3     (4)-(6): 9     (5)-(6): 8

2. Is graph ka minimum spanning tree (MST):

          (2)               (4)
           │                 │
           │                 │
          (3)───────────────(5)
         /                   \
        /                     \
      (1)                    (6)

n-1 edges : original graph mein 6 nodes hain, to MST mein 5 edges honi chahiye because we need n-1 edges.
yaha koi cycle nahi ban rha hai, aur saare nodes connect ho rahe hain, aur total weight minimum hai.

MST ke edges and weights [jo ki orignal graph mein the]: (1)-(2):5, (2)-(3):1, (3)-(4):2, (4)-(5):3, (5)-(6):8

ham koi bhi edges MST ke liye original graph mein se choose kar sakte hain, bas ye dhyan rakhna hai ki cycle na bane aur saare nodes connect ho jayein, aur total weight minimum ho.

minimum weight mtlb jaise abhi hamne choose kiya (1)-(2):5, (2)-(3):1, (3)-(4):2, (4)-(5):3, (5)-(6):8, to total weight = 5+1+2+3+8 = 19, aur ye minimum hai.
aise hi minimum hona chahiye.

///! Why do we call it a "Tree" and "Spanning"?
to iska reason ye hai ki tree ek aisa graph hai jisme cycle nahi hoti, aur spanning ka matlab hai ki ye original graph ke saare vertices ko cover karta hai, means ye original graph ke saare nodes ko connect karta hai, aur cycle nahi banata, aur exactly n-1 edges hoti hai, jisme n is number of vertices/node in the graph.


///! Why Minimum Spanning Tree (MST) is important, and what are its use cases?
1. Network
2. Routing
3. Broadcasting
4. Infrastructure Design (roads, pipelines, electrical grids)

///! Like Interviewer tumse puche ki hme ek graph given hai, aur hame uska minimum spanning tree find karna hai ya fir minimum cost to connect all the nodes find krna hai, to aap kaunsa algorithm use karoge?
Answer: We have some formal Algorithms to find Minimum Spanning Tree (MST) like
1. Prim's Algorithm
2. Kruskal's Algorithm (iska pre-requisite Disjoint Set Union (DSU) ya Union-Find data structure ka use karna hota hai to wo padhege iske phle)
*/

//=============================================================
//! Prim's Algorithm (Minimum Spanning Tree)

//* Aim or Purpose:-
//? Ye algorithm MST find krne ke liye use hota hai kis graph mein - "connected undirected weighted graph mein"

//* Logic:-
//? ham kisi bhi node se start kr skte hai, aur har step mein hame minimum/chepest weight edge choose krna hai mtlb greedy ho jana hai and jo already included nodes ko new node se connect kare h uske aaage badhte jana h, aur ye process tab tak repeat karenge jab tak saare nodes include na ho jayein, aur cycle na bane, aur total weight minimum ho.

/*
 like hamare pass ye graph given hai, jisme hame minimum spanning tree find karna hai using Prim's Algorithm, and start node 1 se krenge, to har step mein hame minimum weight edge choose karna hai jo already included nodes ko new node se connect kare, aur ye process tab tak repeat karenge jab tak saare nodes include na ho jayein, aur cycle na bane, aur total weight minimum ho.

 (5) --------9-------- (4) --------5-------- (3) --------8-------- (6)
  \                    | \                    /                    /
   \4                  |1 \3                3/                   /7
    \                  |    \                /                  /
     (1) --------------2----- (2) -----------/------------------/

 Edges:
 (1)-(4): 1, (1)-(2): 2, (1)-(5): 4
 (4)-(2): 3, (4)-(3): 5, (4)-(5): 9
 (2)-(3): 3, (2)-(6): 7, (3)-(6): 8

! Prim's Algorithm se MST (start node: 1)

 Har baar MST ke andar ke node se bahar ke node tak jaane wali sabse chhoti edge choose karo being greedy, aur ye process tab tak repeat karo jab tak saare nodes include na ho jayein, aur cycle na bane, aur total weight minimum ho:

 agar ham node 5 se start kre to ham node 4 pr jayege to weight 9 hai, agar node 5 se node 1 pr jayege to weight 4 hai ,to being greedy main minimum/cheap wala choose krunga 4 wala

 fir ab 5 se 1 pr aa gae to ab hamare pass 2 raste hai, 1 se 4 ja skte hai ya fir 1 se 2 to sbse cheap weight hai 1 se 4 ka jo ki 1 hai to 1 choose kiya

ab ham node 4 se node 3 ja skte hai jiska weight 5 hai ya fir node 1 se 2 jiska weight 2 hai to being greedy ham 1 se 2 wale edge ko choose karenge jiska weight 2 hai

ab node 2 se node 3 ja skte hai, jiska weight 3 hai ya fir node 2 se node 6 jiska weight 7 hai to being greedy ham 2 se 3 wale edge ko choose karenge jiska weight 3 hai

ab node 3 se node 6 ja skte hai jiska weight 8 hai ya fir node 2 se node 6 jiska weight 7 hai to being greedy ham 2 se 6 wale edge ko choose karenge jiska weight 7 hai

 1. (1)-(5), weight 4
 2. (1)-(4), weight 1
 3. (1)-(2), weight 2
 4. (2)-(3), weight 3
 5. (2)-(6), weight 7

 Final MST:

                 (4)
                  |
                 1|
                  |
    (5) ---4--- (1) ---2--- (2) ---3--- (3)
                              |
                             7|
                              |
                             (6)

 MST edges: (1)-(4):1, (1)-(2):2, (2)-(3):3, (1)-(5):4, (2)-(6):7
 Total weight = 1 + 2 + 3 + 4 + 7 = 17
 6 nodes ke liye (n-1) 5 edges hain, sab nodes connected hain, aur cycle nahi hai.

! yahi Prim's Algorithm ka logic hai, aur isse minimum spanning tree find kiya ja sakta hai connected undirected weighted graph mein.

* ham koi bhi node se start kr skte hai, and same logic follow karenge, like hamne abhi 5 se start kiya tha , lets say ham node 3 se start krte hai to

 node 3 se ham node 4 ja skte , node 2 ja skte ya node 6 to sbse kam/cheap weight hai node 2 ka which is 3, to 3 se 2 wale edge ko choose kiya

ab node 2 se node 1 ja skte ya node 6, to sbse kam/cheap weight hai node 1 ka which is 2, to 2 se 1 wale edge ko choose kiya

ab ham node 1 se , node 2 se , node 3 se kahin se kahin v ja skte hai, to sbse kam/cheap weight hai node 4 ka which is 1, to 1 se 4 wale edge ko choose kiya

Ab node 4 or node 1 se node 5 choose kr skte hai ya fir, node 2 or node 3 se node 6 choose kr skte hai, to sbse kam/cheap weight hai node 5 ka which is 4, to 1 se 5 wale edge ko choose kiya

ab lagbhag sare nodes connect ho gae hai bs node 6 bacha to node 2 ya node 3 se node 6 ja skte hai, to sbse kam/cheap weight hai node 2 se node 6 ka which is 7, to 2 se 6 wale edge ko choose kiya

 final MST:

                 (4)         (3)
                  |          |
                  |1         |3
                  |          |
       (5)---4---(1)----2---(2)
                             |
                            7|
                             |
                            (6)
MST edges: (1)-(4):1, (1)-(2):2, (2)-(3):3, (1)-(5):4, (2)-(6):7
Total weight = 1 + 2 + 3 + 4 + 7 = 17
6 nodes ke liye (n-1) 5 edges hain, sab nodes connected hain, aur cycle nahi hai.

! Hme bar bar cheap/smallest use krna pad rha hai yahan and ham greedy bhi hai to smallest ke liye ham min-heap/priority queue use karenge, aur har step mein minimum weight edge choose karenge jo already included nodes ko new node se connect kare, aur ye process tab tak repeat karenge jab tak saare nodes include na ho jayein, aur cycle na bane, aur total weight minimum ho.

*/

// ! Code for Prim's Algorithm (Minimum Spanning Tree)
// we use Min-Heap/priority queue to find minimum weight edge in each step, and we use greedy approach to choose minimum weight edge which connects already included nodes to new node, and we repeat this process until all nodes are included, and no cycle is formed, and total weight is minimum.

class MinPriorityQueue {
  constructor(config) {
    // config.priority is a callback: (elem)=> priority
    this.priority = config.priority;
    this.heap = [];
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  peek() {
    return this.heap[0];
  }

  size() {
    return this.heap.length;
  }

  enqueue(elem) {
    this.heap.push(elem);
    this.heapifyUp(this.heap.length - 1);
  }

  dequeue() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    let min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.heapifyDown(0);
    return min;
  }

  heapifyUp(idx) {
    while (idx > 0) {
      let parentIdx = Math.floor((idx - 1) / 2);

      if (this.priority(this.heap[idx]) >= this.priority(this.heap[parentIdx])) break;

      // if less than parent, swap
      [this.heap[idx], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[idx]];
      idx = parentIdx;
    }
  }

  heapifyDown(idx) {
    let heapLength = this.heap.length;

    while (true) {
      let leftIdx = 2 * idx + 1;
      let rightIdx = 2 * idx + 2;
      let smallestIdx = idx;

      if (leftIdx < heapLength && this.priority(this.heap[leftIdx]) < this.priority(this.heap[smallestIdx])) {
        smallestIdx = leftIdx;
      }

      if (rightIdx < heapLength && this.priority(this.heap[rightIdx]) < this.priority(this.heap[smallestIdx])) {
        smallestIdx = rightIdx;
      }

      if (smallestIdx !== idx) {
        // swap
        [this.heap[idx], this.heap[smallestIdx]] = [this.heap[smallestIdx], this.heap[idx]];
        idx = smallestIdx;
      } else { break; }
    }
  }
}

function primsMST(n, graph) {
  let visited = new Array(n).fill(false);

  let pq = new MinPriorityQueue({ priority: (x) => x[1] }) // x[1] is weight (we have to prioritize by weight and choose minimum weight edge)

  pq.enqueue([0, 0]); // start from node 0 with weight 0

  let edgesUsed = 0; // we need to use n-1 edges to connect all nodes in MST because we dont want cycle, and we want to connect all nodes, so we need n-1 edges
  let mstCostOrTotalWeight = 0;

  while (!pq.isEmpty() && edgesUsed < n) {
    let [node, weight] = pq.dequeue();

    if (visited[node]) continue; // if already visited, skip
    visited[node] = true; // mark as visited

    edgesUsed++;

    mstCostOrTotalWeight += weight; // add weight to total cost

    // adding all edges from this node to the priority queue to explore next
    for (let [nextNode, nextWeight] of graph[node]) {
      if (!visited[nextNode]) {
        pq.enqueue([nextNode, nextWeight]); // add to priority queue
      }
    }
  }

  return mstCostOrTotalWeight;
}

const graphforPrim = [
  // [node , weight]
  [[1, 4], [2, 2], [3, 5]], // node 0 to other nodes and their weights
  [[0, 4], [3, 1]],
  [[0, 2], [3, 3]],
  [[1, 1], [2, 3]]
]

const graphforPrim2 = [
  // [node , weight]
  [[1, 2], [3, 1], [4, 4]], // node 0 to other nodes and their weights
  [[0, 2], [3, 3], [2, 3], [5, 7]], // node 1 to other nodes and their weights
  [[1, 3], [3, 5], [5, 8]], // node 2 to other nodes and their weights
  [[0, 1], [4, 9], [2, 5], [1, 3]], // node 3 to other nodes and their weights
  [[0, 4], [3, 9]], // node 4 to other nodes and their weights
  [[1, 7], [2, 8]] // node 5 to other nodes and their weights
];

console.log(primsMST(4, graphforPrim)); // 4 is total number of vertices/edges in the graph and answer is 6 which is total weight of minimum spanning tree (MST)

console.log(primsMST(6, graphforPrim2)); // 6 is total number of vertices/edges in the graph and answer is 17 which is total weight of minimum spanning tree (MST)

//=============================================================


//! Disjoint Set (Find & Union) (DSU) or Union-Find Data Structure
// ham ye padhege because iska use Kruskal's Algorithm mein hota hai
//! ab question hai ki, Kruskal's Algorithm kya hai...?
//? iska answer hai ki , ye algorithm MST find krne k liye use hota hai, in undirected weighted connected graph, and iska use karne ke liye hame Disjoint Set Union (DSU) ya fir Union-Find data structure ka use karna hota hai,

/*
Maan lo hame ye graph given hai....

    (B)                 (D)                 (F)
   /                     |                    \
  /                      |                     \
(A)                      |                     (G)
 \                       |                      /
  \                      |                     /
   \                     (E)                  /                              (C)                                       (H)


   Ye hamare pass given graph hai, ab disjoint set, mein ham set hi banate hai like, ye graph diya hai to usme 3 alg alg node diye hai ek hi graph hei pr poora connected nahi hai to ham set banayege

   set1 = [A, B, C]
   set2 = [D,E]
   set3 = [F,G,H]

ye set hamne mathematically representation banaye hai, ham linkedlist bhi use kr skte hai, ya fir array use kr skte hai, ya fir aise graph ke form mein visually represent kr skte hai, jaise given graph mein, A,B,C connected hai to unko ek set mein rakha, D,E connected hai to unko ek set mein rakha, F,G,H connected hai to unko ek set mein rakha, aur ye 3 sets ban gaye

   ab set bana liye to disjoint set mein, 2 operation hote hai,
   ? 1. Find operation:- ye simple hai, hame bs koi bhi node like A ya fir B ya G koi bhi node diya hai to 'Find' krna hai ki wo node kis 'Set' mein hai ya kis set se belong krta hai
   like A set1 mein hai, D set2 mein hai, G set3 mein hai, to ye simple hai, hame bs ye find krna hai ki wo node kis set mein belong krta hai

   ? 2. Union Operation: ye bhi simple hai, maan lo hame B or D connect krna hai to hame, ye dono node jis set mein belong krte hai, unko merge krna hai, means dono set ko concat/merge krna hai,
   to ek new set banaya and usme dono set ko concat kr diya

   set4 = [A, B, C, D, E]  // set1 and set2 merge ho gya
   iska mtlb hai ki ab B and D ab connect ho gaye hai, aur dono set merge ho gaye hai, aur ab ye dono node same set mein belong krte hai

  (B)-----------------(D)                  (F)

   and set3 remain unchanged set3 = [F,G,H]
   --------------------------------------

   ab maan lo ki, hamne node choose kiye F and G,
   to dono node m find operation lagaya to pta chala ki dono same set ko belong krte hai, to union lagana tha, but same set ko belong krte hai to,
   ! union nahi lagega (because both nodes belongs to same set)
   --------------------------------------

   ab maan lo hame, node D and F ko connect krna hai to find operation,
   D belongs to set4 and F belongs to set3, both in diff set to union operation lagayenge and merge karenge

   set5 = [A, B, C, D, E, F, G, H] // set4 and set3 merge ho gya

   (B)-----------------(D)-----------------(F)

///=============================================


 !Why we are learning Set & Union ....?
- Answer is- Find & Union operation is very helpful to "detect cycle inside a graph"
*/

/*
! Question - does this graph have a cycle or not?


       (1)                    (3)
      /   \                /   |
    1/     \2            3/    |4
    /       \            /     |
  (0)---5---(2)-------6-------(4)
               \                 |
                \7               |8
                 \               |
                  \-------------(5)

Edges (node-node: weight):
  (0)-(1): 1     (1)-(2): 2     (0)-(2): 5
  (2)-(3): 3     (3)-(4): 4     (2)-(4): 6
  (2)-(5): 7     (4)-(5): 8

  ? ab ham yahah, find and Union operation ka use krke ye check krenge ki ye graph mein cycle hai ya nahi, and agar cycle hai to usko detect kr lenge, and agar nahi hai to ye bhi pta chal jaega

  ----------------------------------------
  to start krte hai, we are taking one by one edge ok and  ham is graph ko explore krenge , to initially aise maan lo ki, graph ke sare nodes alg alg set mein hai, means koi bhi node connected nahi hai, to initially hamare pass ye sets hai
  set0 = [0]
  set1 = [1]
  set2 = [2]
  set3 = [3]
  set4 = [4]
  set5 = [5]

  upar bataya tha na hamne, sets ko mathematically representation banaye hai, ham linkedlist bhi use kr skte hai, ya fir array use kr skte hai, ya fir aise graph ke form mein visually represent kr skte hai, yahan graph jaise show krke dekhte hai mtlb mathematical nahi but visual representation hai, dekho,

  maan lo hamne edge 0 and edge 1 choose kiya to dono node ko find operation lagaya to pta chala ki dono node diff set mein belong krte hai, to union operation lagayenge and dono set ko merge kr denge and wo graph me aisa dikhega [newly set - visually]

              (0)
             /
          (1)

  ab maan lo hamne edge 1 and edge 2 choose kiya to dono node ko find operation lagaya to pta chala ki dono node diff set mein belong krte hai, to union operation lagayenge but phle "RANK" ka concept smjho,
  ! RANK -  rank mtlb ki kis set mein kitne nodes hai,
  jaise abhi set0 se set5 tak 6 set banaye hamne to sbhi ki rank initally 0 maan lo ya 1 maan lo, 1 maan skte hai qki sbhi sets mein 1 value hai, ya inital manna hai to 0 bhi maan skte hai,

  ab edge 1 to edge 0 se connect hai, mtlb is set mein 2 nodes hai to to agar inki rank nikale , 
  
  agar inital 1 rank rkha hoga to 1+1 =2 , qki new node connect hue to total 2 nodes hai, to nodes to 2 hai set mein and rank bhi 2

  agar inital 0 rank leke chale hote to 0+1 = 1, ab is set mein 2 nodes hai, par initally 0 se suru tha to 0+1 = 1 to rank bhi 1

  ab hamne initally 1 maan k chalte hai sbhi k liye ok, to hamne select kiya tha edge 1 jiski rank 2 hai (because of 0 and 1 node connect hone pr 0+1=1 ho gae h na), and edge 2 jiski rank 1 hai, to jiski rank kam hoti hai wo jyada rank wale set mein merge ho jata hai, to edge 2 wale set ko edge 1 wale set mein merge kr denge,

  and dono set ko merge kr denge and wo graph me aisa dikhega [newly set - visually]

              (0)
             /   \
          (1)    (2)
  
and ab rank update ho jayegi, edge 1 wale set ki rank 2 hai, and edge 2 wale set ki rank 1 hai, to ab dono set merge ho gaye to rank ho gayi 3

 ! lower rank set, get attached to greater rank set

  ab maan lo edge 2 and edge 3 ko choose kiya to , find method - dono diff set ke hai, union hoga to rank ho jayegi 4, and graph me aisa dikhega [newly set - visually]

             (0)
            / | \
          (1)(2)(3)

   aise hi same edge 3, and edge 4 ka and edge 4 and edge 5 ka

   but graph ko dekho, node 0 and node 2 connected hai to agar ham yahi node 0 and node 2 ko choose krte hai, to find method - 0 bhi same set mein hai, and 2 bhi same set mein hai to union nhi hoga and they both are in same set means
   ! Cycle Detected


   agar edge 2 and edge 4 lenge to "CYCLE DETECTED" because dono node same set mein belong krte hai, to union nahi hoga, and cycle detect ho jayega

  and last agar edge 2 and edge 5 lenge to find method- edge 2 to diff set mein hai, and edge 5 diff set main hai isiliye union ho jayega and there is no cycle ok

  ===================================================================
 ! Now ab ye sb code mein kaise krenge wo dekho

  but remember one thing - ham aise set mein connection bana k rakhege to we need linkedlist, but better way to handle this is to use Array,

  ek array banayege, koi v naam de skte hai, abhi unionFind yahi naam le lete hai
  and ek or array jisme ham rank update krege to total 2 array banayege

  ye 1st wala unionFind array, and hamne upar bataya tha ki each node apne set mein hai, means wo khud ko hi represent kr rha hai, mtlb 0 is diff set, 1 is diff set, 2 is diff set etc..
  !agar ye sb independent set hai to inka root/parent kon hai...?

? to answer is, root/parent of each node is itself, means 0 ka parent 0 hai, 1 ka parent 1 hai, 2 ka parent 2 hai, and so on, to initially unionFind array mein sare nodes ka root/parent store krenge


        ┌──────────┬───┬───┬───┬───┬───┬───┐
        │ Node     │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │  root/parent of each node is itself
        ├──────────┼───┼───┼───┼───┼───┼───┤
        │          │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │
        └──────────┴───┴───┴───┴───┴───┴───┘

        ye rank wala array, initially 0 maan lo, ya fir 1 maan lo, but better to 0 maan lo, qki initially koi bhi node connected nahi hai, to rank 0 hi hoga, means har node ka rank 0 hai initially , to fill kr do 0 in rank array

        ┌──────────┬───┬───┬───┬───┬───┬───┐
        │ Node     │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │
        ├──────────┼───┼───┼───┼───┼───┼───┤
        │          │ 0 │ 0 │ 0 │ 0 │ 0 │ 0 │
        └──────────┴───┴───┴───┴───┴───┴───┘


  now lets start to explore edges
  to start kiya, given graph mein dekho, edge 0 and edge 1, to unionFind mein dono edges ka parent/root find kiya to they both are belong to diff sets, to ab rank dekhege ki kiski rank jyada hai to abhi dono ki rank 0 hai, to kisi bhi set ko dusre set mein merge kr skte hai, to edge 1 wale set ko edge 0 wale set mein merge kr denge, and rank update ho jayegi 1, to dono array aise dikhenge

  unionFind array
        ┌──────────┬───┬───┬───┬───┬───┬───┐
        │ Node     │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │
        ├──────────┼───┼───┼───┼───┼───┼───┤
        │          │ 0 │ 0 │ 2 │ 3 │ 4 │ 5 │
        └──────────┴───┴───┴───┴───┴───┴───┘
 node/edge 0 and 1 merge ho gaye hai, to dono ka parent/root ab 0 hai, and rank update ho gayi 1
        ┌──────────┬───┬───┬───┬───┬───┬───┐
        │ Node     │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │
        ├──────────┼───┼───┼───┼───┼───┼───┤
        │ Rank     │ 1 │ 0 │ 0 │ 0 │ 0 │ 0 │
        └──────────┴───┴───┴───┴───┴───┴───┘

and graphically visualize kre to aise dikhega
             (0)
             /
          (1)

  -------------------------------------------------
  now we take other edge , edge 1 and edge 2
  to find method - edge 1 hai, node 0 wale set mein, and edge 2 hai diff set mein, now we check ki dono ki rank kya hai, edge 1 wale set ki rank 1 hai, and edge 2 wale set ki rank 0 hai, to lower rank set ko higher rank set mein merge kr denge, means edge 2 wale set ko edge 1 wale set mein merge kr denge, and rank update ho jayegi 2, to dono array aise dikhenge

   unionFind array
        ┌──────────┬───┬───┬───┬───┬───┬───┐
        │ Node     │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │
        ├──────────┼───┼───┼───┼───┼───┼───┤
        │          │ 0 │ 0 │ 0 │ 3 │ 4 │ 5 │
        └──────────┴───┴───┴───┴───┴───┴───┘

    and rank array

        ┌──────────┬───┬───┬───┬───┬───┬───┐
        │ Node     │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │
        ├──────────┼───┼───┼───┼───┼───┼───┤
        │ Rank     │ 2 │ 0 │ 0 │ 0 │ 0 │ 0 │
        └──────────┴───┴───┴───┴───┴───┴───┘

   continue same thing for edges , but agar ham edge 0 and edge 2 choose krte hai to find method - dono node same set mein belong krte hai, to union nahi hoga and
   !"cycle detect ho jayega"

  yahi Disjoint set ka logic hai, aur iska use Kruskal's Algorithm mein hota hai, jisme hame minimum spanning tree find karna hota hai, and cycle detect karna hota hai, and ye dono operation find and union ke through hota hai.
*/
//=================================================

//! Krushkal's Algorithm (Minimum Spanning Tree)
//* this algorithm is used to find MST in "Connected Undirected Weighted Graph" and it is a "Greedy Algorithm" same as Prim's Algorithm, but here we use Disjoint Set Union (DSU) or Union-Find data structure to detect cycle in graph.

/*
Undirected weighted graph:

                    (3) -----5----- (2) -----8----- (5)
                   /  | \             \             /
                9 /  1|  \3          3 \         7 /
                 /    |    \             \       /
               (4)---4---(0) -----2----- (1)

Edges (node-node: weight):
  (4)-(3): 9     (4)-(0): 4     (3)-(0): 1
  (3)-(2): 5     (3)-(1): 3     (0)-(1): 2
  (2)-(1): 3     (2)-(5): 8     (1)-(5): 7

*/

//! Question - we need to find MST of this given graph

/*
  ? Answer:

  hamne MST ke liye phle ek method dekhi hai, jo hai Prim's Algorithm jisme ham , min-heap/priority queue ka use krke, har node ke liye minimum edge find krte hain, sbse minimum weight wala edge ko select krte hain, aur uske adjacent nodes ke liye minimum edge find krte hain, and ye process tab tak repeat hota hai jab tak sare nodes visit na ho jayein. and sabhi ko visit karne ke baad, hamare paas minimum spanning tree aa jata hai.

  now we find MST using Kruskal's Algorithm,  (here we use concept of Disjoint Set Union (DSU) or Union-Find data structure, which is used to detect cycle in graph)
  * There are some steps

  1. Sort all Edges [Ascedending Order] (Whatever egdes are given in the graph, we sort them in increasing order of their weights, because we need to find minimum spanning tree, so we need to select minimum weight edges first, this is the greedy approach)

  2. now after sorting, take one edge at a time [explore one by one each edge] and create Union-Find for all n-nodes,
  if no-cycle , add in unionFind Array
  if cycle, then ignore [skip] that edge and move to next edge

  3. Stop when MST has (n-1) edges, where n is number of nodes in the graph. qki ham phle bhi padh chuke hain ki tree mein total nodes = n, and total edges = n-1, agar ham n edges hi le lenge to wo firse ghoom fir k wahi pahuchega and cycle bn jayegi and we dont want cycle in MST, so we need to take only (n-1) edges in MST.
  --------------------------------------

  now start solving [sorting edges in ascending order of their weights]

  /// [node1, node2, weight]
  0 -> 3 , weight = 1
  0 -> 1 , weight = 2
  1 -> 3 , weight = 3
  1 -> 2 , weight = 3
  0 -> 4 , weight = 4
  3 -> 2 , weight = 5
  1 -> 5 , weight = 7
  2 -> 5 , weight = 8
  4 -> 3 , weight = 9

  now we go to step 2, we go to each edge one by one and use Union-Find

  how many nodes we have in the graph? 6 nodes (0,1,2,3,4,5), so we need to take only (n-1) = 5 edges in MST.

  to ab sorting wale edges ko ek ek karke explore karte hain aur Union-Find ka use karte hain, agar cycle nahi banta hai to us edge ko MST mein add karte hain, agar cycle banta hai to us edge ko ignore karte hain. [graph mein dekhte jana and visualise krna ok]

  lets take edge [FIRST] (0,3) to abhi tak koi edge nahi liya hai, so no cycle banta hai, so we add this edge in MST.

  then we take next [SECOND] edge (0,1), abhi tak koi cycle nahi banta hai, so we add this edge in MST.

  then we take next edge (1,3), to yes graph mein dekhne par pta chal rha hai ki "There is a cycle" , so we ignore this edge and move to next edge (1,2)

  edge [THIRD] (1,2) ko lete hain, abhi tak koi cycle nahi banta hai, so we add this edge in MST.
  now , edge [FOURTH] (0,4) ko lete hain, abhi tak koi cycle nahi banta hai, so we add this edge in MST.

  now , edge (3,2) ko lete hain, to graph mein dekhne par pta chal rha hai ki "There is a cycle" , so we ignore this edge and move to next edge (1,5)

  edge [FIFTH] (1,5) ko lete hain, abhi tak koi cycle nahi banta hai, so we add this edge in MST.

  hame n-1 = 5 edges mil gaye hain, so we stop here and hamara MST is ready, and the edges in MST are:
  (0,3), (0,1), (1,2), (0,4), (1,5)
now we can calculate the total weight of MST, which is 1 + 2 + 3 + 4 + 7 = 17
*/

//? There is one more example in theory with actual unionFind array and rank array, with sorting in ascending order and how we are adding edges in MST and how we are ignoring edges in MST, you can check that example in this image - Folder is in practice folder, and then go to public folder and then folder called "phase11bkrushkalExample" there is image ok = "LOGIC_DSA_Learning/practice/public/phase11bkrushkalExample/Sshot12-16 26.jpg"


//! Now we will implement Kruskal's Algorithm in code
// firstly we create unionFind class, which will have methods for union and find, and then we will implement Kruskal's Algorithm using this unionFind class.
// Like we create classes in heap, priority queue, and other data structures, we will create a class for unionFind as well, and then we will use this class in our Kruskal's Algorithm implementation.

class UnionFind {
  constructor(numberOfNodes) {
    this.parentRootArray = new Array(numberOfNodes).fill(0).map((_, idx) => idx); // initially each node is its own parent/root, so we fill the array with index values

    this.rankArray = new Array(numberOfNodes).fill(0); // initially each node has rank 0, so we fill the array with 0s , we can start with rank 1 as well

  }

  // Find Method
  find(x) {
    if (this.parentRootArray[x] !== x) {
      this.parentRootArray[x] = this.find(this.parentRootArray[x]); // agar given node ka parent/root khud nahi hai, to ye function recursively call hoga, aur parent/root ko find karega, and then we will do path compression, so that next time we can find the parent/root in O(1) time. 
    }
    return this.parentRootArray[x];
  }

  // Union Method
  union(x, y) {
    // firstly we have to find the parent/root of both nodes x and y, if both nodes have same parent/root, then they are in same set, and we cannot add this edge in MST, because it will create a cycle, so we return false. otherwise we will union them and return true.

    let parentOfX = this.find(x);
    let parentOfY = this.find(y);

    if (parentOfX === parentOfY) return false; // cycle detected, so we cannot add this edge in MS

    // we came here , means parent not equal, we need to union them using thier rank

    if (this.rankArray[parentOfX] < this.rankArray[parentOfY]) {
      this.parentRootArray[parentOfX] = parentOfY; // smaller rank attached to grater one
    }
    else if (this.rankArray[parentOfX] > this.rankArray[parentOfY]) {
      this.parentRootArray[parentOfY] = parentOfX; // smaller rank attached to grater one
    }
    else {
      // if both have same rank, then we can make any one as parent/root, and increase its rank by 1
      this.parentRootArray[parentOfY] = parentOfX; // we made X as parent of Y 
      this.rankArray[parentOfX] += 1; // so we increase the rank of X by 1
    }
    return true; // union done successfully, so we return true
  }
}

//! Now we will implement Kruskal's Algorithm using this UnionFind class
const edges = [
  // [node1, node2, weight]
  [0, 1, 4], [0, 2, 4], [1, 2, 2],
  [2, 3, 3], [2, 5, 2], [2, 4, 4],
  [3, 4, 3], [5, 4, 3]
]

function kruskalMST(edges, numberOfNodes) {
  // firstly we sort the edges in ascending order of their weights
  edges.sort((a, b) => a[2] - b[2]); // a[2] is weight of edge a, b[2] is weight of edge b

  // now we create unionFind for all n nodes
  const unionFind = new UnionFind(numberOfNodes);

  // now we will iterate through the sorted edges and add them to MST if they do not create a cycle
  const mstEdges = [];
  let mstWeightCount = 0;

  for (let i = 0; i < edges.length; i++) {
    const [node1, node2, weight] = edges[i];

    if (unionFind.union(node1, node2)) {
      // if union is successful, means no cycle created, so we add this edge to MST
      mstEdges.push([node1, node2, weight]);
      mstWeightCount += weight;
    }
    // if we have already added (n-1) edges to MST, we can stop here
    if (mstEdges.length === numberOfNodes - 1) {
      console.log("MST Edges:", mstEdges);
      console.log("MST Weight:", mstWeightCount);
      break;
    }
  }
  return { mstEdges, mstWeightCount };
}
kruskalMST(edges, 6);

/* Output:
MST Edges: [ [ 1, 2, 2 ], [ 2, 5, 2 ], [ 2, 3, 3 ], [ 3, 4, 3 ], [ 0, 1, 4 ] ]
MST Weight: 14
*/
//===========================================================

//! ⭐ If you target a big FAANG , MNC company, then you "SHOULD" know both Prim's and Kruskal's Algorithm, because in interviews they can ask you to implement either of them, and they can also ask you to find MST using both algorithms, so you should know both algorithms.

//===========================================================

//! Prim's vs Kruskal's Algorithm [Comparison]

/*
  ! Prim's Algorithm:
 ? 1. This algorithm is very "similar" to Dijkstra's Algorithm, we just start with a node and keep expanding to adjacent nodes and select the minimum weight edge {become greedy}, and keep adding edges to the MST until we have (n-1) edges in MST.

 ? 2. This algorithm is very good for dense graphs, [lots of edges, interconnected nodes], because we can use min-heap/priority queue

 ? 3. Here we start with a single source node and expand the tree from that node {and being greedy and using priority queue}, and keep adding edges to the MST until we have (n-1) edges in MST.

 * 4. Basic IMP things is - "Priority Queue" + 'Visited Array' + 'Greedy Approach' + 'Keep adding edges to MST until we have (n-1) edges in MST'

 ? 5. Time Complexity: O(E log V) , where E is number of edges and V is number of vertices/nodes in the graph, because we are using min-heap/priority queue to find minimum weight edge, and we are doing this for all edges in the graph means expanding through their adjacent nodes/list.
 space complexity same for both algorithms, O(V) for visited array and O(E) for edges array, so total space complexity is O(V + E)
 * if we  have dense graph, then that E log V will be more than E log E, so Prim's Algorithm is better for dense graphs, and Kruskal's Algorithm is better for sparse graphs.

 ? 6. When we start Prim's algorithm , we need to start with a "Adjancy List + Priority Queue"
 if we have to use prim's and we got edge list, then we need to convert that edge list into adjancy list first, and then we can use prim's algorithm.

 ? 7. If edges are greater than vertices/nodes, then choose Prim's Algorithm it is better.

! Kruskal's Algorithm:
 ? 1. In This algorithm, we sort all edges in ascending order of their weights, and then we keep adding edges to the MST if they do not create a cycle, until we have (n-1) edges in MST.
  "We dont expand a tree from single source node, we just pickup edges based on their weights and add them to MST if they do not create a cycle, until n-1 edges"

  ? 2. This algorithm is very good for sparse graphs, [less edges, less interconnected nodes], because we can use union-find data structure to
  *detect cycle in graph.

 ? 3. Here we dont start with a single source node, we just sort all edges in ascending order of their weights, and then we keep adding edges to the MST if they do not create a cycle, until we have (n-1) edges in MST.

 * 4. Basic IMP things is - "Union-Find Data Structure" + 'Greedy Approach' + 'Keep adding edges to MST until we have (n-1) edges in MST'.

 ? 5. Time Complexity: O(E log E) , where E is number of edges in the graph, because we are sorting all edges in ascending order of their weights that's why it is E log E, because best sorting time complexity is always (n log n), and then we are doing union-find operations for all edges in the graph.

 ? 6. When we start Kruskal's algorithm , we need to start with a "Edges List + Union-Find Data Structure"
 if we have to use Kruskal's and we got adjancy list, then we need to convert that adjancy list into edges list first, and then we can use Kruskal's algorithm.

 ? 7. If edges are less than vertices/nodes, then choose Kruskal's Algorithm it is better.
*/

//================================================

//! Revision 

/*
///! =============================================================
///! 1. GRAPH - BASIC REVISION
///! =============================================================

Graph ek aisi data structure hai jo objects ke beech relationships ya connections ko
represent karti hai. Isme:
1. Vertices ya Nodes entities ko represent karte hain.
2. Edges vertices ke beech ke connections ko represent karte hain.

Mathematical form:
G = (V, E)

jahan V = vertices ka set aur E = edges ka set hai.

? Main Terms:
1. Degree:
   Kisi node se connected edges ki count. Undirected graph mein degree direct edge count
   hoti hai. Directed graph mein in-degree aur out-degree alag alag hoti hain.

2. In-degree:
   Kisi node ke andar aane wali directed edges ki count.

3. Out-degree:
   Kisi node se bahar jaane wali directed edges ki count.

4. Path:
   Ek node se doosre node tak edges follow karke jaane ka route.
   Same node se same node tak ka path cycle bhi ho sakta hai.

5. Cycle:
   Start aur end same node par ho aur beech mein edges ka ek valid loop ban raha ho.

? Graph Types:
1. Undirected Graph:
   Edge A-B dono direction mein valid hoti hai.
   Example: Facebook friendship, LinkedIn connection.

2. Directed Graph ya Digraph:
   A -> B ka matlab sirf A se B ja sakte hain.
   Example: Instagram follow, YouTube channel subscription.

3. Weighted Graph:
   Har edge ke saath cost, distance, time, price ya weight hota hai.

4. Unweighted Graph:
   Edges par koi weight nahi hota. Sab edges equal cost wali maan lete hain.

5. Cyclic Graph:
   Graph mein kam se kam ek cycle exist karti hai.

6. Acyclic Graph:
   Koi cycle nahi hoti. Directed aur acyclic graph ko DAG bolte hain.

7. Connected Graph:
   Ek node se har doosre node tak koi na koi path exist karta hai.

8. Disconnected Graph:
   Graph ke andar multiple components hotey hain aur kuch nodes ek doosre se
   reachable nahi hotey.

? Important:
Tree ek special type ka graph hai jo:
1. Connected hota hai.
2. Acyclic hota hai.
3. N nodes ke liye generally N-1 edges hoti hain.

Graph general ho sakta hai; woh directed/undirected, cyclic/acyclic,
connected/disconnected kuch bhi ho sakta hai.


///! =============================================================
///! 2. GRAPH REPRESENTATION
///! =============================================================

Graph ko mostly do methods se represent karte hain:

? 1. Adjacency List:
Har node ke saath uske neighbors ki list store hoti hai.
Ye sparse graph ke liye memory-efficient hoti hai.

Example:
0 -> [1, 2]
1 -> [3]
2 -> [3]
3 -> []

Weighted graph mein adjacency list har neighbor ke saath weight bhi store karti hai:
[neighbor, weight]

? 2. Adjacency Matrix:
N x N matrix hoti hai jahan matrix[i][j] edge ka weight ya 1/0 represent karta hai.
Weighted graph ke liye weight aur no-edge ke liye Infinity common convention hai.
Dense graph ke liye matrix useful ho sakti hai.

Leetcode ya coding questions mein:
1. Edges ka array diya ho to adjacency list bana lo.
2. Directed graph mein sirf specified direction mein edge add hoti hai.
3. Undirected graph mein edge ko do nodes dono ke neighbors mein add karna padta hai.


///! =============================================================
///! 3. BFS - BREADTH FIRST SEARCH
///! =============================================================

BFS level-by-level traversal hai.
Queue use hoti hai:
1. Start node ko queue aur visited mein add karo.
2. Queue se front node nikalo.
3. Uske unvisited neighbors ko visited aur queue mein add karo.
4. Queue empty hone tak repeat karo.

BFS yaad rakhne ka simple funda:
"Ek level complete karo, then next level."

BFS ke main uses:
1. Shortest path in unweighted graph.
2. Level-order traversal jaisi problems.
3. Nearest node ya minimum edges wali problem.
4. Connected components ya valid path checking.

Time complexity generally: O(V + E)
Space complexity: O(V)


///! =============================================================
///! 4. DFS - DEPTH FIRST SEARCH
///! =============================================================

DFS depth tak ghuskar traversal karta hai.
Stack ya recursion use hoti hai.

Recursive DFS logic:
1. Current node ko visited mark karo.
2. Har unvisited neighbor par DFS call karo.
3. Koi neighbor bach na jaye; all components ke liye loop bhi lagao.

DFS yaad rakhne ka simple funda:
"Jitna depth tak ja sakte ho, jao; phir backtrack karo."

DFS ke main uses:
1. Connected components.
2. Cycle detection.
3. All paths.
4. Topological sort.
5. Backtracking based graph problems.

Time complexity generally: O(V + E)
Space complexity: O(V), recursion stack ke कारण.


///! =============================================================
///! 5. BFS vs DFS QUICK REVISION
///! =============================================================

BFS:
1. Queue.
2. Level-wise.
3. Minimum edges/shortest path in unweighted graph.
4. Level order type problems.

DFS:
1. Stack ya recursion.
2. Depth-wise.
3. Cycle, components, paths, dependencies.
4. Backtracking aur postorder-style processing.


///! =============================================================
///! 6. GRAPH CLONE
///! =============================================================

Graph clone problem mein original graph ke har node ka clone banana hota hai
and cloned neighbors bhi original ke corresponding clone nodes hone chahiye.

Sabse important point:
Original node -> clone node mapping.
Map use karke do cheezein ho jaati hain:
1. Har original node ka ek hi clone milta hai.
2. Cyclic ya already visited nodes par duplicate clone nahi banta.

BFS Clone:
1. Root ka clone bana kar Map mein original root -> clone root daalo.
2. Queue mein original root daalo.
3. Current node ke har neighbor ko process karo.
4. Neighbor pehle clone nahi hua to queue mein original neighbor add karo
   aur Map mein clone neighbor create karo.
5. clone current ke neighbors mein clone neighbor push karo.

DFS Clone:
1. Original node ka clone create karo and Map mein store karo.
2. Ye clone ko Map mein insert karna neighbor recursion se pehle zaroori hai,
   warna cycle mein infinite recursion ho sakti hai.
3. Har original neighbor ke liye recursively clone lao aur clone neighbor list mein
   push karo.

Revision line:
"Graph clone = Map + traversal + clone neighbor connection"


///! =============================================================
///! 7. VALID PATH / SOURCE TO DESTINATION
///! =============================================================

Valid path problem mein edges se undirected adjacency list banate hain
kyunki question mein A se B ka edge ho to B se A bhi valid ho sakta hai.

Logic:
1. Source ko visited aur queue/stack mein daalo.
2. Traversal start karo.
3. Destination milte hi true return karo.
4. End tak nahi mila to false.

BFS ya DFS dono valid hain. BFS ya DFS ka selection is problem mein distance nahi,
sirf reachability determine karni hai.


///! =============================================================
///! 8. ALL PATHS FROM SOURCE TO TARGET
///! =============================================================

Adjacency list already DAG/graph form mein mil sakti hai.
Current path ko recursion/DFS ke saath maintain karte hain.

Logic:
1. Source ko path mein add karo.
2. Current target ke barabar ho to path copy karke result mein add karo.
3. Sabhi neighbors par DFS/chhoti function call karo.
4. Backtracking mein current node ko path se hatao.

Backtracking isliye zaroori hai:
Ek node ek particular path mein temporary visitor hai.
Woh node ko remove na karo to doosre path mein extra node leak ho jayega.


///! =============================================================
///! 9. RECONSTRUCT ITinerary - HIERHOLZER
///! =============================================================

Itinerary problem directed tickets ka Eulerian path find karti hai:
Har ticket/edge exactly one time use honi chahiye.

Main logic:
1. JFK se start karo.
2. Adjacency list banakar destinations ko lexicographically sort karo.
3. Sabse chhota destination choose karne ke liye DFS/postorder traversal karo.
4. Chhote destinations ko pehle consume karo.
5. Destination list empty hone ke baad current airport ko result mein push karo.
6. Final result reverse karo.

Greedy sorting se lexical smallest valid itinerary milti hai.
Unhe key edge case: Kuch nodes par reach karne ke baad backtrack/forced finish
ke through airport list build hoti hai; isliye immediate forward result push nahi karte.

Revision line:
"Consume edges first, add airport after/last, then reverse."


///! =============================================================
///! 10. CYCLE DETECTION IN UNDIRECTED GRAPH
///! =============================================================

Undirected graph mein DFS ke saath current node aur parent track karte hain.

Cycle rule:
Agar koi neighbor already visited hai aur woh immediate parent nahi hai,
to graph mein cycle hai.

Reason:
Current ke parent edge ke alawa koi aur visited neighbor milta hai
to dusra route wapas aa raha hai, jiski wajah se cycle ban raha hai.

Self-loop bhi custom edge case ho sakti hai.
Disconnected components ke liye har node ko separately DFS karna padta hai.


///! =============================================================
///! 11. TOPOLOGICAL SORT
///! =============================================================

Topological sort sirf Directed Acyclic Graph ke liye possible hai.
Rule:
U -> V ho to U hamesha V se pehle aana chahiye.

Real-life uses:
1. Course prerequisites.
2. Task scheduling.
3. Package/build dependency resolution.

Multiple valid topological orders ho sakte hain.

? DFS Based Approach:
1. Har unvisited node par DFS call karo.
2. Us node ke sab neighbors process hone ke baad current node ko result mein push karo.
3. Final result reverse karo.

Reason:
DFS dependency ko neeche tak le jaata hai.
Phir backtracking ke time dependent node ke baad parent ko store karte hain.

? BFS/Kahn's Algorithm:
1. Har node ka indegree calculate karo.
2. In-degree 0 wale sab nodes queue mein daalo.
3. Queue se node nikaalo aur result mein add karo.
4. Uske neighbors ke indegree ko 1 se reduce karo.
5. Indegree 0 par aate hi neighbor ko queue mein daalo.
6. Result ki length n ke equal ho to valid topological sort mila.

Cycle Detection using Kahn:
Agar processed nodes ki count n ke equal nahi hoti,
to graph mein cycle hai aur topological sort possible nahi hai.


///! =============================================================
///! 12. SHORTEST PATH ALGORITHMS - ALGORITHM SELECTION
///! =============================================================

? 1. Unweighted Graph:
Algorithm: BFS
Reason: Level order traversal hamesha minimum number of edges deta hai.

? 2. Weighted Graph, all weights non-negative:
Algorithm: Dijkstra
Reason: Priority queue se minimum current distance wala node pehle milta hai.

? 3. Weighted Graph, negative weights allowed:
Algorithm: Bellman-Ford
Reason: Har edge ko repeatedly relax karta hai.

? 4. Every pair of nodes ke beech shortest path:
Algorithm: Floyd-Warshall
Reason: Har node ko intermediate node consider karta hai.

? Interview reminder:
Negative weight cycle Dijkstra ke saath allowed nahi hai.
Dijkstra aur Bellman-Ford single source algorithms hain.
Floyd-Warshall all-pairs algorithm hai.


///! =============================================================
///! 13. BFS SHORTEST DISTANCE - UNWEIGHTED
///! =============================================================

Minimum edges wale shortest path ke liye distance array banate hain.
1. Source ki distance 0.
2. Baki sabki distance Infinity.
3. Queue mein source daalo.
4. Neighbor first time milta hai to:
   distance[neighbor] = distance[current] + 1
   aur neighbor ko queue mein daalo.

Shortest path distance mil jaati hai.
Minimum number of edges ke liye yahi best approach hai.

Agar shortest path ke actual nodes bhi chahiye:
1. distance array bhi rakhna hota hai.
2. parent array mein har neighbor ka parent current node store karna hota hai.
3. Target milne ke baad target se parent follow karte hue source tak backtrack karo.
4. Backtracked array ko reverse karo.


///! =============================================================
///! 14. DIJKSTRA'S ALGORITHM
///! =============================================================

Dijkstra weighted graph mein minimum cost nikalta hai,
but sab weights non-negative means positive hona chahiye.

Inputs:
1. Graph adjacency list of [neighbor, weight].
2. Source node.
3. Optional target node.

Logic:
1. Source ki distance 0 and baaki nodes ki Infinity.
2. Min-heap/priority queue mein [source, 0] daalo.
3. Minimum distance node ko root se nikalo.
4. Purani stale entry ho to ignore karo.
5. Har neighbor ke liye relaxation check karo:
   candidate = currentDistance + edgeWeight
   agar candidate < distance[neighbor], to distance update karo
   aur neighbor ko queue mein updated distance ke saath daalo.
6. Target milte hi result return kar sakte hain.

Greedy reason:
"Har step par abhi tak sabse kam distance wala unvisited node choose karte hain."

Dijkstra with min-heap:
Time: O((V + E) log V)
Space: O(V)

Negative edge aa jaaye to Dijkstra ka greedy assumption toot sakta hai,
isliye Bellman-Ford use karo.

Agar actual shortest path bhi chahiye to distance ke saath parent array maintain karo.


///! =============================================================
///! 15. BELLMAN-FORD ALGORITHM
///! =============================================================

Bellman-Ford negative weights ke saath single-source shortest path deta hai.
Isme negative weight cycle allow nahi hota agar finite answer chahiye.

Logic:
1. Source ki distance 0.
2. Baki sabki distance Infinity.
3. n nodes ke liye maximum n-1 rounds edge relaxation karo.
4. Har edge [from, to, weight] ke liye:
   candidate = distance[from] + weight
   agar candidate < distance[to], to distance[to] update karo.
5. Agar poore round mein koi update nahi hua to early stop.

Relaxation ka matlab:
"Kya current edge ke through destination tak pahunchne ki distance aur chhoti mil gayi?"

Negative Cycle Detection:
Relaxation ke baad ek aur baar sab edges check karo.
Agar ab bhi koi edge relax ho sakti hai,
to graph mein negative weight cycle hai.

Cycle detect ho:
Target finite shortest path possible nahi hai; usually -Infinity ya null return hota hai.

Bellman-Ford:
Time: O(V * E)
Space: O(V)


///! =============================================================
///! 16. FLOYD-WARSHALL ALGORITHM
///! =============================================================

Floyd-Warshall har source se har destination tak shortest distance nikalta hai.
2D distance matrix use hoti hai.

Initial Matrix:
1. distance[i][i] = 0
2. Direct edge ho to edge weight
3. Edge na ho to Infinity

Core formula:
distance[i][j] = min(
    distance[i][j],
    distance[i][k] + distance[k][j]
)

K ko intermediate node maana jaata hai.
I se J ka route direct ho ya I -> K -> J ke through,
jo kam distance de usko store karo.

Triple loop order:
1. k = intermediate node
2. i = source
3. j = destination

Negative weights allowed hain.
Negative cycle check ke liye matrix diagonal check kar sakte hain:
Agar distance[i][i] < 0 ho jaaye,
to node i se related negative weight cycle exist karti hai.

Floyd-Warshall:
Time: O(V^3)
Space: O(V^2)


///! =============================================================
///! 17. SHORTEST PATH ALGORITHMS COMPARISON
///! =============================================================

BFS:
1. Unweighted graph.
2. Minimum edges.
3. O(V + E).

Dijkstra:
1. Weighted graph.
2. Non-negative weights.
3. Priority queue + greedy.
4. O((V + E) log V).

Bellman-Ford:
1. Weighted graph.
2. Negative edges allowed.
3. Dynamic relaxation.
4. Negative cycle detection.
5. O(V * E).

Floyd-Warshall:
1. All-pairs shortest path.
2. Negative edges allowed.
3. 2D matrix.
4. O(V^3).


///! =============================================================
///! 18. SPANNING TREE
///! =============================================================

Spanning tree connected undirected graph ka subgraph hai:
1. Sare vertices included honge.
2. Connected rahega.
3. No cycle hoga.
4. Exact N-1 edges hongi.

Ek graph ke multiple spanning trees ho sakte hain.

Minimum Spanning Tree (MST):
Jis spanning tree ka total edge weight sabse minimum ho,
woh MST hota hai.

MST sirf connected undirected weighted graph ke liye meaningful hai.
MST ke edges ki count N-1 hoti hai.

MST ke uses:
1. Minimum cost network.
2. Road, cable, communication network design.
3. Clustering aur optimization.


///! =============================================================
///! 19. PRIM'S ALGORITHM
///! =============================================================

Prim MST ko ek source node se start karke grow karta hai.
Dijkstra jaisa lagta hai, but goal shortest distance se node reach karna nahi,
MST ke minimum edge weight se tree expand karna hai.

Required:
1. Adjacency list.
2. Priority queue/min-heap.
3. Visited array.

Logic:
1. Koi start node choose karo.
2. Us node ko visited mark karo.
3. Uske sab edges ko min-heap mein daalo.
4. Minimum weight edge nikalo.
5. Edge ka destination already visited ho to ignore karo.
6. Naya destination visited ho aur edge weight MST weight mein add karo.
7. Us destination ke adjacent edges queue mein daalo.
8. MST mein N-1 edges hone tak repeat karo.

Prim starts with:
"One node, then expand the tree."

Dense graph ke liye useful, especially adjacency list available ho.

Prim:
Time: O(E log V)
Space: O(V + E)


///! =============================================================
///! 20. DISJOINT SET / UNION-FIND
///! =============================================================

Disjoint Set Union kitni alag components/sets hain,
woh efficiently track karta hai.

Do operations:

? Find:
Kisi node ka root/parent find karta hai.
Matalab node kis set/component mein belong karta hai.

? Union:
Do different sets ko merge karta hai.
Agar dono ka root same ho, to woh already same set mein hain.

Cycle Detection:
Undirected graph mein edge (x, y) dekhkar:
1. find(x) aur find(y) karo.
2. Root same ho to edge cycle create karti hai.
3. Root alag ho to union(x, y) karo.

Initial state:
Har node apna khud parent/root hota hai.

Rank ya Size:
Chhota rank/size wala set bade set ke root ke neeche attach hota hai.
Isse tree shallow rehta hai.

Path Compression:
Find(x) ke time x se root tak ke nodes ko directly root se attach kar dete hain.
Isse future find calls fast ho jaati hain.

DSU ke baad time mostly near O(Alpha(N)),
jise almost constant maana jaata hai.


///! =============================================================
///! 21. KRUSKAL'S ALGORITHM
///! =============================================================

Kruskal MST nikalne ke liye global sabse cheapest edge choose karta hai.
DSU/Union-Find cycle detect karne ke liye use hota hai.

Logic:
1. Sare edges ko weight ke ascending order mein sort karo.
2. Union-Find create karo; har node initially separate set.
3. Sabse light edge se start karo.
4. Edge ke two nodes ka find/root check karo.
5. Root alag ho to union karo aur edge ko MST mein add karo.
6. Root same ho to edge ignore karo, kyunki cycle banegi.
7. MST mein N-1 edges milte hi stop karo.

Kruskal starts with:
"All edges sorted, then select cheapest non-cycle edges."

Ye sparse graph ke liye acha hai,
kyunki edge sorting aur DSU cycle detection efficient rehta hai.

Kruskal:
Time: O(E log E)
Space: O(V + E)

Given undirected weighted graph mein sorting + greedy selection
MST ka minimum total weight guarantee karta hai.


///! =============================================================
///! 22. PRIM vs KRUSKAL
///! =============================================================

Prim:
1. Start node se tree grow hota hai.
2. Priority queue/min-heap use hoti hai.
3. Visited nodes track hote hain.
4. Dense graph ke liye suitable.
5. Input adjacency list ho to convenient.
6. Time O(E log V).

Kruskal:
1. Edges globally weight sort hote hain.
2. Union-Find cycle detection use karta hai.
3. Source node ki need nahi.
4. Sparse graph ke liye suitable.
5. Input edge list ho to convenient.
6. Time O(E log E).

Interviews mein:
Prim ka answer Dijkstra jaisa structure ho sakta hai,
but Prim MST cost aur visited nodes track karta hai.

Kruskal ka answer Union-Find ke bina incomplete hai.


///! =============================================================
///! 23. MST FINAL EXAMPLE REVISION
///! =============================================================

Kruskal example ke sorted edges:
0-3 weight 1
0-1 weight 2
1-3 weight 3 -> cycle, skip
1-2 weight 3
0-4 weight 4
3-2 weight 5 -> cycle, skip
1-5 weight 7

N = 6 nodes hone par N-1 = 5 edges MST mein aati hain.

Selected edges:
(0,3), (0,1), (1,2), (0,4), (1,5)

Total weight:
1 + 2 + 3 + 4 + 7 = 17

Code implementation mein MST edge output:
1. Sorted edges.
2. Union success edge selected.
3. Union false edge skipped/cycle.
4. Count N-1 milte hi stop.


///! =============================================================
///! 24. INTERVIEW MEMORY CHECKLIST
///! =============================================================

Graph question dekho to pehle identify karo:
1. Directed ya undirected?
2. Weighted ya unweighted?
3. Cyclic ya acyclic?
4. Connected/disconnected?
5. Source fixed hai ya all-pairs?
6. Negative weight hai?
7. Need distance, path, all paths, cycle, ya MST?

Unweighted + shortest:
BFS.

Weighted + non-negative:
Dijkstra.

Weighted + negative edges:
Bellman-Ford, and negative-cycle check.

All pairs:
Floyd-Warshall.

Dependencies:
Topological sort.

Cycle + undirected:
DFS parent check ya DSU.

MST:
Prim with adjacency list/min-heap
ya Kruskal with edge list/DSU.

Final one-line revision:
"Traversal ke liye BFS/DFS, shortest path ke liye BFS/Dijkstra/Bellman-Ford,
all-pairs ke liye Floyd-Warshall, dependencies ke liye topological sort,
cycle ke liye visited/DSU, aur MST ke liye Prim/Kruskal."
*/