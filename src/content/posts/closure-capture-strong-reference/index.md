---
title: "[Swift] 클로저의 캡처링과 강한 참조"
published: 2024-07-04T11:06:47.999Z
description: "클로저의 캡처링과 강한 참조 방지"
image: "./e6335e02f005.webp"
tags: ["swift"]
category: ["iOS","Swift"]
series: "iOS/Swift"
source: "https://velog.io/@palrang22/Swift-mn4g4ikt"
lineBreaks: true
draft: false
---
### 캡처링 (Capturing)
: 클로저가 주변 컨텍스트에 있는 변수나 상수의 참조를 캡처하고 저장하는 기능

- 캡처링의 주요 목적은 클로저가 실행될 때 필요한 값을 유지하는 것
- 클로저가 정의된 스코프 외부의 변수나 상수에 접근하여 캡처할 때, 해당 변수나 상수를 **강하게** 참조하여 해당 변수가 클로저의 생명주기동안 유지되도록 한다.

### 캡처 리스트 (Capture List)
: 클로저가 캡처할 변수와 그 참조 방법을 지정하는 리스트로, 이를 이용해 메모리 관리와 관련된 문제를 처리할 수 있다. 주로 **강한 참조 순환**을 방지하기 위해 사용

#### 캡처리스트 구문
캡처리스트는 클로저 매개변수 목록 앞에 대괄호로 정의한다.

```swift
{ [captureList] (parameters) -> returnType in
    // 클로저 본문
}
```

#### 캡쳐리스트를 사용하여 강한 참조 순환을 방지하는 예제

1. 캡쳐리스트 사용 X

```swift
class MyClass {
    var value = 10
    
    func setupClosure() -> () -> Void {
        return {
            print("Value is \(self.value)")
        }
    }
}

var instance: MyClass? = MyClass()
let closure = instance!.setupClosure()
instance = nil
```

위 코드에서, `instance`가 `nil`로 설정되었지만 클로저가 `self`를 강하게 참조하고 있기 때문에 `deinit`이 호출되지 않고, `MyClass` 인스턴스가 메모리에서 해제되지 않는다. (RC == 1)

2. 캡쳐리스트 사용 O

```swift
class MyClass {
    var value = 10
    
    func setupClosure() -> () -> Void {
        return { [weak self] in
            guard let self = self else { return }
            print("Value is \(self.value)")
        }
    }
}

var instance: MyClass? = MyClass()
let closure = instance!.setupClosure()
instance = nil
```

위 코드에서는 `[weak self]`를 사용하여 클로저가 `self`를 약한 참조로 캡처하도록 했고, `instance`가 `nil`로 설정되면 `RC == 0`으로 `MyClass` 인스턴스가 메모리에서 해제된다.
