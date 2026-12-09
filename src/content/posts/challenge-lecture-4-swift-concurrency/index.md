---
title: "[Swift] 챌린지 강의 4회차 - Swift Concurrency"
published: 2024-07-31T10:09:28.542Z
description: "Swift Concurrency의 필요성 (async/await)"
image: "./5a90e62f2264.webp"
tags: ["swift"]
category: ["iOS","강의노트"]
series: "내배캠 챌린지반 강의노트"
source: "https://velog.io/@palrang22/Swift-Concurrency"
lineBreaks: true
draft: false
---
**비동기 작업을 더 잘 다루는 방법**

기존 클로저 기반 비동기의 문제점 → async/await로 해결 → Task로 동기-비동기 연결 → Actor로 thread-safety 보장 → Sendable → 동시성 문제들(Race Condition, Deadlock, Priority Inversion) → Swift Concurrency로 이 문제들을 어떻게 해결하는가

---

## 1. Without Swift Concurrency - 기존 방식의 문제점

Swift Evolution 제안서([SE-0296](https://github.com/swiftlang/swift-evolution/blob/main/proposals/0296-async-await.md))에서 정리한 콜백 기반 비동기의 5가지 문제.

### 문제 1: 피라미드의 악몽 (Pyramid of Doom)

비동기 작업이 연속되면 클로저가 중첩되어 코드가 오른쪽으로 계속 밀림.

```swift
func processImageData1(completionBlock: (_ result: Image) -> Void) {
    loadWebResource("dataprofile.txt") { dataResource in
        loadWebResource("imagedata.dat") { imageResource in
            decodeImage(dataResource, imageResource) { imageTmp in
                dewarpAndCleanupImage(imageTmp) { imageResult in
                    completionBlock(imageResult)
                }
            }
        }
    }
}
```

### 문제 2: 에러 처리의 장황함

각 단계마다 에러를 처리해야 해서 `guard`, `do-catch`, `switch` 어떤 방식을 써도 코드가 폭발적으로 늘어남. 에러 처리 코드가 실제 로직보다 많아지는 상황.

### 문제 3: 조건부 실행의 복잡함

비동기 함수를 조건부로 실행할 때 클로저 캡처까지 신경써야 해서 복잡도가 올라감.

### 문제 4: 실수하기 쉬움

`completion`을 호출하지 않고 `return`하는 실수, 혹은 `completion` 호출 후 `return`을 빠트리는 실수가 컴파일 타임에 잡히지 않음.

```swift
guard let dataResource = dataResource else {
    return // completion 호출을 잊음 → 앱이 무한 대기 상태
}
```

### 문제 5: 비동기 API 정의의 어색함

이런 불편함 때문에 많은 API가 동기적으로 정의되고, 이게 성능 문제로 이어짐.


## 2. With Swift Concurrency - 해결

위 5가지 문제를 `async/await`로 전부 해결.

```swift
func processImageData() async throws -> Image {
    let dataResource  = try await loadWebResource("dataprofile.txt")
    let imageResource = try await loadWebResource("imagedata.dat")
    let imageTmp      = try await decodeImage(dataResource, imageResource)
    let imageResult   = try await dewarpAndCleanupImage(imageTmp)
    return imageResult
}
```

중첩 없이 순차적으로 읽히고, 에러는 `try`로 일관되게 처리. 코드가 동기 코드처럼 보임.


## 3. async/await

### 선언

```swift
func listPhotos(inGallery gallery: String) async -> [String] {
    try await Task.sleep(for: .seconds(1))
    return ["photo1.jpg", "photo2.jpg", "photo3.jpg"]
}
```

`throws` 쓰는 것처럼 파라미터 뒤에 `async` 키워드 작성.

### 호출

```swift
let photoNames = await listPhotos(inGallery: "Summer Vacation")
```

`await`를 붙이면 해당 지점에서 일시 중단(suspend)될 수 있다는 표시. 함수가 완료될 때까지 기다린 후 다음 줄 실행.

### 순차 실행 vs 병렬 실행

```swift
// 순차 실행 - 하나 끝나야 다음 시작 (총 6초)
let first = await downloadPhoto(named: photoNames[0])
let second = await downloadPhoto(named: photoNames[1])
let third = await downloadPhoto(named: photoNames[2])

// 병렬 실행 - 동시에 시작, 모두 끝날 때 await (총 ~2초)
async let first = downloadPhoto(named: photoNames[0])
async let second = downloadPhoto(named: photoNames[1])
async let third = downloadPhoto(named: photoNames[2])
let photos = await [first, second, third]
```

`async let`으로 선언하면 즉시 실행을 시작하고, 값을 쓸 때 `await`로 기다림.


## 4. Task

동기 컨텍스트(예: `viewDidLoad`)에서 비동기 코드를 실행하기 위한 연결 지점.

```swift
Task {
    let data = await fetchData()
    print(data)
}
```

### GCD 대신 Task를 쓰는 이유

`UIViewController`는 `@MainActor`로 지정되어 있어서 Task 내부에서 UI 업데이트를 해도 메인 스레드가 보장됨. `DispatchQueue.main.async`를 따로 쓸 필요가 없음.

```swift
// 기존 방식
DispatchQueue.global().async {
    let data = fetchData()
    DispatchQueue.main.async {
        self.label.text = data  // 메인 스레드로 명시적으로 전환
    }
}

// Swift Concurrency
Task {
    let data = await fetchData()
    self.label.text = data  // UIViewController가 @MainActor이므로 자동으로 메인 스레드
}
```

### Task의 주요 특징

- 생성 즉시 실행 시작
- 참조를 `nil`로 만들어도 런타임 에러 없음 (단, 취소/결과 대기 능력이 사라짐)
- `cancel()`로 취소 가능

```swift
private var loadingTask: Task<Void, Never>?

override func viewWillAppear(_ animated: Bool) {
    super.viewWillAppear(animated)
    guard loadingTask == nil else { return }

    loadingTask = Task {
        let user = try await loader.loadUser(withID: userID)
        userDidLoad(user)
        loadingTask = nil
    }
}

override func viewDidDisappear(_ animated: Bool) {
    super.viewDidDisappear(animated)
    loadingTask?.cancel()  // 화면 나가면 취소
    loadingTask = nil
}
```

### Suspension Points

```swift
Task.yield()   // 명시적으로 중단점 추가 (긴 루프에서 다른 Task에 양보)
Task.sleep(for: .seconds(2))  // 지정 시간 동안 현재 Task 중단
```

### Task Priority

GCD의 QoS와 유사한 개념.

| GCD QoS | Task Priority |
|---------|---------------|
| userInitiated | high |
| default | medium |
| utility | low |


## 5. Actor

thread-safe하지 않은 힙 영역(7/8에서 배운 내용)을 안전하게 다루기 위한 타입. Swift 5.5 도입.

### 핵심 개념

- **한 번에 하나의 Task만** Actor 내부 상태에 접근 가능
- Data Race를 컴파일러가 감지해서 에러 발생시킴
- 외부에서 접근 시 `await` 필요

```swift
actor Counter {
    private var value = 0

    func increment() {
        value += 1  // 동기화 자동 처리
    }

    func getValue() -> Int { return value }
}

let counter = Counter()
Task {
    await counter.increment()
    let value = await counter.getValue()
}
```

### class vs actor 비교

```swift
// class - 수동으로 동기화
class SafeCounter {
    private var value = 0
    private let queue = DispatchQueue(label: "SafeCounterQueue")

    func increment() {
        queue.async { self.value += 1 }  // 직접 큐 관리해야 함
    }
}

// actor - 동기화 자동
actor SafeCounter {
    private var value = 0

    func increment() {
        value += 1  // 알아서 직렬화됨
    }
}
```

### MainActor

UI 관련 작업을 메인 스레드에서 실행하도록 보장하는 특수 Actor. `UIView`, `UIViewController`에 이미 적용되어 있음.

```swift
@MainActor
class ViewModel {
    private(set) var text: String = ""

    func updateText(_ newText: String) {
        text = newText  // 항상 메인 스레드에서 실행됨
    }
}
```

## 6. Sendable

스레드 간에 안전하게 전달될 수 있는 타입임을 나타내는 프로토콜.

- `Int`, `String` 등 기본 타입과 값 타입(struct, enum)은 자동으로 Sendable
- 참조 타입(class)은 명시적으로 준수 선언 필요
- 불변(let) 프로퍼티만 있는 클래스라면 Sendable 준수 가능

```swift
struct User: Sendable {
    let id: Int
    let name: String
}

// 클로저도 Sendable로 지정 가능
let sendableClosure: @Sendable () -> Void = {
    print("thread-safe closure")
}
```


## 7. 동시성 문제들

### Race Condition (경쟁 상태)

두 개 이상의 스레드가 같은 메모리에 동시 접근할 때 발생. Thread Sanitizer(`Edit Scheme → Diagnostics → Thread Sanitizer`)로 런타임 중 확인 가능.

**GCD 해결**: serial queue 또는 `sync` 사용
**Swift Concurrency 해결**: `actor` 사용 → 컴파일러가 동시 접근 자체를 막음

### Deadlock (교착 상태)

두 개 이상의 스레드가 서로를 기다리며 무한 대기. 4가지 조건이 모두 성립할 때 발생:
1. 상호 배제 - 하나의 자원에 하나의 작업만 접근 가능
2. 점유 대기 - 자원을 가진 채로 다른 자원을 기다림
3. 비선점 - 사용 중인 자원을 강제로 뺏을 수 없음
4. 순환 대기 - A→B→C→A 형태로 자원을 순환적으로 기다림

> `sync`로 현재와 같은 큐에 작업을 보내면 바로 deadlock 발생.

**GCD 해결**: `sync` 대신 `async` 사용
**Swift Concurrency 해결**: 구조화된 동시성으로 호출 순서 명확히 설계

### Priority Inversion (우선순위 역전)

낮은 우선순위 Task가 lock을 점유한 상태에서 높은 우선순위 Task가 그 lock을 기다리게 되는 현상.

**GCD 해결**: 1차적으로 GCD가 자동으로 우선순위 조정. 또는 동일한 QoS 사용.
**Swift Concurrency 해결**: `actor`로 lock 없이 직렬화 → Priority Inversion 자체가 발생하기 어려운 구조


## 참고 자료

- [Swift 동시성 가이드 (한국어)](https://bbiguduk.gitbook.io/swift/language-guide-1/concurrency#actors)
- [WWDC21 - Meet async/await in Swift](https://developer.apple.com/videos/play/wwdc2021/10132/)
- [WWDC21 - Swift concurrency: Behind the scenes](https://developer.apple.com/videos/play/wwdc2021/10254/)
- [Line Engineering - Swift Concurrency](https://engineering.linecorp.com/ko/blog/about-swift-concurrency)
