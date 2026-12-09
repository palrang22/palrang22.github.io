---
title: "[Swift] Swift에서의 중괄호 '{}'"
published: 2024-04-16T05:32:46.207Z
description: "중괄호를 쓰는 여러가지 경우를 살펴보자. (수정중)"
tags: ["swift"]
category: ["iOS","Swift"]
series: "iOS/Swift"
source: "https://velog.io/@palrang22/Swift-Swift에서의-중괄호"
lineBreaks: true
draft: false
---
allSafety{} 를 활용한 문제를 풀면서, Swift에서 중괄호를 사용하는 경우들이 궁금해서 찾아보게 되었다.

<details>
<summary>수정예정입니다.</summary>
<div>

Swift에서 중괄호 {}는 여러 용도로 사용되며, 주로 코드 블록을 정의하는 데 사용됩니다. 이러한 코드 블록은 특정 구조 내에서 실행되어야 할 코드의 범위를 명시하는 데 필수적입니다. 중괄호의 주요 사용 예를 살펴보겠습니다:

1. 함수 및 메소드 정의
함수나 메소드를 정의할 때 중괄호는 해당 함수의 시작과 끝을 나타냅니다. 함수 내의 코드는 모두 이 중괄호 안에 위치합니다.

```swift
Copy code
func exampleFunction() {
    // 함수의 내용
    print("Hello, World!")
}
```
  
  
2. 조건문 (if, else, switch)
조건문을 사용할 때, 중괄호는 조건에 따라 실행되어야 할 코드 블록을 묶습니다. if, else, switch 문 등에서 사용됩니다.

```swift
Copy code
let condition = true
if condition {
    // 조건이 참일 때 실행될 코드
    print("Condition is true.")
} else {
    // 조건이 거짓일 때 실행될 코드
    print("Condition is false.")
}
```
  
  
3. 반복문 (for, while)
반복문에서 중괄호는 반복될 코드 블록을 정의합니다.

```swift
Copy code
for i in 1...5 {
    print("Iteration \(i)")
}
```

4. 클로저 (Closures)
클로저는 자체적인 코드 블록을 가지고 있으며, 이것을 중괄호로 감싸서 정의합니다. 클로저는 일종의 이름 없는 함수로, 인라인으로 코드 내에 삽입될 수 있습니다.

```swift
Copy code
let doubledNumbers = [1, 2, 3].map({ (number: Int) -> Int in
    return number * 2
})
```

5. 구조체, 클래스, 열거형
구조체, 클래스, 열거형을 정의할 때 중괄호는 해당 타입의 멤버(속성, 메서드, 이니셜라이저 등)들을 포함합니다.

```swift
Copy code
class MyClass {
    var property: Int
    
    init(property: Int) {
        self.property = property
    }
    
    func method() {
        print("Method called")
    }
}
```

6. 스코프 정의
중괄호를 사용하여 변수의 스코프를 제한할 수도 있습니다. 이 방법은 특정 코드 블록 내에서만 변수가 유효하게 하여, 메모리 사용을 최적화하고, 네임스페이스를 깨끗하게 유지하는 데 도움이 됩니다.

```swift
Copy code
do {
    let message = "Inside the scope"
    print(message)
}
// 'message' 변수는 여기서 사용할 수 없음
```


중괄호는 Swift 프로그래밍에서 코드의 구조를 정의하고, 로직을 적절히 그룹화하는 데 매우 중요한 역할을 합니다. 각각의 사용 예는 코드의 특정 부분이 어떻게 함께 작동해야 하는지를 명확히 지시합니다.

</div>
</details>
