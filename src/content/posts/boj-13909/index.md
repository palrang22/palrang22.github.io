---
title: "[백준] #13909"
published: 2024-01-03T08:22:39.993Z
description: "쉽게 생각하기"
tags: ["python","백준"]
category: ["알고리즘","백준"]
series: "BOJ"
source: "https://velog.io/@palrang22/백준-13909번"
lineBreaks: true
draft: false
---
![](./86a5cd857fec.webp)

---

처음 푼 코드

```python
import sys
input = sys.stdin.readline

N = int(input())
lst = []

def divisor(n):
    divisors = set()
    for i in range(1, n+1):
        if n % i == 0:
            divisors.add(i)
    return len(divisors)

for i in range(1, N+1):
    if divisor(i)%2 == 0:
        lst.append(0)
    else: lst.append(1)
    
print(lst.count(1))
```

반복문의 향연, 시간복잡도는 O(N^2)
그런데 문제에서 요구하는 N의 수는

![](./faab2d2af014.webp)

코드 짜면서도 시간초과 날 줄 알았음.

가만히 생각해보니, 약수의 개수가 홀수인 수: 제곱수...

```python
print(int(input())**0.5)
```
