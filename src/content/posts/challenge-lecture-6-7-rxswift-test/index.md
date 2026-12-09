---
title: "[Swift] 챌린지 강의 6회차, 7회차 - RxSwift 심화, Test 기본"
published: 2024-08-20T16:27:44.510Z
description: "강의 RxSwift 주요특징만 정리"
image: "./160b363cce6e.webp"
tags: ["rxswift"]
category: ["iOS","강의노트"]
series: "내배캠 챌린지반 강의노트"
source: "https://velog.io/@palrang22/Swift-챌린지-6회차-RxSwift-7회차-Test"
lineBreaks: true
draft: false
---
2회차 강의 한 번에 정리: RxSwift 기본 개념 → RxCocoa로 UIKit 연결 → MVVM 패턴 적용 → 테스트


## 1. Subject 종류와 선택 기준

Subject는 Observable이자 Observer. 외부에서 직접 값을 주입할 수 있어서 MVVM의 Input으로 쓰임.

| Subject | 특징 |
|---------|------|
| PublishSubject | 구독 이후 이벤트만 수신 |
| BehaviorSubject | 초기값 필요, 마지막 값 저장 및 즉시 방출 |
| ReplaySubject | n개의 과거 이벤트를 새 구독자에게 재방출 |

```swift
// PublishSubject - 구독 전 이벤트는 버려짐
let subject = PublishSubject<String>()
subject.onNext("First")  // 아무도 못 받음
subject.subscribe(onNext: { print($0) })
subject.onNext("Second")  // "Second"만 출력
```

## 2. Trait - 제약으로 의도를 명확히

### RxSwift Traits

| Trait | 방출 | 용도 |
|-------|------|------|
| Single | 값 1개 or Error | 네트워크 요청 |
| Completable | Completed or Error | 파일 삭제 등 결과값 불필요 |
| Maybe | 값 1개 or Completed or Error | 결과가 있을 수도 없을 수도 |

### RxCocoa Traits - UI 전용

**Driver vs Signal 핵심 차이**: 둘 다 메인스레드 보장 + 에러 없음이지만, Driver는 **상태를 공유**하고 Signal은 **공유하지 않음**.

```swift
// Driver - 새 구독자에게 최신 상태 즉시 전달
let driver = subject.asDriver(onErrorJustReturn: "")
driver.drive(onNext: { print("drive 1", $0) })
subject.onNext("hello")
driver.drive(onNext: { print("drive 2", $0) })
// drive 1: hello, drive 2: hello (최신값 공유)

// Signal - 새 구독자는 이전 값 못 받음 (버튼 탭 같은 이벤트에 적합)
let signal = subject.asSignal(onErrorJustReturn: "")
signal.emit(onNext: { print("signal 1", $0) })
subject.onNext("hello")
signal.emit(onNext: { print("signal 2", $0) })
// signal 1: hello만 출력 (signal 2는 이전 값 못 받음)
```

**Observable 대신 Driver를 써야 하는 이유**: Observable에서 onError가 발생하면 스트림 자체가 끊김 → UI 바인딩이 영구적으로 끊어짐. Driver는 에러 자체가 불가능하므로 스트림이 절대 끊기지 않음.


## 3. ControlProperty vs ControlEvent

RxCocoa가 UIKit 컨트롤을 Rx로 감싼 것.

| | ControlProperty | ControlEvent |
|--|----------------|-------------|
| 예시 | `textField.rx.text` | `button.rx.tap` |
| 읽기/쓰기 | 둘 다 가능 (Subject처럼) | 읽기 전용 |
| 용도 | UI 상태값 | UI 이벤트 |

```swift
// ControlProperty - 값 읽고 쓰기 모두 가능
let textObservable: ControlProperty<String?> = textField.rx.text
textObservable.bind(to: label.rx.text).disposed(by: disposeBag)

// ControlEvent - 이벤트 발생만 감지
let tapEvent: ControlEvent<Void> = button.rx.tap
tapEvent.subscribe(onNext: { print("tapped") }).disposed(by: disposeBag)
```


## 4. Subject vs Relay

Relay = Subject에서 onCompleted, onError 제거한 것. **UI 상태 관리 전용**.

UI는 앱이 살아있는 동안 스트림이 끊기면 안 됨. Subject는 onError/onCompleted로 종료될 수 있어서 UI에 부적합.

```swift
// Subject - 종료 가능
let subject = PublishSubject<String>()
subject.onCompleted()  // 이후 onNext 무시됨

// Relay - 종료 불가, accept()만 존재
let relay = PublishRelay<String>()
relay.accept("value")
// relay.onCompleted() → 컴파일 에러
```

**BehaviorRelay**: 초기값을 가지고 `.value`로 현재 상태 접근 가능. ViewModel의 상태 저장에 가장 많이 쓰임.

```swift
private let todoList = BehaviorRelay<[Todo]>(value: [])

// 현재 값에 추가
todoList.accept(todoList.value + [newTodo])

// Observable로 노출
let todos: Observable<[Todo]> = todoList.asObservable()
```


## 5. MVVM + RxSwift 패턴

RxSwift가 MVVM과 잘 맞는 이유: Input/Output을 스트림으로 명확하게 분리.

### Todo 앱 전체 예시

```swift
// Model
struct Todo {
    let title: String
    let isCompleted: Bool
}

// ViewModel
class TodoViewModel {
    // Input
    let addTodo = PublishSubject<String>()

    // Output
    let todos: Observable<[Todo]>

    private let todoList = BehaviorRelay<[Todo]>(value: [])
    private let disposeBag = DisposeBag()

    init() {
        self.todos = todoList.asObservable()

        addTodo
            .map { Todo(title: $0, isCompleted: false) }
            .subscribe(onNext: { [weak self] newTodo in
                guard let self else { return }
                self.todoList.accept(self.todoList.value + [newTodo])
            })
            .disposed(by: disposeBag)
    }
}

// ViewController - UI 바인딩만 담당
private func bindViewModel() {
    // Input: 버튼 탭 시 텍스트필드 최신값을 VM으로
    addButton.rx.tap
        .withLatestFrom(addTextField.rx.text.orEmpty)
        .bind(to: viewModel.addTodo)
        .disposed(by: disposeBag)

    // Output: todos 스트림을 테이블뷰에 바인딩
    viewModel.todos
        .bind(to: tableView.rx.items(cellIdentifier: "cell")) { row, todo, cell in
            var content = cell.defaultContentConfiguration()
            content.text = todo.title
            cell.contentConfiguration = content
        }
        .disposed(by: disposeBag)
}
```

`withLatestFrom`: 버튼이 탭될 때 텍스트필드의 **현재값**을 가져오는 패턴. 자주 쓰이는 조합.

## 6. RunLoop

이벤트가 올 때까지 대기 → 이벤트 처리 → 다시 대기를 반복하는 루프 구조.

- 메인 RunLoop: OS가 앱 실행과 함께 자동으로 유지. UIKit이 thread-safe하지 않기 때문에 모든 UI 작업이 메인 RunLoop에서 처리되어야 함.
- 커스텀 스레드의 RunLoop: 수동으로 실행해야 함.
- **input source**: 다른 스레드의 비동기 이벤트 처리
- **timer source**: 예약된 시간 기반 이벤트 처리

> 깊게 파기보다 GCD/Swift Concurrency 쪽을 더 공부하는 게 실용적. RunLoop는 "왜 UI 작업을 메인에서만 해야 하는가"의 배경 지식으로 이해하면 충분.


## 7. Unit Testing

### 기본 구조

```swift
class CalculatorTests: XCTestCase {
    var calculator: Calculator!

    override func setUpWithError() throws {
        calculator = Calculator()  // 각 테스트 전 초기화
    }

    override func tearDownWithError() throws {
        calculator = nil  // 각 테스트 후 정리
    }

    func testAddition() {
        XCTAssertEqual(calculator.add(2, 3), 5)
    }
}
```

순수 함수일수록 테스트하기 쉬움. side effect가 있으면 테스트가 복잡해짐 (7/22 내용과 연결).

### 비동기 테스트

```swift
func testAsyncOperation() {
    let expectation = self.expectation(description: "fetch 성공해야 함")

    networkManager.fetchData(from: url) { data, error in
        XCTAssertNotNil(data)
        XCTAssertNil(error)
        expectation.fulfill()  // 비동기 완료 알림
    }

    wait(for: [expectation], timeout: 10.0)  // 최대 10초 대기
}
```

### Mock - 의존성 분리의 핵심

네트워크 요청을 실제로 보내면 테스트가 느리고 불안정함. 프로토콜로 추상화 후 Mock으로 교체.

```swift
protocol NetworkManagerProtocol {
    func fetchData(from url: URL, completion: @escaping (Data?, Error?) -> Void)
}

// 테스트에서만 쓰는 가짜 구현체
class MockNetworkManager: NetworkManagerProtocol {
    var mockData: Data?
    var mockError: Error?

    func fetchData(from url: URL, completion: @escaping (Data?, Error?) -> Void) {
        completion(mockData, mockError)  // 실제 네트워크 없이 즉시 반환
    }
}
```

7/1에서 배운 Protocol 중심 프로그래밍이 여기서 테스트 가능성(Testability)으로 직결됨.

## 8. MVVM + RxSwift 테스트 (RxBlocking)

RxSwift의 Observable은 비동기라서 일반 방식으로 테스트가 어려움. `RxBlocking`으로 동기적으로 변환해서 검증.

```swift
import RxBlocking

func testFetchUserSuccess() {
    viewModel.fetchUser.onNext(())  // Input 트리거

    // Observable을 blocking으로 변환 → 동기적으로 첫 번째 값 기다림
    let result = try? viewModel.user.toBlocking(timeout: 2.0).first()

    XCTAssertNotNil(result)
    XCTAssertEqual(result??.name, "John Doe")
}
```

테스트 타겟에 RxTest, RxBlocking 모듈 별도 추가 필요 (`TARGETS → Frameworks, Libraries`).


## 디버깅 팁

```swift
// 스트림 중간에 끼워넣어서 이벤트 흐름 확인
observable
    .debug("내 스트림")  // 모든 이벤트 자동 로깅
    .subscribe(...)

// 현재 Rx 리소스 수 확인 (메모리 누수 감지)
print(RxSwift.Resources.total)
```

에러 처리:
```swift
failingObservable
    .catchError { error in
        return Observable.just("에러 복구값")  // 스트림 끊기지 않고 대체값 반환
    }
    .subscribe(...)
```
