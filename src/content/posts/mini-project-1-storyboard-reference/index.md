---
title: "[내배캠] 미니프로젝트 1 - Storyboard 쪼개기 (storyboard reference)"
published: 2024-05-28T09:22:39.727Z
description: "Storyboard Reference 사용법"
image: "./c3cc3c5a7829.webp"
tags: ["swift","내배캠","프로젝트"]
category: ["note","부트캠프"]
series: "부트캠프"
source: "https://velog.io/@palrang22/Swift"
lineBreaks: true
draft: false
---
드디어 팀원들이랑 하는 첫 프로젝트!!!
이거 하려고 부트캠프 했다.
자기소개 앱을 만들어야 함.
storyboard 상에서 협업하는게 가능한가 했는데, 실제로 하나의 스토리보드를 다같이 건드리면 1px만으로도 컨플릭트가 난다고 해서 스토리보드를 쪼개기로 했다.

방법을 알아보다 알게 된 Storyboard Reference에 대해 작성해보고자 한다.

---

### 1. 스토리보드 및 뷰컨트롤러 생성
👇🏻 스토리보드를 쪼갠 사진
![](./22f860610168.webp)

Main Storyboard는 진입점 및 메인페이지로 활용하도록 놔두고, 각자 작업할 스토리보드와 이에 대응하는 컨트롤러를 하나씩 생성했다.

### 2. Class 대응 및 Storyboard ID 설정
![](./1a91d67b4a1e.webp)

각 스토리보드의 Class를 UIVIewController에 대응하게 설정해주고, Storyboard ID도 설정해준다.


### 3. Main.storyboard에 Storyboard Reference 컴포넌트 추가

일단 초기 레이아웃을 짜기 위해, 버튼을 누르면 각 스토리보드로 이동하게 만들었다.

👇🏻 초기 레이아웃
![](./3719409994f4.webp)

이를 위해, Storyboard Reference도 대응하는 스토리보드와 참조 ID를 설정해야 한다.

👇🏻 참조 아이디 설정
![](./d3256ceaf172.webp)


---

실행 후 버튼을 누르면 각 화면으로 잘 이동하는 것을 볼 수 있다.

이후 레이아웃 정비를 위해 Storyboard Reference를 쓰지 않고, 다른 팀원분이 컬렉션뷰 프로토콜을 사용해 화면으로 바로 이동하게 해주셨다!!!
