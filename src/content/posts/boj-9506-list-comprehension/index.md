---
title: "[Python] BOJ #9506 /  List Comprehension, join()"
published: 2023-11-01T09:30:32.999Z
description: "기존 코드가 상당히 길어서 챗지피티한테 최적화를 의뢰했다. List Comprehension 과 join문"
image: "./2e61e3cb07cc.webp"
tags: ["python","백준"]
category: ["알고리즘","백준"]
series: "Python"
source: "https://velog.io/@palrang22/백준-9506번"
lineBreaks: true
draft: false
---
기존 코드

```python
divisor = []

while True:
    N = int(input())
    if N == -1:
        break
    else:
        for i in range(1, N):
            if N % (i) == 0:
                divisor.append(i)
        
        total = sum(divisor)
        
        if N != total:
            print(N,"is NOT perfect.")
        else:
            print(f"{N} = ", end = "")
            for idx, k in enumerate(divisor):
                if idx == (len(divisor)-1):
                    print(k)
                else:
                    print(f"{k} +", end = " ")
    divisor = []
```

상당히 길어서 챗지피티한테 최적화를 의뢰했다.

```python
while True:
    N = int(input())
    if N == -1:
        break
    
    divisor = [i for i in range(1, N) if N % i == 0]
    # List Comprehension 사용해 한줄로 리스트 생성
    total = sum(divisor)

    if N != total:
        print(f"{N} is NOT perfect.")
    else:
        divisors_str = " + ".join(map(str, divisor))
        # map을 이용해 List 값들을 str 로 받고, join 이용해 사이사이에 "+" 넣기
        print(f"{N} = {divisors_str}")
                
    ## 초기화 구문 삭제
```

>**오늘의 공부**
1. List Comprehension: \[\] 대괄호 안에서 for과 if 조건문들을 반복하여 조건에 맞는 값을 리스트에 넣는 방법. 코드 길이를 줄이면서도 직관적으로 이해하기 쉽고, 속도도 더 빠르다.
2. join문: '구분자'.join(list)으로  문자열 리스트 사이에 원하는 구분자를 넣을 수 있다.
