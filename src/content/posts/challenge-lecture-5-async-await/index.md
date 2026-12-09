---
title: "[Swift] 챌린지 강의 5회차 - async/await 심화"
published: 2024-08-19T04:27:13.286Z
description: "async/await 심화"
image: "./05e4246eda56.webp"
tags: ["swift"]
category: ["iOS","강의노트"]
series: "내배캠 챌린지반 강의노트"
source: "https://velog.io/@palrang22/Swift-async-await"
lineBreaks: true
draft: false
---
4회차에 async/await와 Actor 개념을 익혔다면, 5회차는 **"실제로 어떻게 쓰는가, 그리고 왜 이게 더 나은가"** 로 깊어지는 흐름

async/await 실전 비교 → suspend 동작 원리 → 기존 코드에 async 붙이기 → Continuation(콜백 기반 코드를 async로 래핑) → Thread Explosion 문제와 Swift Concurrency가 해결하는 방식 → Side Effect / 함수형 프로그래밍 → Reactive Programming 소개 (RxSwift 도입부)

---

## 1. async/await 실전 비교

같은 기능을 completion handler → Result 타입 → async/await 세 가지로 비교.

### completion handler 방식
```swift
func fetchThumbnail(for id: String, completion: @escaping (UIImage?, Error?) -> Void) {
    let request = thumbnailURLRequest(for: id)
    let task = URLSession.shared.dataTask(with: request) { data, response, error in
        if let error = error {
            completion(nil, error)
        } else if (response as? HTTPURLResponse)?.statusCode != 200 {
            completion(nil, FetchError.badID)
        } else {
            guard let image = UIImage(data: data!) else {
                completion(nil, FetchError.badImage)
                return
            }
            image.prepareThumbnail(of: CGSize(width: 40, height: 40)) { thumbnail in
                guard let thumbnail = thumbnail else {
                    completion(nil, FetchError.badImage)
                    return
                }
                completion(thumbnail, nil)
            }
        }
    }
    task.resume()
}
```

### Result 타입 방식
```swift
func fetchThumbnail(for id: String, completion: @escaping (Result<UIImage, Error>) -> Void) {
    // 구조는 동일하지만 completion(nil, error) 대신 completion(.failure(error))
    // 성공 시 completion(.success(thumbnail))
}
```

### async/await 방식
```swift
func fetchThumbnail(for id: String) async throws -> UIImage {
    let request = thumbnailURLRequest(for: id)
    let (data, response) = try await URLSession.shared.data(for: request)
    guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw FetchError.badID }
    let maybeImage = UIImage(data: data)
    guard let thumbnail = await maybeImage?.thumbnail else { throw FetchError.badImage }
    return thumbnail
}
```

중첩 없이 평탄한 코드. 에러는 `throws`로 일관되게 처리.

### 프로퍼티에도 async 가능

```swift
extension UIImage {
    var thumbnail: UIImage? {
        get async {
            let size = CGSize(width: 40, height: 40)
            return await self.byPreparingThumbnail(ofSize: size)
        }
    }
}
```

- **read-only 프로퍼티(getter)에만** async 붙일 수 있음. setter는 불가.


## 2. suspend - 내부 동작 원리

async/await가 내부적으로 어떻게 동작하는지.

### 일반 함수
- 함수를 호출하면 스레드의 **제어권(control)** 이 호출된 함수로 넘어감
- 함수가 끝나면 제어권이 호출한 곳으로 돌아옴
- 그 동안 스레드는 **블로킹(blocking)** 됨

### 비동기 함수
- `await` 키워드가 있으면 해당 스레드의 제어권을 **"시스템"** 에게 넘김
- 시스템은 스케줄링을 통해 가장 중요한 작업을 처리하고, 완료되면 함수를 **resume**
- async와 completion handler 모두 결국 "시스템에게 제어권을 준다"는 점에서 동일한 방식

> 핵심: `await`는 스레드를 블로킹하는 게 아니라, 제어권을 시스템에 넘기고 **스레드를 다른 작업에 쓸 수 있게 해방**시킨다.


## 3. 기존 코드에서 async/await 사용하기

동기 컨텍스트에서 async 함수를 호출하려면 `Task` 사용.

```swift
// 기존 콜백 방식
self.viewModel.fetchThumbnail(for: post.id) { data in
    self.image = UIImage(data: data)
}

// Task로 async 호출
Task {
    self.image = try? await self.viewModel.fetchThumbnail(for: post.id)
}
```

- `Task`는 async가 아닌 함수 내부에서 async 함수를 호출하기 위한 진입점
- 시스템에게 "즉시 실행 가능한 스레드에 이 작업을 올려달라"고 요청하는 것 (GCD의 `DispatchQueue.global().async`와 유사한 역할)


## 4. Continuation

**기존 completion handler 기반 코드를 async 함수로 래핑**하는 방법.

기존에 completion으로 작성된 함수는 제어권을 "시스템"이 아닌 해당 프레임워크(예: CoreData)에 주기 때문에, async/await 흐름으로 연결하려면 Continuation이 필요.

### 기본 사용법
```swift
func persistentPosts() async throws -> [Post] {
    typealias PostContinuation = CheckedContinuation<[Post], Error>
    return try await withCheckedThrowingContinuation { (continuation: PostContinuation) in
        self.getPersistentPosts { posts, error in
            if let error = error {
                continuation.resume(throwing: error)
            } else {
                continuation.resume(returning: posts)
            }
        }
    }
}
```

- `withCheckedThrowingContinuation`: 에러가 있는 경우
- `withCheckedContinuation`: 에러가 없는 경우
- **`resume`은 반드시 딱 한 번만 호출**해야 함. Swift가 체크해줌.

### Delegate 패턴에서 Continuation 사용

Delegate 콜백이 언제 올지 모르는 경우 → continuation을 프로퍼티로 저장해뒀다가 delegate 메서드에서 resume.

```swift
class ViewController: UIViewController {
    private var activeContinuation: CheckedContinuation<[Post], Error>?

    func sharedPostsFromPeer() async throws -> [Post] {
        try await withCheckedThrowingContinuation { continuation in
            self.activeContinuation = continuation
            self.peerManager.syncSharedPosts()
        }
    }
}

extension ViewController: PeerSyncDelegate {
    func peerManager(_ manager: PeerManager, received posts: [Post]) {
        self.activeContinuation?.resume(returning: posts)
        self.activeContinuation = nil  // 중복 호출 방지
    }

    func peerManager(_ manager: PeerManager, hadError error: Error) {
        self.activeContinuation?.resume(throwing: error)
        self.activeContinuation = nil
    }
}
```


## 5. Thread Explosion과 Cooperative Thread Pool

**Swift Concurrency가 나온 진짜 이유**.

### GCD의 문제 - Thread Explosion

- GCD `async` + Concurrent Queue 조합 → 새로운 스레드를 계속 생성
- 생성 가능한 스레드 수에 제한이 없음 → Thread Explosion
- 스레드가 많아지면 **Context Switching** 비용이 폭발적으로 증가
- iPhone은 CPU 코어가 6개뿐 → 실질적으로 동시 실행 가능한 스레드는 6개
- 100개의 스레드가 생겨도 결국 6개씩 돌아가면서 실행 → context switching 낭비

### Swift Concurrency의 해결 - Cooperative Thread Pool

- 언어 수준에서 스레드 수를 CPU 코어 수만큼으로 제한
- `await` 지점에서 스레드를 블로킹하지 않고 **다른 Task에게 양보(cooperative)**
- Continuation을 통해 스레드를 재사용 → thread explosion 원천 차단
- Context switching 비용 최소화


## 6. Side Effect와 함수형 프로그래밍

숙제 주제였던 Side Effect 정리.

### Side Effect란?
함수 호출 외부에 영향을 미치는 코드. 함수 내부만 보고는 결과를 예측할 수 없게 만드는 것들.

- 전역 변수 변경
- I/O 작업 (파일 쓰기, 콘솔 출력, 로그 전송)
- 네트워크 요청

### 순수 함수 (Pure Function)
같은 입력 → 항상 같은 출력. 외부 상태를 변경하지 않음.

```swift
func add(a: Int, b: Int) -> Int {
    return a + b  // 외부에 영향 없음, 항상 동일한 결과
}
```

### 부작용이 있는 함수 예시
```swift
var globalValue = 0
func incrementGlobalValue() {
    globalValue += 1  // 전역 변수 변경 → side effect
}
```

### 함수형 프로그래밍의 핵심 개념

| 개념 | 설명 |
|------|------|
| 순수 함수 | 같은 입력 → 같은 출력, 외부 상태 변경 없음 |
| 불변성 | 한번 할당된 변수는 변경하지 않음 (`let`) |
| 고차 함수 | 함수를 인자로 받거나 함수를 반환하는 함수 |
| 일급 객체 함수 | 함수를 변수처럼 인자/반환값으로 사용 가능 |


## 7. Reactive Programming 도입 (RxSwift)

다음 주차 RxSwift 본격 학습의 개념적 준비

### Reactive Programming이란?
**데이터의 변경에 반응하여** 처리를 수행하는 프로그래밍 패러다임.
- 모든 것을 **데이터 스트림(흐름)** 으로 간주
- RxSwift, Combine 모두 동일한 패러다임 → 사용법보다 **컨셉 이해**가 핵심
- 여러 언어에서 같은 개념으로 구현됨 ([reactivex.io](https://reactivex.io))

### RxSwift 핵심 구성요소

**Observable**: 데이터 스트림. 이벤트를 방출(emit)하는 주체.
- `onNext`: 아이템 방출
- `onCompleted`: 스트림 종료
- `onError`: 에러 발생
- `onDisposed`: 구독 해제

**Observer**: Observable을 구독(subscribe)해서 이벤트에 반응하는 객체.

**Operator**: Observable을 변형/조작하는 함수.
- `map`, `filter`, `reduce`
- `combineLatest`, `zip`, `merge`
- `throttle`, `debounce`

**Schedulers**: 어느 스레드에서 실행할지 제어. GCD의 QoS와 유사한 역할.

### Marble Diagram 읽는 법 ([rxmarbles.com](https://rxmarbles.com))

```
--별--세모--오각형--|-->   ← Observable (가로선이 시간 흐름)
       [flip]
--★--▲--⬠--|-->          ← Operator 적용 후 변환된 스트림
```

- 가로선: 시간 흐름 (Observable 스트림)
- 도형들: `onNext` 이벤트
- `|`: `onCompleted`
- `X`: `onError`
- Operator: 위 스트림을 받아서 아래 스트림으로 변환
