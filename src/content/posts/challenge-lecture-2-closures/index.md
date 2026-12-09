---
title: "[Swift] 챌린지 강의 2회차 - 클로저 심화"
published: 2024-07-27T05:40:43.740Z
description: "챌린지 강의 2회차 - 클로저 심화"
image: "./4a8002d3d57e.webp"
tags: ["swift"]
category: ["iOS","강의노트"]
series: "내배캠 챌린지반 강의노트"
source: "https://velog.io/@palrang22/챌린지-2회차-클로저-심화"
lineBreaks: true
draft: false
---
**"클로저를 제대로 이해하고, 실제 iOS 개발에서 어떻게 쓰이는가"**

기본 문법 → 축약 → 캡처/탈출 → 스레드와의 관계 → 디자인 패턴 → 프로토콜

## 1. UITableViewController vs UIViewController

강의 시작 전 간단히 짚고 넘어간 내용. 따로 깊게 다루진 않았음.


## 2. Swift 기초 보충

### Optional
- Swift Optional이 언어 내장이 아니라 **표준 라이브러리에 구현된 타입**이라는 걸 짚어줬음
- 직접 소스 확인 가능 → [Optional.swift](https://github.com/swiftlang/swift/blob/main/stdlib/public/core/Optional.swift)

### CustomStringConvertible
- `print()` 출력 결과를 커스터마이징하는 프로토콜
- `description` 프로퍼티 구현 필수

```swift
struct Person: CustomStringConvertible {
    var firstName: String
    var lastName: String
    var age: Int

    var description: String {
        return "Person(firstName: \(firstName), lastName: \(lastName), age: \(age))"
    }
}

let person = Person(firstName: "John", lastName: "Doe", age: 30)
print(person) // Person(firstName: John, lastName: Doe, age: 30)
```

## 3. Closure 문법

### 기본 문법
```swift
let closure = { (name: String) -> String in
    return "Hello, \(name)!"
}
```

### 축약 단계 (컴파일러가 타입 추론 가능한 경우)

```swift
// 1. 타입 생략
{ name in return "Hello, \(name)!" }

// 2. 단일 표현식이면 return도 생략
{ name in "Hello, \(name)!" }

// 3. 파라미터도 $0, $1로 축약
{ "Hello, \($0)!" }

// 타입 명시가 필요할 때 (가독성 or 컴파일러 힌트)
let closure: ((String, Int) -> String) = { "Hello, \($0) \($1)!" }
```

### 함수 파라미터로 클로저 전달
```swift
func performOperation(operation: () -> Void) {
    operation()
}

// 후행 클로저 문법
performOperation {
    print("Operation performed")
}
```

### UIKit 활용 예시
```swift
// 버튼 액션
button.addAction(UIAction(handler: { _ in
    self.buttonPressed()
}), for: .touchUpInside)

// 애니메이션
UIView.animate(withDuration: 1.0, animations: {
    someView.alpha = 0.0
}, completion: { [weak self] finished in
    self?.someView.removeFromSuperview()
})
```


## 4. 캡처 리스트

클로저가 외부 변수를 어떻게 참조하는가

- 클로저는 외부 변수를 **캡처**해서 사용할 수 있음
- `[변수]` 형태로 캡처 리스트 선언 시 → 값 타입은 **그 시점의 값을 복사**해서 가져옴 (메모리 주소를 캡처하는 게 아님)
- 복사된 값은 **상수** 취급 → mutating 불가

```swift
var num = 1
let closure = { [num] in
    print(num)  // 캡처 시점의 값인 1이 복사됨
}
num = 7
closure()  // 1 출력
```

캡처 리스트 없이 쓰면 참조 캡처 → `num = 7` 이후 호출하면 7 출력.


## 5. @escaping (탈출 클로저)

- 함수가 return된 **이후에도** 호출되는 클로저 → `@escaping` 필요
- 비동기 작업(네트워크 요청 등)에서 필수

```swift
func fetchData(from url: URL, completion: @escaping (Data?, Error?) -> Void) {
    let task = URLSession.shared.dataTask(with: url) { data, response, error in
        completion(data, error)  // 함수 return 이후 호출됨
    }
    task.resume()
}
```

`URLSession.dataTask`가 비동기로 동작하기 때문에, `fetchData` 함수 자체는 이미 return됐는데 나중에 completion이 불린다 → 탈출 클로저가 아니면 컴파일 에러


## 6. Closure + Thread (GCD)

@escaping으로 비동기를 이해했으니, 그 비동기가 **어느 스레드에서 실행되는가**

핵심 패턴:
```swift
DispatchQueue.global().async {
    // 백그라운드에서 무거운 작업 (네트워크, 연산 등)
    sleep(2)

    DispatchQueue.main.async {
        // UI 업데이트는 반드시 메인 스레드에서
        self.view.backgroundColor = .red
    }
}
```

현재 스레드 확인:
```swift
print(Thread.current)
// 메인: <_NSMainThread: ...>{number = 1, name = main}
// 백그라운드: <NSThread: ...>{number = 7, name = (null)}
```

URLSession 응답도 백그라운드 스레드에서 오기 때문에, UI 건드리려면 `DispatchQueue.main.async` 필수.


## 7. Closure 디자인 패턴

### 콜백 패턴
비동기 완료 후 결과 전달. 위에서 한 URLSession이 대표적인 예.

### 의존성 주입
외부에서 동작을 주입. 프로퍼티로 클로저를 들고 있다가 나중에 세팅.
```swift
class DataManager {
    var fetchData: (() -> Data)?

    func requestData() {
        if let data = fetchData?() { print(data) }
    }
}

let manager = DataManager()
manager.fetchData = { return Data() }
```

### 옵저버 패턴
값이 바뀔 때 등록된 클로저들 전부 호출.
```swift
class Observable<T> {
    private var observers = [(T) -> Void]()

    var value: T {
        didSet { observers.forEach { $0(value) } }
    }

    func addObserver(_ observer: @escaping (T) -> Void) {
        observers.append(observer)
    }
}

let observable = Observable(0)
observable.addObserver { print("Value changed to \($0)") }
observable.value = 10  // "Value changed to 10"
```

### 흐름 제어 (화면 전환)
VC가 다음 화면 전환 로직을 직접 알 필요 없이, 클로저로 위임.
```swift
class FirstViewController: UIViewController {
    var onNext: (() -> Void)?

    @objc func nextTapped() {
        onNext?()  // 실제 전환 로직은 외부에서 주입
    }
}
```

### Strategy 패턴
처리 로직 자체를 클로저로 교체 가능하게.
```swift
class Sorter {
    var sortingStrategy: (([Int]) -> [Int])?
    func sort(_ array: [Int]) -> [Int] { sortingStrategy?(array) ?? array }
}

sorter.sortingStrategy = { $0.sorted() }
```

## 8. Protocol 중심 프로그래밍

클로저만 쓰면 타입 안정성이 약하고 뭘 주입해야 하는지 명세가 없음 → 프로토콜로 인터페이스를 명확히 정의.

```swift
protocol DataFetcher {
    func fetchData(completion: @escaping (Result<Data, Error>) -> Void)
}

class NetworkDataFetcher: DataFetcher { /* URLSession 사용 */ }
class LocalDataFetcher: DataFetcher { /* 로컬 데이터 반환 */ }
```

ViewController는 구체 구현체를 모르고 프로토콜만 바라봄:
```swift
class ViewController: UIViewController {
    var dataFetcher: DataFetcher!  // 어떤 구현체든 교체 가능

    required init?(coder: NSCoder) {
        super.init(coder: coder)
        self.dataFetcher = LocalDataFetcher()  // 기본값
    }
}

// 외부에서 교체
viewController.dataFetcher = NetworkDataFetcher()
```

데이터 처리 전략도 동일하게 프로토콜로 분리:
```swift
protocol DataProcessing {
    var process: (Data) -> Void { get }
}
```
