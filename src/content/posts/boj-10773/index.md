---
title: "[백준] #10773"
published: 2023-12-24T10:54:20.489Z
description: "Stack"
tags: ["python","알고리즘","자료구조"]
category: ["알고리즘","백준"]
series: "BOJ"
source: "https://velog.io/@palrang22/백준-10773"
lineBreaks: true
draft: false
---
앞으로 백준 '단계별로 풀어보기' 를 올 성공 만드는 것을 목표로 도전

\# 10773 제로

![](./8db6d34272aa.webp)

```python
import sys
input = sys.stdin.readline

class Stack:
    def __init__(self):
        self.listStack = []
    
    def push(self, x):
        self.listStack.append(x)
    
    def pop(self):
        self.listStack.pop() if self.listStack else print("끝")
        
    def printStack(self):
        print(self.listStack)
        
    def sumStack(self):
        print(sum(self.listStack))

N = int(input())
astack = Stack()

for _ in range(N):
    a = int(input())
    if a == 0:
        astack.pop()
    else:
        astack.push(a)
        
astack.sumStack()
```
