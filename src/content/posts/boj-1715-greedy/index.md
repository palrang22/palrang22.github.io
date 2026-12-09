---
title: "[백준] #1715(그리디) - PriorityQueue, heapq"
published: 2023-12-10T12:39:19.495Z
description: "그리디 - python PriorityQueue, heapq 활용"
tags: ["python","백준","알고리즘"]
category: ["알고리즘","백준"]
series: "BOJ"
source: "https://velog.io/@palrang22/백준-1715그리디-cwniepni"
lineBreaks: true
draft: false
---
\# 1715 / 그리디 알고리즘

![](./17cb887a9761.webp)


1. PriorityQueue 활용

```python
from queue import PriorityQueue
 
N = int(input())
pq = PriorityQueue()

for _ in range(N):
    card = int(input())
    pq.put(card)
    
get1 = 0
get2 = 0
sum = 0

while pq.qsize() > 1 :
    get1 = pq.get()
    get2 = pq.get()
    
    temp = get1 + get2
    sum += temp
    pq.put(temp)
    
print(sum)

```

2. heapq 활용

```python
from heapq import heapify, heappop, heappush
 
N = int(input())
A = []

for _ in range(N):
    card = int(input())
    heappush(A, card)

heapify(A)   
sum = 0

while len(A)>1:
    pop1 = heappop(A)
    pop2 = heappop(A)
    temp = pop1 + pop2
    sum += temp
    heappush(A, temp)
    
print(sum)
```
