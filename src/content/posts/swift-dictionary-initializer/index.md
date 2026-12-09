---
title: "[Swift] 딕셔너리 이니셜라이저"
published: 2024-06-12T03:50:46.253Z
description: "Swift의 Dictionary를 초기화하는 여러가지 방법을 알아보자."
image: "./179fcc356561.webp"
tags: ["swift"]
category: ["iOS","Swift"]
series: "iOS/Swift"
source: "https://velog.io/@palrang22/Swift-딕셔너리-이니셜라이저"
lineBreaks: true
draft: false
---
`Dictionary`를 초기화하는 여러가지 방법

### 1. 빈 딕셔너리 생성

빈 딕셔너리를 생성하는 가장 기본적인 방법

```swift
var emptyDict = [String: Int]()
```

### 2. 리터럴을 사용하여 딕셔너리 생성

키-값 쌍을 직접 지정하여 딕셔너리 생성

```swift
let exampleDict = ["a": 1, "b": 2, "c": 3]
```

### 3. 배열의 튜플을 사용하여 딕셔너리 생성

배열의 튜플을 사용하여 딕셔너리 생성

```swift
let pairs = [("a", 1), ("b", 2), ("c", 3)]
let dictFromPairs = Dictionary(uniqueKeysWithValues: pairs)
```

### 4. 시퀀스를 사용하여 딕셔너리 생성

시퀀스를 사용하여 딕셔너리를 생성할 수 있다. 각 요소가 `(key, value)` 튜플이어야 함

```swift
let keys = ["a", "b", "c"]
let values = [1, 2, 3]
let dictFromZip = Dictionary(uniqueKeysWithValues: zip(keys, values))
```

### 5. 키와 값 배열을 클로저로 변환하여 딕셔너리 생성

클로저 사용해 키-값 변환하여 딕셔너리를 생성

```swift
let array = ["a", "b", "c"]
let dictFromMap = Dictionary(uniqueKeysWithValues: array.enumerated().map { ($1, $0 + 1) })
```

### 6. 기본값을 사용하여 딕셔너리 생성


```swift
let dictWithDefault = Dictionary(uniqueKeysWithValues: zip(keys, values), defaultValue: 0)
```
