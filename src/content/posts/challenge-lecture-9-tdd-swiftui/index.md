---
title: "[Swift] 챌린지 강의 9회차 - TDD & SwiftUI 보충"
published: 2024-11-29T07:58:52.501Z
description: "TDD, SwiftUI 보충"
image: "./87b48ab1011a.webp"
tags: ["iOS"]
category: ["iOS","강의노트"]
series: "내배캠 챌린지반 강의노트"
source: "https://velog.io/@palrang22/Swift-챌린지-강의-9회차"
lineBreaks: true
draft: false
---
TDD 방법론 → XCTest 심화 → MVVM+Rx 테스트 → SwiftUI 컴포넌트별 UIKit 대응 (코드 비교) → UIHostingController (UIKit ↔ SwiftUI 혼용)

---

## 1. TDD (Test-Driven Development)

테스트를 **먼저** 작성하고, 그 테스트를 통과하는 최소한의 코드를 작성하는 방법론. Agile과 잘 맞아서 스타트업 중심으로 확산됨.

### Red - Green - Refactor

**Red**: 구현 없이 테스트 먼저. 컴파일조차 안 되는 게 정상.

```swift
class CalculatorTests: XCTestCase {
    func testAddition() {
        let calculator = Calculator()  // Calculator 없음 → 컴파일 에러
        XCTAssertEqual(calculator.add(2, 3), 5)
    }
}
```

**Green**: 테스트를 통과하는 최소한의 코드만 작성.

```swift
class Calculator {
    func add(_ a: Int, _ b: Int) -> Int {
        return a + b
    }
}
```

**Refactor**: 테스트가 통과된 상태 유지하면서 구조 개선. 리팩토링 후에도 모든 테스트 통과해야 함.

이후 경계 조건 추가:

```swift
func testAdditionWithNegativeNumbers() {
    XCTAssertEqual(calculator.add(-2, 3), 1)
}

func testAdditionWithZero() {
    XCTAssertEqual(calculator.add(0, 0), 0)
}
```

## 2. XCTest

### @testable import

```swift
@testable import RxSwiftTest
```

`@testable`을 붙이면 테스트 타겟에서 앱 타겟의 `internal`까지 접근 가능. `private`은 여전히 불가.

### 기본 구조

```swift
class CalculatorTests: XCTestCase {
    var calculator: Calculator!

    override func setUpWithError() throws {
        calculator = Calculator()  // 각 테스트 전 초기화
    }

    override func tearDownWithError() throws {
        calculator = nil           // 각 테스트 후 정리
        super.tearDown()
    }

    func testAddition() {
        let result = calculator.add(2, 3)
        XCTAssertEqual(result, 5, "Expected 2 + 3 to equal 5")
    }
}
```

### 어서션 정리

```swift
XCTAssertTrue(expression)
XCTAssertFalse(expression)
XCTAssertEqual(a, b)
XCTAssertNotEqual(a, b)
XCTAssertNil(expression)
XCTAssertNotNil(expression)
XCTFail("message")  // 무조건 실패
```

### 비동기 테스트

```swift
func testAsyncOperation() {
    let expectation = self.expectation(description: "Data fetch should succeed")

    guard let url = URL(string: "https://jsonplaceholder.typicode.com/todos/1") else {
        XCTFail("URL is invalid")
        return
    }

    networkManager.fetchData(from: url) { data, error in
        XCTAssertNotNil(data, "No data was downloaded.")
        XCTAssertNil(error, "Error should be nil")
        expectation.fulfill()  // 비동기 완료 알림
    }

    wait(for: [expectation], timeout: 10.0)
}
```

### Mock - 의존성 분리

프로토콜로 추상화 후 테스트에서만 Mock으로 교체. 7/1 Protocol 중심 프로그래밍이 여기서 테스트 가능성으로 직결됨.

```swift
protocol NetworkManagerProtocol {
    func fetchData(from url: URL, completion: @escaping (Data?, Error?) -> Void)
}

class NetworkManager: NetworkManagerProtocol {
    func fetchData(from url: URL, completion: @escaping (Data?, Error?) -> Void) {
        let task = URLSession.shared.dataTask(with: url) { data, response, error in
            completion(data, error)
        }
        task.resume()
    }
}

class MockNetworkManager: NetworkManagerProtocol {
    var mockData: Data?
    var mockError: Error?

    func fetchData(from url: URL, completion: @escaping (Data?, Error?) -> Void) {
        completion(mockData, mockError)  // 실제 네트워크 없이 즉시 반환
    }
}
```

성공/실패 케이스를 각각 Mock 데이터로 제어:

```swift
// 성공 케이스
func testFetchDataSuccess() {
    let mockData = """
    { "userId": 1, "id": 1, "title": "delectus aut autem", "completed": false }
    """.data(using: .utf8)

    let mock = networkManager as! MockNetworkManager
    mock.mockData = mockData
    mock.mockError = nil

    let expectation = self.expectation(description: "Data fetch should succeed")

    networkManager.fetchData(from: url) { data, error in
        XCTAssertNotNil(data)
        XCTAssertNil(error)

        let json = try? JSONSerialization.jsonObject(with: data!) as? [String: Any]
        XCTAssertEqual(json?["userId"] as? Int, 1)
        XCTAssertEqual(json?["title"] as? String, "delectus aut autem")

        expectation.fulfill()
    }
    wait(for: [expectation], timeout: 5.0)
}

// 실패 케이스
func testFetchDataFailure() {
    let mock = networkManager as! MockNetworkManager
    mock.mockData = nil
    mock.mockError = NSError(domain: "NetworkError", code: -1, userInfo: nil)

    let expectation = self.expectation(description: "Data fetch should fail")

    networkManager.fetchData(from: url) { data, error in
        XCTAssertNil(data)
        XCTAssertNotNil(error)
        expectation.fulfill()
    }
    wait(for: [expectation], timeout: 5.0)
}
```

### CI/CD

Fastlane, GitHub Actions, Bitrise 등으로 파이프라인에 테스트 통합 → PR마다 자동 테스트 실행.


## 3. MVVM + RxBlocking 테스트

Observable은 비동기라 `RxBlocking`으로 동기 변환 후 검증. 테스트 타겟에 RxTest, RxBlocking 별도 추가 필요.

```swift
import XCTest
import RxSwift
import RxCocoa
import RxTest
import RxBlocking
@testable import RxSwiftTest

class UserViewModelTests: XCTestCase {
    var viewModel: UserViewModel!

    override func setUp() {
        super.setUp()
        viewModel = UserViewModel()
    }

    override func tearDown() {
        viewModel = nil
        super.tearDown()
    }

    func testFetchUserSuccess() {
        viewModel.fetchUser.onNext(())  // Input 트리거

        let result = try? viewModel.user.toBlocking(timeout: 2.0).first()

        XCTAssertNotNil(result)
        XCTAssertEqual(result??.name, "John Doe")
    }
}
```

MVVM에서 ViewModel 테스트가 중요한 이유: UI와 독립적이라 UI 없이도 비즈니스 로직만 검증 가능. 코드 변경 시 기존 기능 손상 여부를 빠르게 확인할 수 있음.


## 4. SwiftUI vs UIKit 컴포넌트 비교

### 뷰 기본

```swift
// UIKit - 클래스 상속
class CustomView: UIView { }

// SwiftUI - 프로토콜 준수, 불변 struct
struct CustomView: View {
    var body: some View {
        Text("This is a custom view")
            .padding()
            .background(Color.blue)
            .cornerRadius(10)
    }
}
```

SwiftUI의 View는 불변(immutable). 상태는 `@State` 등으로 별도 관리.

### 버튼

```swift
// UIKit
let button = UIButton(type: .system)
button.setTitle("Press Me", for: .normal)
button.addTarget(self, action: #selector(buttonPressed), for: .touchUpInside)
button.frame = CGRect(x: 100, y: 100, width: 100, height: 30)
view.addSubview(button)

@objc func buttonPressed(_: Any) { print("button press") }

// SwiftUI
Button(action: { print("Button Pressed") }) {
    Text("Press Me")
}
```

### 상태 관리

```swift
// UIKit - 수동 업데이트
var isToggled = false

@objc func toggleButtonPressed() {
    isToggled.toggle()
    updateUI()
}

func updateUI() {
    label.text = isToggled ? "On" : "Off"
}

// SwiftUI - 상태 변경 시 자동 재렌더링
@State private var isToggled = false

var body: some View {
    VStack {
        Text(isToggled ? "On" : "Off")
        Button("Toggle") { isToggled.toggle() }
    }
}
```

### 데이터 바인딩

```swift
// UIKit - 이벤트 핸들러 수동 연결
textField.addTarget(self, action: #selector(textFieldDidChange), for: .editingChanged)

@objc func textFieldDidChange(_ textField: UITextField) {
    label.text = textField.text
}

// SwiftUI - $로 양방향 바인딩
@State private var name = ""

TextField("Enter your name", text: $name)  // $name = Binding<String>
Text("Hello, \(name)")                     // name 바뀌면 자동 업데이트
```

### 네비게이션

```swift
// UIKit
navigationController?.pushViewController(UIViewController(), animated: true)

// SwiftUI - NavigationView (비추천, deprecated 예정)
NavigationView {
    NavigationLink(destination: NextView()) {
        Text("Go to Next View")
    }
}

// SwiftUI - NavigationStack (iOS 16+, 권장)
NavigationStack {
    NavigationLink(destination: NextView()) {
        Text("Go to Next View")
    }
}
```

`navigationDestination`을 활용한 데이터 전달 방식도 확인 필요.

### 리스트

```swift
// UIKit - DataSource/Delegate 구현 필요
class ViewController: UIViewController, UITableViewDataSource {
    let tableView = UITableView()
    let data = ["Item 1", "Item 2", "Item 3"]

    override func viewDidLoad() {
        super.viewDidLoad()
        tableView.frame = CGRect(x: 100, y: 100, width: 300, height: 600)
        tableView.register(UITableViewCell.self, forCellReuseIdentifier: "cell")
        tableView.dataSource = self
        view.addSubview(tableView)
    }

    func tableView(_ tableView: UITableView, numberOfRowsInSection section: Int) -> Int {
        return data.count
    }

    func tableView(_ tableView: UITableView, cellForRowAt indexPath: IndexPath) -> UITableViewCell {
        let cell = tableView.dequeueReusableCell(withIdentifier: "cell", for: indexPath)
        cell.textLabel?.text = data[indexPath.row]
        return cell
    }
}

// SwiftUI - 한 줄
List(data, id: \.self) { item in Text(item) }
```

### 컬렉션 뷰 (그리드)

```swift
// UIKit - UICollectionViewDataSource/Delegate 구현 필요

// SwiftUI
LazyVGrid(columns: [GridItem(), GridItem()]) {
    ForEach(items, id: \.self) { item in
        Text(item)
    }
}
```

### 스크롤 뷰

```swift
// UIKit - contentSize 수동 관리
// SwiftUI - 자동
ScrollView {
    VStack {
        ForEach(0..<100) { index in
            Text("Item \(index)")
        }
    }
}
```

### Alert

```swift
// UIKit
let alert = UIAlertController(title: "제목", message: "내용", preferredStyle: .alert)
alert.addAction(UIAlertAction(title: "확인", style: .default))
present(alert, animated: true)

// SwiftUI - 상태 변수로 제어
.alert(isPresented: $showingAlert) {
    Alert(
        title: Text("Important message"),
        message: Text("Wear sunscreen"),
        dismissButton: .default(Text("Got it!"))
    )
}
```

### 생명주기

```swift
// UIKit
override func viewDidLoad() { super.viewDidLoad() }
override func viewWillAppear(_ animated: Bool) { super.viewWillAppear(animated) }

// SwiftUI
Text("Hello")
    .onAppear { /* 화면 나타날 때 */ }
    .onDisappear { /* 화면 사라질 때 */ }
```

### UIKit vs SwiftUI 컴포넌트 대응표

| UIKit | SwiftUI |
|-------|---------|
| UIView | View (struct) |
| UIButton | Button |
| UILabel | Text |
| UIImageView | Image |
| UITextField | TextField |
| UITableView | List |
| UICollectionView | LazyVGrid / LazyHGrid |
| UIScrollView | ScrollView |
| UIAlertController | .alert modifier |
| UINavigationController | NavigationStack (iOS 16+) |
| viewDidLoad/viewWillAppear | .onAppear / .onDisappear |


## 5. UIHostingController - UIKit에서 SwiftUI 사용

기존 UIKit 프로젝트에 SwiftUI를 부분 도입할 때 사용하는 브릿지.

```swift
// SwiftUI 뷰 정의
struct MySwiftUIView: View {
    @State private var buttonText = "Hello, SwiftUI!"

    var body: some View {
        VStack {
            Text(buttonText).font(.largeTitle).padding()
            Button(action: { buttonText = "Button Tapped!" }) {
                Text("Tap me")
                    .font(.title)
                    .padding()
                    .background(Color.blue)
                    .foregroundColor(.white)
                    .cornerRadius(10)
            }
        }
    }
}
```

```swift
// UIKit ViewController에 SwiftUI 뷰 삽입
class MyViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()

        let hostingController = UIHostingController(rootView: MySwiftUIView())

        // 자식 VC 추가 정석 패턴 - 이 순서 지켜야 생명주기 정상 전달
        addChild(hostingController)
        view.addSubview(hostingController.view)
        hostingController.didMove(toParent: self)

        hostingController.view.translatesAutoresizingMaskIntoConstraints = false
        NSLayoutConstraint.activate([
            hostingController.view.topAnchor.constraint(equalTo: view.topAnchor),
            hostingController.view.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            hostingController.view.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            hostingController.view.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])
    }
}
```

`addChild` → `addSubview` → `didMove(toParent:)` 순서가 중요. 어기면 `onAppear`, `onDisappear` 같은 생명주기 이벤트가 제대로 안 전달됨.


## SwiftUI 현재 단점 요약

- **디버깅 어려움**: 상태가 복잡하게 얽히면 추적 힘듦. `print` 디버깅 거의 불가. 에러 메시지 불친절 (`"Type '()' cannot conform to 'View'"` 같은 것들)
- **성능**: 대용량 리스트 렌더링 시 이슈. LazyVGrid 등으로 개선 중.
- **커스터마이징 한계**: 쉽게 만들기는 쉽지만, 섬세하게 만들기는 어려움.
- **호환성**: iOS 13+ 지원이지만 실질적으로 **iOS 16+**이 되어야 안정적.
- **Xcode 프리뷰 불안정**: 외부 라이브러리 많을수록 더 자주 깨짐.

> 현업에서는 전체를 SwiftUI로 바꾸기보다 UIHostingController로 특정 화면만 SwiftUI로 교체하는 혼용 방식이 현실적.
