---
title: "[Swift] 챌린지 강의 3회차 - 메모리 / Instruments"
published: 2024-07-30T10:43:38.880Z
description: "메모리와 Instruments 사용법"
image: "./8b39edc2c7ee.webp"
tags: ["swift"]
category: ["iOS","강의노트"]
series: "내배캠 챌린지반 강의노트"
source: "https://velog.io/@palrang22/메모리-Instruments"
lineBreaks: true
draft: false
---
클로저 디자인 패턴/프로토콜 복습 → 캡처 리스트 심화 (값 타입 vs 참조 타입) → 값/참조 타입 전반 정리 → ARC와 순환 참조 → 메모리 누수 디버깅 도구

---

## 1. Closure 디자인 패턴 / Protocol 중심 프로그래밍 복습

7/1 마지막 내용 이어서 진행. 내용 동일하므로 이전 TIL 참고.


## 2. 캡처 리스트 심화 - 값 타입 vs 참조 타입

캡처 리스트 선언 위치 복습 후, **값 타입과 참조 타입이 캡처될 때 어떻게 다르게 동작하는지** 비교.

```swift
struct ValueType { var value: Int }
class ReferenceType {
    var value: Int
    init(value: Int) { self.value = value }
}

func example() -> (()->Void) {
    var x = ValueType(value: 10)
    var y = ReferenceType(value: 10)

    let closure = { [x, y] in
        print("ValueType x: \(x.value)")
        print("ReferenceType y: \(y.value)")
    }

    x.value = 20  // 클로저 생성 이후 변경
    y.value = 20  // 클로저 생성 이후 변경

    return closure
}

let result = example()
result()
// ValueType x: 10   ← 클로저 생성 시점의 값이 복사됨
// ReferenceType y: 20  ← 참조를 캡처했으므로 변경된 값 반영
```

- **값 타입**: 캡처 리스트에 넣으면 **클로저 생성 시점의 값을 복사**. 이후 외부에서 바꿔도 클로저 내부엔 영향 없음.
- **참조 타입**: 캡처 리스트에 넣어도 **참조(주소)를 복사**. 외부에서 값을 바꾸면 클로저 내부도 영향받음.

### weak 캡처 + 지역변수 스코프

```swift
let closure = { [x, weak y] in
    print("ValueType x: \(x.value)")
    print("ReferenceType y: \(y?.value)")  // Optional
}
```

출력:
```
ValueType x: 10
ReferenceType y: nil  ← example() 종료되면서 y가 메모리 해제됨
```

`weak`로 캡처하면 RC가 증가하지 않음 → `example()` 함수 종료 시 `y`를 강하게 참조하는 곳이 없어지면 메모리 해제 → 클로저 실행 시점엔 `nil`.

> 실제 앱에서는 지역변수를 이렇게 쓰는 경우는 드물고, 보통 클래스/구조체의 프로퍼티를 캡처하기 때문에 nil이 되는 케이스는 적음. 하지만 지역 변수 스코프에 따른 Swift 메모리 관리 동작 방식 이해가 필요.


## 3. 값 타입 vs 참조 타입 정리

### 값 타입 (Value Type)
복사할 때 **실제 값이 복사**됨. 두 변수는 독립적.

- 해당하는 것들: `struct`, `enum`, `Int`, `Float`, `Double`, `Bool`, `String`, `Array`, `Dictionary`, `Set`
- `Int`, `String` 등 기본 타입은 `Command + 클릭`으로 확인하면 전부 `struct`로 구현되어 있음

```swift
var point1 = Point(x: 0, y: 0)
var point2 = point1
point2.x = 10

print(point1.x)  // 0 ← 독립적인 복사본
print(point2.x)  // 10
```

### 참조 타입 (Reference Type)
복사할 때 **참조(주소)가 복사**됨. 두 변수가 같은 인스턴스를 가리킴.

- 해당하는 것들: `class`, `Closure`

```swift
var person1 = Person(name: "Alice")
var person2 = person1
person2.name = "Bob"

print(person1.name)  // Bob ← 같은 인스턴스를 참조하므로 같이 바뀜
print(person2.name)  // Bob
```

### 값 타입 + 참조 타입 혼용 케이스 (중요)

Team/Person 조합으로 4가지 케이스를 비교했는데, 핵심만 정리:

| Team | Person | team2 = team1 후 team2 수정 시 |
|------|--------|-------------------------------|
| class | class | team1도 전부 같이 바뀜 |
| struct | class | team1.name은 안 바뀜, 하지만 members[0].name은 같이 바뀜 (Person이 class이므로) |
| class | struct | team1.name, members[0].name 둘 다 바뀜 |
| struct | struct | team1 전혀 안 바뀜 |

**포인트**: 값 타입 컨테이너(struct, Array) 안에 참조 타입이 들어있으면, 컨테이너는 복사되지만 내부 참조 타입은 여전히 같은 인스턴스를 가리킴.

### 메모리 위치
- **값 타입** → **스택(Stack)**: 빠르고 효율적, 스레드별 독립 영역 → thread-safe
- **참조 타입** → **힙(Heap)**: 동적 할당, ARC로 관리, 스레드 공유 → thread-unsafe

> **예외**: `String`, `Array`, `Set`, `Dictionary` 같은 컬렉션은 값 타입이지만 실제 내부 데이터는 Heap에서 관리되는 경우가 있음. 컴파일러가 크기를 판단해서 위치를 결정.
> COW(Copy On Write) 전략 사용 → 수정이 발생할 때만 복사본을 만들어 메모리 효율을 높임.


## 4. Swift 메모리 구조

ARC를 이해하기 위한 배경 지식으로 메모리 구조를 먼저 짚고 감

| 영역 | 내용물 | 특징 |
|------|--------|------|
| **코드(Code)** | 컴파일된 실행 코드 | 읽기 전용 |
| **데이터(Data)** | 전역 변수, 정적 변수, 상수 | 프로그램 종료 시 해제 |
| **힙(Heap)** | 클래스 인스턴스, 클로저 캡처 참조 | ARC로 관리, thread-unsafe |
| **스택(Stack)** | 지역 변수, 매개변수 | LIFO, thread-safe |

> 정적 변수는 데이터 영역을 차지하지만, **실제 초기화는 처음 사용되는 시점**에 이루어짐 (Lazy Initialization). 그래서 사용하지 않으면 초기화되지 않음.


## 5. ARC (Automatic Reference Counting)

힙 영역 메모리를 관리하는 방식. Swift는 MRC(수동 관리) 대신 ARC를 사용.

- 객체가 생성될 때 RC +1
- 참조가 추가될 때 RC +1
- 참조가 사라질 때 RC -1
- RC = 0 이 되면 `deinit` 호출 후 메모리 해제

```swift
var object1: MyClass? = MyClass(name: "Object1")  // RC: 1
var object2: MyClass? = object1                    // RC: 2

object1 = nil  // RC: 1, object2가 참조 중이므로 해제 안 됨
object2 = nil  // RC: 0, deinit 호출 → 메모리 해제
```

### Strong Reference Cycle (강한 순환 참조)

두 객체가 서로를 강하게 참조하면 RC가 절대 0이 되지 않아 메모리 누수 발생.

```swift
// Person이 Apartment를 강하게 참조
// Apartment가 Person을 강하게 참조
john = nil    // Person RC: 1 (Apartment가 아직 참조 중)
unit4A = nil  // Apartment RC: 1 (Person이 아직 참조 중)
// deinit 절대 안 불림 → 메모리 누수
```

### 해결책 1: weak (약한 참조)

- 옵셔널로 선언됨
- RC 증가 안 함
- 참조 대상이 해제되면 자동으로 `nil`

```swift
class Apartment {
    weak var tenant: Person?  // RC 증가 안 함
}

john = nil    // Person RC: 0 → deinit 호출
unit4A = nil  // Apartment RC: 0 → deinit 호출
```

**delegate 패턴에서 `weak`가 필수인 이유**: delegate 프로퍼티가 VC를 강하게 참조하면 순환 참조 발생. 반드시 `weak var delegate` 형태로 선언해야 함.

### 해결책 2: unowned (비소유 참조)

- **옵셔널이 아님**
- RC 증가 안 함
- 참조 대상이 해제된 후 접근 시 **런타임 에러**
- 참조 대상이 자신보다 오래 살아있음이 보장될 때 사용

```swift
class CreditCard {
    unowned let customer: Customer  // Customer가 항상 먼저 존재함이 보장됨
}
```

`weak` vs `unowned` 선택 기준:
- 참조 대상이 먼저 해제될 수 있다면 → `weak` (옵셔널로 nil 처리)
- 참조 대상이 반드시 더 오래 산다면 → `unowned` (강제 언래핑 없이 사용 가능)


## 6. 메모리 누수 확인 도구

### Debug Memory Graph

![](./8b39edc2c7ee.webp)

- Xcode 하단 디버그 바에서 접근
- 힙 영역의 **메모리 스냅샷**을 시각화
- 노드 = 객체, 화살표 = 참조 관계
  - **굵은 선** = 강한 참조
  - **연한 선** = 알 수 없는 참조 (강할 수도, 약할 수도 있음)
- 순환 참조 있으면 그래프에서 사이클로 나타남

![](./69c6502f8559.webp)

![](./c267be18bd3c.webp)

![](./6021c876d70f.webp)

> 보조 옵션:
- **Malloc Scribble**: 해제된 메모리를 `0x55`로 채워서 해제 후 접근 감지
- **Malloc Stack Logging**: 메모리 할당/해제가 어디서 발생했는지 스택 추적
![](./131d69917868.webp)


### UnsafePointer

Swift에서는 **`UnsafePointer`** 유형을 사용하여 메모리 주소를 직접 표현하고 작업할 수 있다. UnsafePointer 유형은 특정 유형의 값을 포함하는 메모리 위치에 대한 포인터

Swift 클래스의 메모리 주소를 얻기 위해 `UnsafePointer`를 사용하는 방법을 보여주는 예:

```swift
// Unmanaged 사용
let unmanagedObject = Unmanaged.passUnretained(self)
print("ViewController's unmanagedObject: \\(unmanagedObject.toOpaque())")
// ViewController's identifier: ObjectIdentifier(0x0000000109a45400)
// ObjectIdentifier 사용

let identifier = ObjectIdentifier(self)
print("ViewController's identifier: \\(identifier.debugDescription)")
// testValue's identifier: ObjectIdentifier(0x0000000109a3e2a0)

```

### Instruments
: Xcode Instruments는 개발자가 애플리케이션을 프로파일링하고 최적화할 수 있도록 Apple에서 제공하는 강력한 성능 분석 및 디버깅 도구 모음으로, 이러한 도구는 개발자가 코드의 성능 병목 현상, 메모리 문제 및 기타 잠재적인 문제를 식별하는 데 도움이 된다.

- **Leaks**: 메모리 누수 실시간 감지
- **Allocations**: 힙 메모리 할당 추적
- 시간 흐름에 따른 메모리 사용량 그래프로 확인 가능

![](./9730f3dd3495.webp)

![](./f43bbc213824.webp)
