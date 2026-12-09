---
title: "[내배캠] 미니프로젝트2 - git branch, merge"
published: 2024-05-29T23:47:32.218Z
description: "git branch, merge"
image: "./9da585f67793.webp"
tags: ["git","내배캠","프로젝트"]
category: ["note","부트캠프"]
series: "부트캠프"
source: "https://velog.io/@palrang22/노트-협업-관리-및-미니프로젝트"
lineBreaks: true
draft: false
---
이전엔 협업을 해 본 경험이 없어서 `git`으로는 `commit`, `push` 만 썼었는데, 드디어 `branch`를 써 보고 `pull request`, `merge`를 해 볼 기회가 왔다!!!

### 1. 초기 파일 업로드
이전 게시글에 이어, 초기 파일을 우선 내 git에 repo를 새로 만들어 업로드했다.

👇🏻 Initial Commit
![](./9da585f67793.webp)

### 2. 팀원 협업자로 초대
Settings -> Access -> Collaborators에서 팀원들을 초대해 접근권한을 부여한다.
지금 어떻게 되어있었는지 기억이 안나는데... 커밋이나 푸시 할 수 있는 권한도 따로 설정해야 됐던 것 같기도 하다.

👇🏻 팀원 초대
![](./c8ab378e706c.webp)

### 3. 팀원 - Clone로 프로젝트 받기

주소로 Clone 해도 되고, 저 Open with Xcode를 해도 되는 것 같다.
이건 내가 해본 게 아니라... 나중에 하게되면 올리겠음

![](./728422ce55c6.webp)

### 4. 개인 작업 branch 각자 생성

main branch 외에 팀원당 하나씩 개인 작업 브랜치를 생성했다.

![](./c0299acb1e11.webp)

팀원들은 각자의 branch에 작업을 커밋하고 push하게 된다.

### 5. main에 pull request 보내기

![](./5f5cf8cfc474.webp)

pull request를 열고, 각자의 브랜치에서 main 브랜치와 내용을 병합한다.
별 탈이 없으면 가능하다고 뜰거고, 탈이 있다면 수정해서 다시 pr 시도하면 된다.

---

생각보단 별게 없었던 branch 만들기와 pull request
더 많은 명령어나 기능들을 배우고 싶다!
