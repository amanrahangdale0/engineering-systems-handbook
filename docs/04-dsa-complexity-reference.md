# 04. Data Structures, Algorithms & Complexity Reference

## 1. Big-O Time & Space Complexity Matrix

| Data Structure | Access | Search | Insertion | Deletion | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Dynamic Array** | $O(1)$ | $O(n)$ | $O(1)$ amortized (end) | $O(n)$ | $O(n)$ |
| **Hash Table** | N/A | $O(1)$ avg | $O(1)$ avg | $O(1)$ avg | $O(n)$ |
| **Balanced BST (AVL / RB)** | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | $O(n)$ |
| **Binary Heap** | $O(1)$ peek | $O(n)$ | $O(\log n)$ | $O(\log n)$ | $O(n)$ |
| **Trie (Prefix Tree)** | $O(L)$ | $O(L)$ | $O(L)$ | $O(L)$ | $O(N \cdot L)$ |

---

## 2. Algorithmic Pattern Recognition Playbook

| Problem Signal / Clue | Primary Pattern | Typical Complexity |
| :--- | :--- | :--- |
| Contiguous subarray / substring with constraint | **Sliding Window** | $O(n)$ |
| Sorted array, pair/triplet sum, palindrome | **Two Pointers** | $O(n)$ |
| Monotonic predicate or sorted search space | **Binary Search on Answer** | $O(n \log M)$ |
| Next greater/smaller element, histogram area | **Monotonic Stack** | $O(n)$ |
| Top-K elements, streaming median, task scheduling | **Heap / Priority Queue** | $O(n \log k)$ |
| Shortest path in unweighted graph / level-order | **BFS (Queue)** | $O(V + E)$ |
| Shortest path in weighted graph (non-negative) | **Dijkstra (Min-Heap)** | $O((V + E) \log V)$ |
| Dynamic connectivity / cycle detection in undirected graph | **Union-Find (DSU)** | $O(\alpha(n))$ |
| Task dependencies / prerequisite ordering | **Topological Sort (Kahn's)** | $O(V + E)$ |
| Optimal substructure + overlapping subproblems | **Dynamic Programming** | Varies |

---

## 3. Reusable Pattern Templates (Python)

### Sliding Window (Variable Size)
```python
def longest_subarray_with_sum_at_most_k(nums: list[int], k: int) -> int:
    left = 0
    curr_sum = 0
    best = 0
    for right, val in enumerate(nums):
        curr_sum += val
        while curr_sum > k and left <= right:
            curr_sum -= nums[left]
            left += 1
        best = max(best, right - left + 1)
    return best
```

### Binary Search on Answer (Lower Bound)
```python
def first_true(lo: int, hi: int, feasible) -> int:
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```
