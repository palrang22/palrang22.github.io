---
title: "[백준] #4485(다익스트라)"
published: 2023-12-17T11:00:57.953Z
description: "다익스트라 알고리즘을 사용하여 해결"
tags: ["python","백준","알고리즘"]
category: ["알고리즘","백준"]
source: "https://velog.io/@palrang22/백준-4485다익스트라"
lineBreaks: true
draft: false
---
![](./f93c41505fb3.webp)

다익스트라 알고리즘을 사용하여 해결


```python
from sys import stdin
from heapq import heappush, heappop
input = stdin.readline

result = []
n = int(input())
while n!=0:
    graph  = [[1] for _ in range(n)]
    for idx in range(n):
        graph[idx] = list(map(int, input().split()))
    loss = [[float('inf')]*n for _ in range(n) ]
    dx = [0,0,-1,1]
    dy = [-1,1,0,0]
    
    mystate = []
    heappush(mystate,(graph[0][0] , [0,0]))
    loss[0][0] = graph[0][0]

    while mystate:
        weight,(x,y) = heappop(mystate)
        if loss[x][y] < weight:
            continue
        
        for idx in range(4):
            xx = x + dx[idx]
            yy = y + dy[idx]
            if (0<=xx<n) and (0<=yy<n):
                cost = weight + graph[xx][yy]
                if loss[xx][yy] > cost:
                    loss[xx][yy] = cost
                    heappush(mystate,(cost , [xx,yy]))
                    
    result.append(loss[-1][-1])
    n = int(input())

for idx in range(len(result)):
    print(f"Problem {idx+1}: {result[idx]}")
```
