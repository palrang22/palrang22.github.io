---
title: "[백준] #9012"
published: 2024-01-04T07:16:36.022Z
description: "굳이 스택 구현해서 길게 풀기"
tags: ["python","백준","알고리즘"]
category: ["알고리즘","백준"]
series: "BOJ"
source: "https://velog.io/@palrang22/백준9012번"
lineBreaks: true
draft: false
---
![](./bdd758b759d6.webp)

---

한번만에 맞춘게 뿌듯해서 올리는 글
근데 다른 답변 보니까 굳이 스택 안 만들고 리스트로 다들 풀더라...

<br>

👇🏻 스택 클래스를 굳이 만들어 사용한 코드

```python
import sys
input = sys.stdin.readline

class Stack:
    def __init__(self):
        self.listStack = []
    
    def push(self, x):
        self.listStack.append(x)
    
    def pop(self):
        self.listStack.pop()
        
    def isEmpty(self):
        return not bool(self.listStack)

N = int(input())

for _ in range(N):
    braStack = Stack()
    braket = list(input().rstrip())
    try:
        for i in braket:
            braStack.push(1) if i == '(' else braStack.pop()

        print("YES" if braStack.isEmpty() == True else "NO")
       
    except:
        print("NO")
```

<br><br><br>

👇🏻 리스트 내장함수로 푼 코드

```python
import sys
input = sys.stdin.readline

N = int(input())

for _ in range(N):
    braket = list(input().rstrip())
    braStack = []
    
    try:
        for i in braket:
            braStack.append(1) if i == '(' else braStack.pop()
               
        print("YES" if sum(braStack) == 0 else "NO") 

    except:
        print("NO")
```


사실상 위에 스택 구현부분만 빼면 코드는 똑같다..
