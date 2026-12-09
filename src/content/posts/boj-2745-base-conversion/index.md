---
title: "[Python] BOJ #2745 진법 변환"
published: 2023-10-27T04:16:40.592Z
description: "int()을 사용한 간단한 진법 변환"
image: "./17109510f910.webp"
tags: ["python","백준","알고리즘"]
category: ["알고리즘","백준"]
series: "Python"
source: "https://velog.io/@palrang22/백준-2745번-진법-변환"
lineBreaks: true
draft: false
---
딴에 또 열심히 풀어서 정답입니다를 보긴 했지만...

```python
li = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
sum = 0
ind = 0

N, B = map(str, input().split())
B = int(B)

for i in list(N)[::-1] :
    each = (B ** ind) * (i:=li.index(i))
    sum += each
    ind += 1

print(sum)
```

다른 사람돌 코드 길이를 보니 현저히 짧은 것이 아닌가...

뭐지 하고 들어가봤는데 int의 기본적인 기능을 모르고 있었다.

> n진법 👉🏻 10진법 변환: int(string, base)
여기서 string은 변환할 수, base는 진법

따라서 다음과 같이 간단히만 작성해도 됐다는 것.

```python
n, b = input().split()
print(int(n,int(b))
```

잘 기억해두도록 하자.
