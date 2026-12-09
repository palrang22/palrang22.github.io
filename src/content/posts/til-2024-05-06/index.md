---
title: "[TIL] 2024. 05 - 2024. 06"
published: 2024-06-02T08:13:29.436Z
description: "2024.05 - 2024.06 TIL"
tags: ["TIL"]
category: ["note","TIL"]
series: "TIL"
source: "https://velog.io/@palrang22/TIL-2024.-06"
lineBreaks: true
draft: false
---
### 06. 27
- [계산 프로퍼티와 메서드의 차이](/posts/computed-property-vs-method/)

---

### 06. 26
- [[Swift] Lint의 개념, homebrew로 swiftlint 설치 및 적용 (Sandbox 오류 해결)](/posts/swiftlint-setup/) : Lint의 개념에 대해 우선 알아보았다. swift에만 있는게 아니라 전통적으로 내려오는 단어같음. 설치중에 에러가 많이 나서 시간을 많이 잡아먹었다... -.- homebrew로 swiftlint 설치하는 방법, sandbox deny 어쩌구 오류 해결방법까지 작성.

---

### 06. 25
- [계산기 만들기 과제 - Snapkit Based](/posts/ios-basic-assignment-snapkit/)
스냅킷 없이 `NSConstraints`를 사용해서도 해볼 예정

---

### 06. 24
- [Xcode 노스토리보드 환경 구축 + SPM으로 Snapkit 설정](/posts/xcode-no-storyboard-snapkit-spm/): 노스토리보드 환경 구축 방법, SPM으로 스냅킷 설정시 주의사항 (Dynamic - None)
추가로 의존성이라는 단어에 대해 살짝 알아보았다

---

### 06. 21
- [프로그래머스 - 달리기 경주](/posts/programmers-running-race/) : 시간복잡도 문제 해결, `Array.swapAt(idx1,idx2)` 학습
- [계산기 만들기 과제 - 스토리보드 베이스](/posts/ios-basic-assignment-storyboard/)
난 아직 스토리보드가 쉽다...

---

### 06. 20
- [iOS 주특기 입문 강의 (3)](/posts/ios-basic-lecture-3/): identity Inspector - User Defined Runtime Attributes에서 어트리뷰트 인스펙터에 없는 속성을 코드로 간단하게 설정해줄 수 있다는 것에 충격... 스토리보드 사용하게 되면 자주 써먹어야겠다. 해당 코드들을 원래 override func viewDidLoad()에 쓰는 것처럼 이것도 런타임에 실행되는거라 스토리보에서는 바로 적용되지 않고 실행해야 적용됨.
- 추가적으로 asset 파일이 두개 이상 생성될 수 있는 것도 처음 알았다.

---

### 06. 19
- [`.offset`, `.element`](/posts/swift-enumerated/): `enumerated()`의 결과를 튜플이 아닌 개별적으로 접근 가능하게 해 준다. 클로저에서도 해당 키워드를 붙여 사용 가능
- [iOS 주특기 입문 강의 (2)](/posts/ios-basic-lecture-2/): Xcode 빌드 관련한 내용을 배웠음.Appdelegate Scenedelegate, 컴파일과 빌드 차이 등을 포함,  가장 배우고 싶었던 디버깅을 배웠다!! swift에서 디버깅하는 방법 1. print 2. Oslog 3. breakpoint 4. lldb

---

### 06. 18
- [iOS 주특기 입문 강의 (1)](/posts/ios-basic-lecture-1/) - Xcode 툴을 쓰는 방법을 배웠다. UIKit을 야매로 만질 때 몰랐던 새로운 기능들을 많이 배웠는데, 잘 익혀서 적재적소에 써먹고 싶다는 생각을 했다.

---

### 06. 17
- [앱개발 심화 과제: 야구게임 만들기](/posts/swift-advanced-assignment/) - func와 주석을 쓰면서 코드를 짜자 / 폴더링, 파일 나누기, 아키텍처 등이 궁금하다...


---

### 06. 13
- [inout 키워드](/posts/swift-inout-parameter/) : 기존에 let형이던 함수 인자를 변수처럼 활용 가능하게 함
- [Swift 문법 심화 강의 정리 (3)](/posts/swift-advanced-syntax-3/) : 예외처리, ARC와 메모리 누수, 비동기와 네트워킹


---

### 06. 12
- [Swift Dictionary 초기화 방법 여러가지](/posts/swift-dictionary-initializer/) : `Dictionary(UniqueKeysWithValues: (key, value))` 이런식으로 쓸 수 있다.
- [Swift 문법 심화 강의 정리 (2)](/posts/swift-advanced-syntax-2-equatable/): 고차함수 / 클로저 / 제네릭 + Equatable 프로토콜에 관한 고찰

---

### 06. 11
- [Swift 문법 심화 강의 정리 (1)](/posts/swift-advanced-syntax-1/): 프로퍼티 옵저버 / 타입 캐스팅 / 접근 제한자

---

### 06. 10
- UIkit No-Storyboard: [코드로만 화면 구성해보기 - 계산기 UI 그리기](/posts/uikit-ui-without-storyboard/) (나름 클래스를 활용해 봄)

---

### 06. 07
- [문자열 탐색 메서드 5개](/posts/programmers-babbling-2-string-search/)
- [replacingOccurrences(of: with:)](/posts/programmers-babbling-2-replacingoccurrences/)
- 메서드가 파도파도 많고 안쓰는건 금방 잊어버려서... 적어도 뭐가 있는지 있었는지라도 잘 알고 기억해둬야겠다고 생각했다.

---

### 06. 05
- [과제: 객체지향 활용한 계산기 만들어보기](/posts/swift-oop-abstract-class-protocol/)
방법 1) 임의의 추상화 클래스 생성 (상속)
방법 2) 프로토콜 생성
해보는김에 클래스 상속 방법과 프로토콜 적용방법 공부

---

### 06. 03
- 이제 Swift에서도 시간복잡도를 고려한 코드를 짜자
- [프로그래머스 - 덧칠하기](/posts/programmers-painting/)

---

### 05. 30
- [예외 처리](/posts/swift-error-handling-practice/): Error 열거형 정의, throw 함수 정의, do-try-catch문 검사

---

### 05. 29
- [git branch 사용, pull request, merge](/posts/mini-project-2-git-branch-merge/) 처음으로 해 봤다.


---

### 05. 28
- 스토리보드 협업은 스토리보드를 쪼개서 하는게 안정적이다
- 다른 팀원분이 컬렉션뷰 프로토콜로 스토리보드를 불러오는 기능을 구현해 주셔서 [Storyboard Reference](/posts/mini-project-1-storyboard-reference/)를 이번 프로젝트에 써보진 않았지만, 처음 안 개념이라 남겨놓기로.


---

### 05. 27
- [git 특강 세선](/posts/git-lecture-session/)

---

### 05. 22
- [NotificationCenter, Notification의 구조, 흐름, 예시](/posts/ios-notificationcenter/)

---

### 05. 21
- 마구잡이로 앱을 때려만들다보니 UITableView와 UICollectionView의 차이도 구분 안 하고 쓰고 있었다. [UITableView vs UIColletionView](/posts/uicollectionview-vs-uitableview/)
- UITableView는 하나의 row, 깔끔한 레이아웃 / UICollectionView는 Grid와 가로/세로스크롤 쉬운 변경, UICollectionViewDelegateFlowLayout Protocol 사용

---

### 05. 20
- [옵셔널 바인딩 if let / guard let else 헷갈려서 다시 정리](/posts/swift-optional-binding/)
- [enumerated() 손에 안익어서 다시 정리](/posts/swift-enumerated/) - 확실히 정리를 한번 하니까 이후에 더 빨리 생각나고 손에 잘 붙는 것 같다.
