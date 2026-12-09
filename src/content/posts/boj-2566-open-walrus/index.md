---
title: "[Python] BOJ #2566 - open(), :="
published: 2023-10-19T07:48:15.334Z
description: "python open()과 왈루스연산자 := 에 대한 공부기록"
image: "./e28363b1a1c6.webp"
tags: ["python","백준","알고리즘"]
category: ["알고리즘","백준"]
series: "Python"
source: "https://velog.io/@palrang22/백준-2566번-open"
lineBreaks: true
draft: false
---
파이썬으로 백준 2566번을 열심히 풀었다. 

```python
alllist=[]
maxlist = []

for i in range(9):
    a = list(map(int, input().split()))
    maxlist.append(max(a))
    alllist.append(a)

maxmax = max(maxlist)
maxrow = maxlist.index(maxmax)
maxcol = alllist[maxrow].index(max(maxlist))

print(maxmax)
print(maxrow+1, maxcol+1)
```

그리고 다른 사람의 답을 보는데 코드가 세줄로 끝나는 것이 아닌가...
```python
n=open(0).read().split()
print(n[i:=n.index(max(n,key=int))],i//9+1,i%9+1)
```

이 코드를 보고 open()과 := 에 대해 공부한 내용을 기록.

---

### open()
직관적으로도 느껴지지만 파일을 여는 연산자다. 백준 문제 채점기가 값을 입력한다고 생각했지, 파일을 읽는다고는 생각을 안 해서 매번 input()을 쓴 건데, 알고보니 파일로 대입하는 거였다. 그래서 open()이 작동하는 것.

vscode에 코드를 그대로 옮겨다 붙이면 작동이 안 된다. 아니 작동은 하는데 입력을 끝을 모르고 계속 받으려고 함. 파일로 갖다 붙이면 된다고 한다.

숏코드를 하기 위해 open으로 해야 할 지, vscode에서 실행해보면서 하기 위해 반복문을 써야할지 고민이군...

---

### :=

python 3.8 이상에서 실행되는 연산자로, 정식 명칭은 대입 표현식(Assignment Expression). 바다코끼리를 닮았다고 해서 왈루스 연산자라고 한다고도 한다.

대입연산자를 표현식 안에 바로 활용해서, 표현식 안에서 변수가 선언될 수 있도록 한다.

예컨대, 기존에는 다음과 같이 사용해야 했다.
```python
guess = int(input())
a = [3, 1, 5, 6, 4, 9, 8, 2, 7]
i = a.index(max(a))
if i > guess-1 :
	print('up!')
````

왈루스 연산자를 이용하면 다음과 같이 표현할 수 있다.

```python
guess = int(input())
a = [3, 1, 5, 6, 4, 9, 8, 2, 7]
if(i:= a.index(max(a)))>guess-1 : print('up!')
```

식이 모호해질 수 있기에 적당히 주의해서 사용해야 한다고 한다.
