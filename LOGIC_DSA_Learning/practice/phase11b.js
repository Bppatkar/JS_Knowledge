//! Leetcodde 1319. Number of Operations to Make Network Connected
var makeConnected = function (n, connections) {
  // we need "At-Least" n-1 cables to connect n computers, because each cable connects 2 computers, so if we have less than n-1 cables, we can't connect all computers.

  //! Question is simple that- how many minimum no. of cable we need to connect all computers.

  // logic is that - we need to "At-Least" n-1 cables to connect n computers, 
  // and we need to count components in graph, because we need to connect all components with cables, so we need (components - 1) cables to connect all components.
  // simply means - in first example there is image in lc question is that - all connected onces is one component and rest one is other component, so we need 1 cable to connect both components, so answer is 1. means [2 components - 1] = 1 cable needed to connect both components.

  // second example image - all connected onces is one component and rest 2 are other components, so we need 2 cables to connect both components, so answer is 2. means [3 components - 1] = 2 cable needed to connect both components.

  if (connections.length < n - 1) return -1; //! if we have less than n-1 cables, we can't connect all computers.

  // we need to count components in graph, because we need to connect all components with cables, so we need (components - 1) cables to connect all components. 
  // we can use any graph traversal algorithm like DFS or BFS ,or union find to count components in graph.
  // we are using BFS here to count components in graph.


  // we just start BFS from each node and mark all connected nodes as visited, and count how many times we start BFS, that will be the number of components in graph.

  let graph = Array.from({ length: n }, () => []); // create graph as adjacency list {it should be array of arrays, because we need to store connected nodes for each node, so we can use array of arrays to store connected nodes for each node.}

  // we need to create graph as adjacency list, because we need to traverse graph using BFS, so we need to know which nodes are connected to which nodes, we have connections array which tells us which nodes are connected to which nodes, so we can create graph as adjacency list.

  for (let [from, to] of connections) {
    graph[from].push(to);
    graph[to].push(from);
  }
  // we convert connections array to graph as adjacency list, this is how it looks like
  /* 
   graph = [
    [1, 2], // 0 is connected to 1 and 2
    [0, 2], // 1 is connected to 0 and 2
    [0, 1], // 2 is connected to 0 and 1
    [],     // 3 is not connected to any node
    [],     // 4 is not connected to any node
    []      // 5 is not connected to any node
   ]
  */

  // now we can use BFS to count components in graph, we will use a visited array to mark visited nodes, and a queue to traverse graph using BFS.

  let visitedArr = new Array(n).fill(false); // create visited array to mark visited nodes, initially all nodes are unvisited.

  let componentsCounts = 0; // create a variable to count components in graph, initially 0.

  for (let i = 0; i < n; i++) {
    if (!visitedArr[i]) {
      componentsCounts++; // if node is unvisited, we increment components count, because we found a new component.

      bfs(i, visitedArr, graph); // if node is unvisited, we start BFS , we also pass visited array and graph which has adjancy list to BFS function, so we can mark visited nodes and traverse graph using BFS.
    }
  }
  return componentsCounts - 1; // we need (components - 1) cables to connect all components, so we return (componentsCounts - 1).
};

function bfs(node, visitedArr, graph) {
  // in bfs we use queue

  let queue = [node];

  while (queue.length > 0) {
    let currNode = queue.shift();

    // exploring neighbors of current node
    for (let neighbor of graph[currNode]) {
      if (!visitedArr[neighbor]) {
        visitedArr[neighbor] = true;
        queue.push(neighbor);
      }
    }
  }

}

// let n = 4, connections = [[0, 1], [0, 2], [1, 2]]; // Output: 1
// let n1 = 6, connections1 = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3]]; // Output: 2
// let n2 = 6, connections2 = [[0, 1], [0, 2], [0, 3], [1, 2]]; // Output: -1

//! Same code without Comments
var makeConnected1 = function (n, connections) {
  if (connections.length < n - 1) return - 1;

  let graph = Array.from({ length: n }, () => []);

  let visitedArr = Array.from({ length: n }).fill(false);
  let noOfComponents = 0;

  for (let [from, to] of connections) {
    graph[from].push(to);
    graph[to].push(from);
  }

  for (let i = 0; i < n; i++) {
    if (!visitedArr[i]) {
      noOfComponents++;
      bfs(i, visitedArr, graph);
    }
  }

  return noOfComponents - 1;
};

function bfs1(node, visitedArr, graph) {
  let queue = [node];

  while (queue.length > 0) {
    let currNode = queue.shift();

    for (let neighbor of graph[currNode]) {
      if (!visitedArr[neighbor]) {
        visitedArr[neighbor] = true;
        queue.push(neighbor);
      }
    }
  }
}

//========================================================

//! Leetcode 787. Cheapest Flights Within K Stops

/*
K Stops ka matlab:
- source se dst tak chalate waqt maximum K intermediate (beech ke) cities allowed hain.
- Isliye maximum K + 1 flights/edges allowed hain.

Example: src = 0, dst = 2, k = 1
- 0 -> 1 -> 2 valid hai, kyunki beech mein sirf 1 city 1 hai.
- 0 -> 1 -> 3 -> 2 bhi valid hai ya phir isme 2 intermediate cities 1 aur 3 hain,
  isliye yeh 1 stop ki limit cross karta hai.

we can use BFS but BFS is used in Unweighted Graph, so we use BFS with some tweaks

logic is - we start from the src node and we just check the adjacent node , and we keep on counting the stops
as soon as the stops counting goes beyond K , we just keep on ignoring them, we also maintain the minimum distance for stops
-------------------------------------------
* Hum given graph ko adjacency list me convert q krte hain?
- Kyunki hume graph ke nodes ke beech ke connections ko efficiently traverse karna hai.
- Adjacency list me store karna easy hota hai.
? qki graph me hume ye pata hona chahiye ki kaunse nodes connected hain, aur adjacency list me hume ye easily pata chal jata hai ki kaunse nodes connected hain, aur hum easily traverse kar sakte hain graph ko BFS ya DFS ke through.
*/

var findCheapestPrice = function (n, flights, src, dst, k) {
  let graph = Array.from({ length: n }, () => []);

  // convert flights array to graph as adjacency list
  for (let [from, to, price] of flights) {
    graph[from].push([to, price]);
    // we dont need to add reverse edge because it is directed graph, so we just add edge from from to to with price.
  }

  // create minPrice array
  let minPrice = Array(n).fill(Infinity);
  minPrice[src] = 0; // min price to reach src is 0

  // now we use BFS with some tweaks and for BFS we use queue, and we also maintain the stops count and current price to reach that node.

  let queue = [[src, 0, 0]]; // queue will store [node, price, stops]

  while (queue.length) {
    let [currNode, currPrice, stops] = queue.shift();
    if (stops > k) continue; // agar stops ki count k se badi ho jaye to us neighbor ko explore nahi krege hm

    // exploring neighbors in graph,, see above what we push in graph [to, price]
    for (let [neighbor, neighborPrice] of graph[currNode]) {
      let newPrice = currPrice + neighborPrice;

      if (newPrice < minPrice[neighbor]) {
        minPrice[neighbor] = newPrice;
        queue.push([neighbor, newPrice, stops + 1]); // hame bs stop+1 push krna hai jisse ham stops count kr ske
      }
    }
  }
  return minPrice[dst] === Infinity ? -1 : minPrice[dst]; // agar dst tak pahuchne ka price infinity hai to iska matlab dst tak pahuchna possible nahi hai, to return -1 otherwise return minPrice[dst]
};

//========================================================
