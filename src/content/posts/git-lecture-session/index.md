---
title: "[git] git 특강 세션"
published: 2024-05-29T03:34:16.334Z
description: "git 특강 세션"
tags: ["git","swift"]
category: ["note","부트캠프"]
series: "부트캠프"
source: "https://velog.io/@palrang22/git-git-특강-세션"
lineBreaks: true
draft: false
---
git: 버전관리 시스템
github: git을 관리하는 웹 호스팅 서비스

git을 사용하면 어디가 변경되었는지 관리 가능 (변경이력 확인)
버전 관리와 협업에 꼭 필요한 시스템

CLI: 커맨드라인
GUI: 그래픽으로 하는 것, 우리는 xcode에서 하는 것을 배울것

## git 명령어

`git init`
`git clone`: 이미 원격으로 존재하는 프로젝트의 로컬 복사본, 협업시에는 다운로드가 아닌 git clone를 해야 한다. 파일, 커밋 및 브랜치를 모두 포함한다.

`git add`
`git commit`
`git push`
`git status`
`git branch` : 가지치기
`git merge` : 가지를 병합하는 과정
`git pull`

stage: 로컬과 원격 사이에 있는 저장소

add -> commit -> push
(add가 꼭 되어있어야 커밋이 가능)

협업하다 컨플릭트가 생기지 않게 하려면 규칙을 정하고 지키는 것이 중요

커밋을 자주 해야됨

병합시점(커밋)을 잘게잘게 쪼개기

머지를안할수록 합쳐야될게 많아지고 복잡해짐
