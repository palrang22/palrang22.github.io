---
title: "[Python] set 자료형 (백준 #1764)"
published: 2024-01-12T13:36:48.429Z
description: "집합 처리는 set이 효율적이다."
image: "./71f9dc217527.webp"
tags: ["python","백준"]
category: ["알고리즘","백준"]
series: "Python"
source: "https://velog.io/@palrang22/Python-set-자료형-백준-1764"
lineBreaks: true
draft: false
---
아무 생각 없이 1764번 문제를 쉽네~ 하고 풀다가 시간초과를 직면했다.

이제는 그냥 아무생각없이 문제를 풀 때가 아니라 머리에 있는 지식을 끄집어내서 효율적으로 풀어야 할 때...

---

이 문제에 대해,

set
- 중복된 값을 허용하지 않는 집합을 다루는 자료형
- 순서도 없다. 따라서 인덱싱도 불가능.
- **내부적으로 해시테이블을 사용한다.**
- 따라서 교집합, 합집합, 차집합 등의 연산이 상수시간에 비례한다.

list
- 연산 시간이 리스트의 크기에 비례하다.

따라서 리스트의 값이 커질수록, set을 사용하는 것이 집합 처리에서는 효율적이다.

👇🏻 이하는 #1764에 대해 set을 사용하여 집합처리 한 코드

```python
dud = set()
bo = set()

d, b = map(int, input().split())

for _ in range(d):
    dud.add(input())
for _ in range(b):
    bo.add(input())

dudbo = sorted(list(dud & bo))

print(len(dudbo))

for j in dudbo: print(j)
```

> set의 기본 문법
- set자료형 생성: s1 = set(), s2 = set() # 괄호 안에는 리스트나 문자열이 들어간다.
- 교집합: s1&s2  또는  s1.intersection(s2)
- 차집합: s1-s2  또는  s1.difference(s2)
- 합집합: s1|s2  또는  s1.union(s2)
- 값 추가: s1.add(1)
- 여러 값 추가: s1.update([2, 3, 4])
- 값 제거: s1.remove(3)

---

추가적으로, list, set, dict, tuple의 처리 복잡도에 관해 ChatGPT에게 물어본 내용을 첨부.


    다음은 각 자료형의 주요 연산에 대한 평균 시간 복잡도입니다:

    1. List (리스트):

    인덱싱(Indexing): O(1)
    슬라이싱(Slicing): O(k) - k는 슬라이싱의 길이
    추가(Appending): O(1) (평균적으로)
    삽입(Insertion): O(n) - 리스트의 길이에 비례
    삭제(Deletion): O(n) - 리스트의 길이에 비례
    
    2. Set (집합):

    추가(Adding): O(1) (평균적으로)
    제거(Removal): O(1) (평균적으로)
    확인(Membership Test): O(1) (평균적으로)
    합집합(Union): O(len(set1) + len(set2))
    교집합(Intersection): O(min(len(set1), len(set2)))
    차집합(Difference): O(len(set1))
    
    3. Dictionary (사전):

    조회(Lookup): O(1) (평균적으로)
    삽입(Insertion): O(1) (평균적으로)
    삭제(Deletion): O(1) (평균적으로)
    갱신(Update): O(1) (평균적으로)
    
    4. Tuple (튜플):

    인덱싱(Indexing): O(1)
    패킹(Packing): O(n) - n은 튜플의 길이
    언패킹(Unpacking): O(n) - n은 튜플의 길이
    주의: 이러한 시간 복잡도는 평균적인 경우에 해당하며, 최악의 경우에는 다를 수 있습니다. 또한, 특정 상황에 따라 시간 복잡도가 달라질 수 있습니다.
