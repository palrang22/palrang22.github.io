---
title: "Github Organization repo를 Vercel에 무료로 배포하기 (feat.우회)"
published: 2026-06-14T10:06:20.307Z
description: "Github Action과 Vercel CLI를 사용해서 Organiztion repo를 무료로 배포해보자"
image: "./3f8fada3439b.webp"
tags: ["Vercel"]
category: ["개발도구","Git·GitHub"]
series: "note"
source: "https://velog.io/@palrang22/Github-Organization-repo를-Vercel에-무료로-배포하기-feat.우회"
lineBreaks: true
draft: false
---
## 문제 상황

Vercel에 프로젝트를 생성하고 Organization 레포 링크를 연결했더니, 예상과 다르게 동작했다. 내 개인 계정에 clone 레포가 생기고, Vercel이 그 복제본을 배포 target으로 잡고 있었던 것이다.

![](./a111f141d328.webp)

⬆️ 이렇게 Organization Repo Link를 넣으면 Cloning from Github라고 뜨면서, 내 개인 Github에 새로운 Project를 생성한다.

![](./d2dece93e1cb.webp)

⬆️ 개인 레포에 clone된 모습


원인을 찾아보니, GitHub Organization 레포를 Vercel에 직접 연동하는 기능은 Pro 요금제로 유료였다. 무료로는 Organization 레포를 배포 대상으로 연결할 수 없어서, Vercel이 우회적으로 개인 복제본을 만들어 연결한 것이었다.


## 우회 방향
우회 방법이 두 가지가 있었는데:

1. 새로 생긴 개인 레포를 배포 대상으로 두고, GitHub Actions로 Organization의 main에 push될 때마다 개인 레포에 자동 반영되게 하기. (원본 → 개인 레포 동기화 → Vercel 배포)

2. GitHub Actions가 Organization 레포 안에서 직접 빌드하고, Vercel CLI로 빌드 결과물만 Vercel에 올리기. (원본에서 빌드 → 결과물만 업로드)


방법 1은 레포를 두 개 동기화해야 해서 관리 포인트가 늘어난다. 방법 2는 원본 레포 하나에서 빌드부터 배포까지 끝나 더 간편해 보여서, 방법 2로 진행했다.

### 우회 원리
 방법 2는 Git 연결 없이 빌드된 결과물만 CLI로 업로드하기 때문에, Vercel 입장에서는 이게 Organization을 통해 들어온 것인지 알 수가 없다. 그래서 무료로 배포가 가능해진다.
 
 ![](./7a7647c25d16.webp)
 
⬆️ 실제로 배포 후 Vercel 대시보드를 보면 "Connect Git Repository" 버튼이 떠 있는데, 이는 Git 레포로 연결된 상태가 아니라는 뜻이다.


## 배포 워크플로우

Claude Code로 생성한 `deploy-vercel.yml`은 아래와 같다.

GitHub Actions 실행 → 코드 체크아웃 → pnpm build → 결과물을 Vercel에 업로드 순으로 동작한다.

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
  workflow_dispatch: # 수동 실행 허용
concurrency:
  group: deploy-vercel
  cancel-in-progress: true
jobs:
  deploy:
    runs-on: ubuntu-latest
    env:
      VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
      VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: pnpm
      - name: Install Vercel CLI
        run: npm install -g vercel@latest
      - name: Pull Vercel project settings (production)
        run: vercel pull --yes --environment=production --token="$VERCEL_TOKEN"
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
      - name: Build
        run: vercel build --prod --token="$VERCEL_TOKEN"
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
      - name: Deploy (production)
        run: vercel deploy --prebuilt --prod --token="$VERCEL_TOKEN"
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

* 우리 레포는 `pnpm-lock.yaml`을 사용하기 때문에, 빌드 환경에 pnpm이 설치돼 있어야 한다.

### 환경 변수 등록

`VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, `VERCEL_TOKEN` 세 가지는 보안을 위해 코드에 직접 적지 않고 **GitHub Secrets**에 환경 변수로 등록한다.

- **Vercel Token**: Vercel 개인 설정 → Tokens에서 발급
- **ORG_ID / PROJECT_ID**: 터미널에서 확인

ORG_ID와 PROJECT_ID는 프로젝트 레포에서 아래 명령어로 확인할 수 있다.

```bash
npx vercel login   # Vercel 로그인
npx vercel link    # 현재 프로젝트를 Vercel에 연결
```

이렇게 하면 `.vercel/project.json` 파일이 새로 생기고, 그 안에서 `orgId`와 `projectId`를 확인할 수 있다. 이 두 값과 발급받은 토큰을 GitHub Secrets에 넣으면 배포 준비가 끝난다.

## 완료!

이제 main으로 push 하면?

![](./db4bf34db18b.webp)

github action이 돌면서, vercel로 deploy 된 것을 확인할 수 있다.
