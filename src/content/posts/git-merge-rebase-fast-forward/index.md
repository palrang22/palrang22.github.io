---
title: "[Git] merge, rebase, fast forward"
published: 2024-08-14T00:05:45.662Z
description: "슬슬 터미널에도 익숙해져 보도록 하자"
tags: ["git"]
category: ["개발도구","Git·GitHub"]
source: "https://velog.io/@palrang22/Swift-ttbx6b6w"
lineBreaks: true
draft: false
---
기존에는 XCode로만 commit push pull 등을 했는데, 슬슬 터미널에도 익숙해져 보도록 하자...

---

### 1. Git Merge

`merge`는 두 개의 브랜치를 하나로 합치는 작업이다. 기본적으로 `merge`는 현재 브랜치와 타겟 브랜치의 공통 조상(commit)을 찾고, 그 이후의 변경 사항들을 합쳐 새로운 커밋을 만든다. 

- **장점**: 병합 작업이 간단하며, 각 브랜치의 히스토리를 그대로 유지하면서 새로운 병합 커밋을 만든다. 히스토리에서 병합 과정이 명확하게 드러난다.
- **단점**: 히스토리가 복잡해질 수 있으며, 중복된 커밋이 발생할 수 있다.

```bash
git checkout main
git merge feature-branch
```

이 명령을 사용하면 `feature-branch`의 변경 사항이 `main` 브랜치에 병합되고, 병합 커밋이 생성된다.

---

### 2. Git Rebase

`rebase`는 한 브랜치의 커밋을 다른 브랜치의 최신 커밋 위로 재배치하는 작업이다. 결과적으로 히스토리를 더 깔끔하게 유지할 수 있으며, 마치 한 줄로 연결된 것처럼 보인다.

- **장점**: 히스토리가 깔끔하게 유지되어, 나중에 변경 사항을 추적하거나 이해하기 더 쉽다.
- **단점**: 이미 공유된 브랜치를 `rebase`하면, 다른 협업자에게 혼란을 줄 수 있으며, 충돌이 발생할 수 있다.

```bash
git checkout feature-branch
git rebase main
```

이 명령을 사용하면 `feature-branch`의 커밋들이 `main` 브랜치의 최신 커밋 위로 재배치된다. 이후에 `feature-branch`를 `main`에 병합할 때 `fast forward` 병합이 가능해진다.

---

### 3. Fast Forward

`fast forward`는 브랜치가 다른 브랜치의 자식 브랜치에 있는 경우 발생한다. 이 경우, `merge`를 하더라도 별도의 병합 커밋을 생성하지 않고, 단순히 포인터를 이동시켜 브랜치의 히스토리를 유지한다.

- **장점**: 병합 커밋이 생기지 않아 히스토리가 깔끔하게 유지된다.
- **단점**: 이전에 병합된 커밋들을 명확히 구분할 수 없다.

```bash
git checkout main
git merge --ff-only feature-branch
```

이 명령을 사용하면 `feature-branch`가 `main` 브랜치의 직계 자식인 경우, 병합 커밋 없이 단순히 `main`의 포인터를 `feature-branch`의 마지막 커밋으로 이동시킨다.

---

### 결론

- `merge`는 두 브랜치를 병합하며 병합 커밋을 생성한다.
- `rebase`는 한 브랜치의 커밋을 다른 브랜치 위로 재배치하여 히스토리를 깔끔하게 만든다.
- `fast forward`는 직계 자식 관계에서 병합 커밋 없이 브랜치를 병합할 수 있는 방법이다.
