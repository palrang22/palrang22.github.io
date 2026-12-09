---
title: "[Swift] 챌린지 강의 8회차 - 제품 개발 라이프사이클, RunLoop 보충"
published: 2024-11-09T15:16:10.975Z
description: "제품개발 라이프사이클, RunLoop 보충"
image: "./be6462b97782.webp"
tags: ["iOS","swift"]
category: ["iOS","강의노트"]
series: "내배캠 챌린지반 강의노트"
source: "https://velog.io/@palrang22/Swift-챌린지-강의-8회차"
lineBreaks: true
draft: false
---
![](./be6462b97782.webp)

**개발 프로세스 전반** → **RunLoop 보충** → **SwiftUI 소개 (UIKit 비교 중심)**.

## 1. 제품 개발 라이프사이클

### 개발 철학

**Waterfall**: 기획 → 개발 → QA → 출시를 순서대로. MECE(상호 배타적, 전체 포괄적) 원칙으로 요구사항을 빠짐없이 정의한 후 진행. 한 단계가 끝나야 다음 단계로.

**Agile**: 조금씩 개발 → 유저 반응 확인 → 신규 기능 추가의 반복. 변화에 유연하게 대응.

### 개발 프로세스 흐름

```
feature branch 생성
    → 개발
    → Pull Request (코드 리뷰)
    → Merge
    → CI/CD (자동 빌드/테스트)
    → Release
    → 버그 수정 / 유저 피드백 반영
    → 회고 및 Review
```

릴리즈 이후도 끝이 아님. 실제 유저 환경에서 나오는 버그("진동이 안돼요", "소리가 안나요")와 피드백이 다음 사이클의 인풋이 됨.


## 2. RunLoop 보충

지난 강의에서 개념만 짚었는데 이번에 조금 더 보충

- RunLoop는 이벤트가 올 때까지 대기 → 처리 → 다시 대기를 반복하는 루프
- 각 Thread는 자신만의 RunLoop를 가짐
- **메인 RunLoop**: OS가 앱 실행과 함께 자동으로 유지. UIKit이 thread-safe하지 않기 때문에 모든 UI 작업이 여기서 처리되어야 함.
- **커스텀 스레드의 RunLoop**: 수동으로 실행해야 함

| 소스 | 설명 |
|------|------|
| input source | 다른 스레드의 비동기 이벤트 (통신, 파일, 유저 인풋) |
| timer source | 예약된 시간 기반 동기 이벤트 |

```swift
let timer = Timer(timeInterval: 1.0, repeats: true) { _ in
    print("타이머 실행 중...")
}
RunLoop.current.add(timer, forMode: .default)
RunLoop.current.run()
```

> RunLoop는 "왜 UI 작업을 메인에서만 해야 하는가"의 배경 지식으로 이해하면 충분. 실용적으로는 GCD/Swift Concurrency 쪽이 더 중요. 다음 키워드로 **semaphore** 언급됨.


## 3. SwiftUI - UIKit과 비교 중심

### 핵심 차이: 명령형 vs 선언형

UIKit은 **명령형** - "이 버튼을 만들고, 여기에 놓고, 이렇게 설정해라"를 하나씩 지시.

SwiftUI는 **선언형** - "이런 UI여야 한다"고 선언하면 프레임워크가 알아서 렌더링.

### 상태 관리

UIKit에서는 상태가 바뀌면 직접 `updateUI()`를 호출해야 함. SwiftUI는 `@State`로 선언된 변수가 바뀌면 UI가 자동으로 다시 그려짐.

```swift
// UIKit - 수동
var isToggled = false
func toggleButtonPressed() {
    isToggled.toggle()
    label.text = isToggled ? "On" : "Off"  // 직접 업데이트
}

// SwiftUI - 자동
@State private var isToggled = false
var body: some View {
    Text(isToggled ? "On" : "Off")  // 상태 바뀌면 알아서 재렌더링
    Button("Toggle") { isToggled.toggle() }
}
```

### UIKit vs SwiftUI 주요 대응표

| UIKit | SwiftUI |
|-------|---------|
| UIViewController | struct ContentView: View |
| UILabel, UIButton | Text, Button |
| UITableView + DataSource/Delegate | List { } |
| UINavigationController | NavigationView + NavigationLink |
| viewDidLoad, viewWillAppear | .onAppear, .onDisappear |
| UIView 서브클래싱 | 새 struct: View 정의 |
| RxSwift로 바인딩 | @State, @Binding, @ObservedObject |

### 데이터 바인딩 비교

```swift
// UIKit - 수동 바인딩
func updateLabel(with text: String) { label.text = text }

// SwiftUI - 양방향 자동 바인딩
@State private var name = ""
TextField("이름 입력", text: $name)  // $로 Binding 전달
Text("Hello, \(name)")  // name 바뀌면 자동 업데이트
```

### 목록 비교

```swift
// UIKit - DataSource/Delegate 구현 필요
func tableView(_ tableView: UITableView, numberOfRowsInSection section: Int) -> Int { data.count }
func tableView(_ tableView: UITableView, cellForRowAt indexPath: IndexPath) -> UITableViewCell { ... }

// SwiftUI - 한 줄
List(data, id: \.self) { item in Text(item) }
```


## 4. SwiftUI 현재 단점 (현실적인 시각)

장점만 있는 게 아님. 실무에서 고려해야 할 것들.

**디버깅 어려움**: 상태가 복잡하게 얽히면 어디서 문제가 생겼는지 추적이 어려움. 컴파일 에러 메시지도 불친절함. `print` 디버깅이 거의 안 됨.

**성능**: 큰 데이터 리스트 렌더링 시 성능 이슈. LazyVGrid 등으로 개선 중이지만 UIKit 대비 아직 부족.

**커스터마이징 한계**: 쉽게 만들기는 쉽지만, 섬세하게 만들기는 어려움. UIButton의 터치 영역 세밀 조정, 고급 애니메이션 같은 것들은 UIKit이 유리.

**호환성**: iOS 13+ 지원이지만 실질적으로 쓸만한 기능들은 **iOS 16 이상**이 되어야 안정적. 아직 UIKit 기능이 100% 이식되지 않음.

**Xcode 프리뷰 불안정**: 외부 라이브러리 많이 쓸수록 더 자주 깨짐.

> 결론: 새 프로젝트나 간단한 화면은 SwiftUI가 생산성이 높지만, 복잡한 커스텀 UI나 넓은 iOS 버전 지원이 필요하면 UIKit이 현실적. 현업에서는 혼용이 대부분.
