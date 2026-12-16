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

//? There is one more example in theory with actual unionFind array and rank array, with sorting in ascending order and how we are adding edges in MST and how we are ignoring edges in MST, you can check that example in this image - Folder is in practice folder, and then go to public folder and then folder called "phase11bkrushkalExample" there is image ok


//! Now we will implement Kruskal's Algorithm in code
