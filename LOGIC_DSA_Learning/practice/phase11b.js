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

//! Leetcode 1976. Number of Ways to Arrive at Destination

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

var countPaths = function (n, roads) {
  // yaha dijkstra's algorithm ka use kar rhe hai, qki is algorithm mein ham shortest path find krte hai, ye algorithm mein sare weight positive hote hai, aur is problem mein bhi sare weight positive hai, isliye ham dijkstra's algorithm ka use kr rhe hai. isme ham priority queue ka use krte hai, and being greedy ham always shortest path ko explore krte hai, aur agar hame same shortest path milta hai to ham usko count krte hai, aur agar hame shorter path milta hai to ham usko update krte hai, aur agar hame longer path milta hai to ham usko ignore krte hai.

  let graph = Array.from({ length: n }, () => []); // create graph as adjacency list

  for (let [from, to, time] of roads) {
    graph[from].push([to, time]);
    graph[to].push([from, time]);
  }

  let minTime = Array(n).fill(Infinity); // min weight to reach each node
  let pathCount = Array(n).fill(0); // count of paths to reach each node

  minTime[0] = 0; // min weight to reach src is 0
  pathCount[0] = 1; // count of paths to reach src is 1 {0 to 0 is 1 path}

  // we use priority queue, and track minWeight/minTime to reach each node, and also pathCount

  let queue = new MinPriorityQueue({ priority: (x) => x[1] }); // x[1] is weight/time to reach that node, so we use it as priority
  //  let queue = new MinPriorityQueue((x) => x[1]); // leetcode mein builtin priority queue hai, jisme hum priority function pass krte hai, wahan comparator function pass krte hai, lekin yaha humne custom priority queue banaya hai, jisme hum priority function pass krte hai, jisme hum x[1] ko priority ke roop mein use karte hai, kyunki x[1] weight/time to reach that node hai.

  // Dijkstra's algorithm initialization
  queue.enqueue([0, 0]); // [node, weight/time] {thats why we use x[1] as priority in priority queue}

  while (!queue.isEmpty()) {
    let [currNode, currTime] = queue.dequeue();

    for (let [neighbor, neighborTime] of graph[currNode]) {
      let newTime = currTime + neighborTime;

      if (newTime < minTime[neighbor]) { // condition for finding shortest path

        minTime[neighbor] = newTime;
        queue.enqueue([neighbor, newTime]);
        pathCount[neighbor] = pathCount[currNode]; // if we found shorter path to neighbor, then we update pathCount of neighbor to pathCount of currNode
      } else if (newTime === minTime[neighbor]) {  // [this condition is for finding alternative path] agr is path ka or doosre path ka time same hai to dono ka sirf path count ko add krke update krdo jisse hamare pass total path count aa jaye
        pathCount[neighbor] = (pathCount[currNode] + pathCount[neighbor]) % (1e9 + 7); // because question is asking for answer modulo 10^9 + 7, so we do modulo operation to avoid overflow
      }
    }

  }

  return pathCount[n - 1]; // we have n nodes, so last node is n-1, and we return pathCount of last node which is count of paths to reach destination
}

//========================================================

//! Leetcode 1584. Min Cost to Connect All Points
var minCostConnectPoints = function (points) {
  // this question is basically finding minimum spanning tree of given points, and we can use Prim's algorithm to find minimum spanning tree because in comparision of prims and kruskal, we read that prims is better for dense graph and kruskal for sparse graph, so we use prim's, and we can use priority queue to find minimum edge weight to connect all points.

  // for MST we need that all points are connected,
  //* so,  we assume that all points are connected, and we just need to find minimum cost to connect all points, so we can use Prim's algorithm to find minimum spanning tree, and we can use priority queue to find minimum edge weight to connect all points.

  // we can change the points to graph as adjacency list, and we can use priority queue to find minimum edge weight to connect all points.
  // we can also use same thing without using adjacency list, we can just use points array to find minimum edge weight to connect all points, and we can use priority queue to find minimum edge weight to connect all points.

  let n = points.length;

  let pq = new MinPriorityQueue({ priority: (x) => x[1] }); // x[1] is weight/cost to connect that point, so we use it as priority [this is totally depends on us, we can put [weight, node] or [node, weight], then we just need to change priority function accordingly, here we put [node, weight] so we use x[1] as priority]
  // in leetcode, we can use builtin priority queue, but here we have implemented our own priority queue, so we can use it.

  // we use this in leetcode -   let pq = new MinPriorityQueue((x) => x[1])

  let visited = new Array(n).fill(false);

  let minCost = 0; // this will store minimum cost to connect all points

  pq.enqueue([0, 0]); // [weight, node] {we start from node 0 with weight 0}
  let edgesUsed = 0; // this will store number of edges used to connect all points

  while (!pq.isEmpty()) {
    let [currNode, currWeight] = pq.dequeue();

    if (visited[currNode]) continue; // if current node is already visited, we skip it

    visited[currNode] = true; // mark current node as visited
    minCost += currWeight; // add current weight to minCost
    edgesUsed++; // increment edges used


    // exploring neighbors of currNode, and we just calculate weight/cost to connect currNode to all other points, and we just push them to priority queue, and we will get minimum weight/cost to connect all points.
    for (let nextNode = 0; nextNode < n; nextNode++) {
      if (!visited[nextNode]) {
        let nextWeight = Math.abs(points[currNode][0] - points[nextNode][0]) + Math.abs(points[currNode][1] - points[nextNode][1]); // calculate weight/cost to connect currNode to nextNode
        pq.enqueue([nextNode, nextWeight]); // push nextNode and nextWeight to priority queue
      }
    }
  }

  return minCost;

}