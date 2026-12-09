---
title: "[github] PR review bot 만들기 (feat. MCP)"
published: 2026-02-15T03:18:06.018Z
description: "내 코드에 토를 달아줘"
image: "./ada8ecb7ecab.webp"
tags: ["MCP","git","github","github actions"]
category: ["AI","MCP"]
series: "note"
source: "https://velog.io/@palrang22/github-pr-review-bot-만들기"
lineBreaks: true
draft: false
---
mcp를 냅다 사용해보고 싶어서, 뭘 만들어보면 좋을까 고민하다가 PR 리뷰 봇을 만들어보기로 결정했다.

항상 코드리뷰 라는 것에 대한 갈망 (두려움+궁금증) 이 있었기 때문인데...
마침 mcp를 활용하기에도 적절하다고 생각했기 때문이다.

기존의 Github Actions에 API 조합이면 단순히 PR diff만 분석이 되는데,
MCP를 활용하면 diff 외에도 관련 파일이나 비슷한 코드를 조회해서 맥락에 맞는 분석이 될 것이다.

---

> 레포지토리 링크: **[palrang22/PRReviewer](https://github.com/palrang22/PRReviewer)** ✨

## 구현 과정

### 1. 프로젝트 구조

```
PRReviewer/
├── action.yml              # GitHub Action 정의
├── reviewer/
│   └── code_reviewer.py    # 메인 리뷰 로직
└── README.md
```

### 2. GitHub MCP 서버 연결

GitHub는 공식 **원격 MCP 서버**(`https://api.githubcopilot.com/mcp/`)를 호스팅한다.
직접 MCP 서버를 띄울 필요 없이, Anthropic Messages API의 **MCP connector**로 여기에 바로 붙을 수 있다.

```python
response = self.claude.beta.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=20000,
    system=system_prompt,
    messages=messages,
    mcp_servers=[                      # ← GitHub 공식 원격 MCP 서버
        {
            "type": "url",
            "url": "https://api.githubcopilot.com/mcp/",
            "name": "github",
            "authorization_token": self.github_token,
        }
    ],
    tools=[{"type": "mcp_toolset", "mcp_server_name": "github"}],
    betas=["mcp-client-2025-11-20"],   # MCP connector 베타 헤더
)
```

PR 조회 · 파일 읽기 · 코드 검색 · 코멘트 게시 도구 등을 Claude가 알아서 골라서 쓴다.

### 3. 리뷰어 로직

핵심은 도구 실행을 Anthropic이 서버 사이드에서 GitHub MCP 서버에 직접 수행한다는 점이다.
덕분에 내가 도구 호출을 받아서 실행하고 결과를 되돌려주는 디스패치 코드가 아예 필요 없다.

```python
class CodeReviewer:
    def review_pull_request(self, repo, pr_number):
        # MCP connector 한 번 호출이면 끝.
        # Claude가 GitHub MCP 도구로 PR을 분석하고, 리뷰 코멘트까지 직접 게시한다.
        #   - get_pull_request   (PR diff)
        #   - get_file_contents  (관련 파일 탐색)
        #   - search_code        (패턴 검색)
        #   - add_issue_comment  (리뷰 게시)
        response = self._run(system_prompt, messages)
```

서버 사이드 도구 반복이 한도에 닿는 경우(pause_turn)만 이어서 재요청해주면 된다.

### 4. GitHub Action 설정

`action.yml`을 생성하고 GitHub Actions 설정을 추가한다.

```yaml
name: 'PR Reviewer'
description: 'AI-powered PR review using Claude + GitHub MCP'

inputs:
  anthropic-key:
    description: 'Anthropic API Key'
    required: true

runs:
  using: 'composite'
  steps:
    - run: python ${{ github.action_path }}/reviewer/code_reviewer.py
```

---

## 사용 방법

### 1. 워크플로우 추가

프로젝트에 `.github/workflows/pr-review.yml` 생성:

```yaml
name: AI Code Review

on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
    steps:
      - uses: actions/checkout@v3
      - uses: palrang22/PRReviewer@v2
        with:
          anthropic-key: ${{ secrets.ANTHROPIC_API_KEY }}
```

### 2. API 키 설정

Settings → Secrets → `ANTHROPIC_API_KEY` 추가

### 3. 완료!

이제 PR을 올리면 자동으로 AI 리뷰가 달린다 🌟

---

## 실제 리뷰 예시

![](./ada8ecb7ecab.webp)

위와 같이 github-actions 봇이 리뷰를 달아준다.

---

## 참고) tool-use

MCP connector 말고, Anthropic Tool Use(함수 호출) 로 도구를 직접 정의해서 붙이는 방법도 있다.
원격 MCP 서버 없이 내가 만든 함수를 그대로 붙이고 싶을 때 쓰면 된다.

도구를 Anthropic Tool Use 포맷으로 정의하고,

```python
def _register_tools(self):
    return [
        {
            "name": "get_pull_request",
            "description": "PR 정보와 변경된 파일 diff 조회",
            "input_schema": {
                "type": "object",
                "properties": {
                    "repo": {"type": "string"},
                    "pr_number": {"type": "integer"},
                },
                "required": ["repo", "pr_number"],
            },
        },
        # get_file_content, search_code ...
    ]
```

`tools`로 넘긴 뒤, Claude가 `tool_use`를 요청하면 내가 직접 받아서 실행하고 결과를 되돌려주는 루프를 짜야 한다.

```python
while True:
    response = self.claude.messages.create(
        model="claude-sonnet-4-5",
        tools=tools,
        messages=messages,
    )
    if response.stop_reason == "tool_use":
        for block in response.content:
            if block.type == "tool_use":
                # block.name 보고 if/elif로 직접 실행
                result = run_tool(block.name, block.input)
                # 결과를 tool_result로 messages에 append
        continue
    elif response.stop_reason == "end_turn":
        break
```

> 💡 이 방식에선 코멘트 게시 같은 동작은 일부러 도구에서 빼두는 게 유용하다.
> 도구로 노출하면 AI가 작업을 너무 빨리 끝내거나 / 코멘트를 여러 개로 쪼개 달거나 / 안 다는 경우가 생긴다.
> 그래서 게시는 도구가 아니라 분석이 끝난 뒤 코드가 마지막에 한 번만 호출하게 만들면 깔끔하다.

MCP connector는 이 도구 정의 + 디스패치 루프를 직접 짤 필요가 없고(서버 사이드에서 처리),
tool-use는 원격 서버 없이 내 함수를 그대로 붙일 수 있다는 차이가 있다.
