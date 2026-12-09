---
title: "[TIL] 2024.04"
published: 2024-04-01T07:53:04.275Z
description: "2024.04"
tags: ["TIL"]
category: ["note","TIL"]
series: "TIL"
source: "https://velog.io/@palrang22/TIL-2024.04"
lineBreaks: true
draft: false
---
### 04. 22
[프로그래머스 - 이상한 문자 만들기](/posts/programmers-weird-string/)

- 문제 풀때 직면하는 여러 예외상황에 대한 고찰
- split(separator:)은 separator 사이의 공백을 무시하지만, components(separatedby:)는 공백이 있으면 유지함

---

### 04. 19
[프로그래머스 - 3진법 뒤집기](/posts/programmers-ternary-flip/)

- String(n, radix:) / Int(n, radix:)를 사용해 쉽게 진법 처리를 할 수 있다

---

### 04. 17
[프로그래머스 - 행렬의 덧셈]()
- zip()의 활용

---

### 04. 16
- [Swift에서 중괄호 '{}' 의 사용](/posts/swift-curly-braces/)

---

### 04. 15
[프로그래머스 - 문자열 다루기](https://velog.io/@palrang22/Swift-allSatisfy)
- allSatisfy{조건} : True, False 반환

---

### 04.09
[프로그래머스 - 가운데 글자 가져오기](/posts/programmers-middle-character/)
- 문자열 인덱싱 방법
- String.index 및 offset 사용
- Array로 변환

---

### 04. 08
[프로그래머스 - 핸드폰 번호 가리기](/posts/programmers-hide-phone-number/)
- prefix, suffix 메서드
- String(repeating\:count:)
- Array(repeating\:count:)

---

### 04. 05
[프로그래머스 - 나누어 떨어지는 숫자 배열: filter](/posts/programmers-divisible-array-filter/)
- filter: 클로저를 이용해 컬렉션의 요소를 검사하여 true false 반환, true만 다른 컬렉션으로 반환하는 고차함수

---

### 04. 03
- joined() 메서드: 배열의 값을 하나로 연결해줌 
- joined() 사용 없이 String()으로 묶어도 되지만, 이는 안의 요소들이 'character'여야만 가능.


---


### 04. 02

[프로그래머스 - 문자열을 정수로 변환 : Swift의 옵셔널 처리 복습](/posts/programmers-string-to-int/)
- 옵셔널 / ? / if let / guard let / ! / ?? 등에 대한 복습


---

### 04. 01
[iOS - TableView와 NavigationView 구현](/posts/ios-tableview-navigationview/)
- 딕셔너리 선언/초기화: let mydict: [String\:String] = []
- TableView, TableViewCell 추가 가능. (추후 이미지, Label 등도 추가 가능) TableView 사용시, UITableViewDelegate, UITableViewDataSource 프로토콜 채택, Delegate는 위임하다는 뜻으로, 테이블 뷰의 시각적인 부분 수정, 행의 선택 관리, 액세서리 뷰 지원, 개별 행 편집을 도와줌. 두 개의 필수(required) 메소드가 있음(셀 요청, 행 개수)
- NavigationView를 통해 화면 이동할 수 있음. 화면 이동시 원하는 효과 (Action Segue - iOS에서는 Show, Modal 둘중1) 선택 가능, control 과 함께 끌어당기면 화면 이동 가능 (화살표 생김). cmd shift L 해서 Navigation Controller 또는 우하단 Embed in ViewController -> Navigation Controller 선택해서 initial, 화면이동구성 가능
