---
title: "[Python] #10870&10826 (재귀/비재귀 피보나치)"
published: 2023-11-22T07:08:17.771Z
description: "재귀, 비재귀 피보나치 수열"
image: "./8b2278ac89c5.webp"
tags: ["python","알고리즘","자료구조"]
category: ["알고리즘","백준"]
series: "Python"
source: "https://velog.io/@palrang22/백준-1087010826-재귀비재귀-피보나치"
lineBreaks: true
draft: false
---
#10870

재귀로 구현하는 피보나치 수열은 O(n^2)의 시간복잡도를 가진 대표적인 알고리즘이다. n이 100 이상이면 평생 값을 반환받지 못할 수도 있다.

10870번 문제의 경우, n의 범위를 20 이하로 제한해 놓았기 때문에 재귀를 사용하더라도 시간초과가 나지 않는다.

```python
def fib(n):
    if n==1 or n==2 :
        return 1
    else:
        return fib(n-1) + fib(n-2)

print(fib(int(input())))
```

#10826

그러나 10826번의 경우, n의 범위를 10,000으로 두었다. 대놓고 비재귀로 풀라는 소리다.

내 코드는 다음과 같다.

```python
def fib_fast(n):
    if n == 0:
        return 0    #문제에서 n=0인 경우도 있다고 해서 처리
    a = 0
    b = 1
    for _ in range(n-1):
        c = b
        b = a+b
        a = c
    return b

n = int(input())

print(fib_fast(n))
```

맞춘 코드들을 보니 tmp에 +=를 하는 식으로 푼 사람도 있었다.
아무튼 재귀를 사용하지 못한다면 이런식으로 풀어보자!
