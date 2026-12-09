---
title: "mcp에 대해 알아보자"
published: 2026-02-08T16:21:33.329Z
description: "모짜렐라 치즈 피자 아닌가요?"
image: "./9e18ce992edd.webp"
tags: ["AI","MCP","git","github","github actions"]
category: ["AI","MCP"]
series: "note"
source: "https://velog.io/@palrang22/mcp-알아보기"
lineBreaks: true
draft: false
---
## 서론
AI 개발 도구들이 빠르게 발전하면서, 취준생 입장에서 이걸 어떻게 써먹어야 하고 적응해 나가야 할지 정말 많이 고민하게 된다.

지난 시즌에 배민 컨퍼런스 다녀오면서 AI랑 MCP 얘기를 많이 듣기도 했고 책도 받아왔는데, 읽어보니까 한번 직접 사용해보면 좋을 것 같았다. 

그래서 우선 **MCP(Model Context Protocol)**가 뭔지 간단하게 알아보도록 하겠당

---

## MCP(Model Context Protocol) 란?
Anthropic이 제안한 오픈소스 프로토콜로, AI 애플리케이션이 외부 시스템과 상호작용하는 방식을 표준화한 것이다. 
현재는 오픈 스탠다드로 운영되며 Claude뿐만 아니라 다양한 AI 애플리케이션과 IDE에서 채택되고 있다.

![](./334437a78621.webp)

USB-C 이전에는 기기마다 다른 케이블이 필요했던 것처럼,
MCP 이전에는 아래 그림과 같이 각 시스템(GitHub, DB, Slack)마다 커스텀 코드 작성이 필요했다.

![](./a05a4679f6bf.webp)

**MCP**는 하나의 표준(protocol)으로서, 모든 연결을 통일해준다.


## MCP의 관심사

MCP는 **"컨텍스트 교환(Context Exchange)"**에만 집중한다.
 
**MCP가 관여하는 것:**
✅ AI ↔ 외부 시스템 간 데이터 주고받는 방식
✅ 도구 호출 형식
✅ 실시간 통신 프로토콜

**MCP가 관여하지 않는 것:**
❌ AI가 받은 데이터를 어떻게 처리하는지
❌ LLM이 어떻게 추론하는지
❌ 응답을 어떻게 생성하는지


## 기존 API 방식과 다른 점은?

MCP의 가장 큰 특징은 **동적 발견 (Dynamic Discovery)** 인 것 같다.
AI가 사용할 수 있는 tool을 지정해두고, 그 사용은 AI가 알아서 하도록 하는 것이다.

#### 전통 API 방식:
```python
class GitHubClient:
    def get_pull_request(self, repo, pr_num):
        # GitHub API 문서 보고 직접 구현
        return requests.get(f"https://api.github.com/repos/{repo}/pulls/{pr_num}")
    
    def list_issues(self, repo):
        # 새 기능 추가할 때마다 코드 수정
        return requests.get(f"https://api.github.com/repos/{repo}/issues")
```

- 개발자가 API 문서를 보고 직접 구현
- 호출할 API를 미리 알고 있어야 함
- 서버에 기능이 추가되면 클라이언트 코드 수정 필요

👉🏻 즉, 개발자가 모든 연결을 직접 설계한다.

#### MCP 방식:
```python
client.call_tool("tools/list")  # 서버에게 "뭐 할 수 있어?" 물어봄

# 응답:
{
  "tools": [
    {"name": "get_pull_request", "description": "..."},
    {"name": "list_issues", "description": "..."},
    {"name": "search_code", "description": "..."}  # 서버가 새로 추가한 기능!
  ]
}

# AI가 목록 보고 스스로 판단해서 호출
client.call_tool("get_pull_request", {"repo": "...", "pr_num": 32})
```

- AI가 사용할 수 있는 도구 목록을 런타임에 조회
- AI가 상황에 맞게 도구를 선택해서 호출
- 서버에 기능이 추가되면 자동으로 인식 가능

> 핵심은 MCP를 사용하게 되면, 개발자가 어떤 API를 호출할지 정하는 구조에서 **AI가 스스로 어떤 도구를 사용할지 판단하는 구조**로 변하게 된다는 것

### MCP 사용의 이점
1. **서버 업데이트 시 클라이언트 코드 수정 불필요**
	서버가 새 도구 추가 → 클라이언트가 자동 인식
2. **AI가 런타임에 최적 도구 선택**
	상황에 따라 다른 도구 조합 사용 가능
3. **확장성**
	수백 개 도구를 제공해도 클라이언트 코드 변경 없음

## MCP Architecture
MCP는 다음과 같이 3계층으로 이루어진다.

![](./ab968186fb55.webp)

### 1) Host
```
[계층 1] MCP Host (사용자 인터페이스)
         │
         ├─ UX/UI 관리
         ├─ 사용자 입력 처리
         └─ 여러 Client 조율
```
사용자와 직접 상호작용하는 앱이 여기에 속한다. ex) Claude Desktop, Cursor 등

### 2) Client
```         
[계층 2] MCP Client (프로토콜 구현체)
         │
         ├─ JSON-RPC 메시지 변환
         ├─ Transport 관리
         └─ 1:1 Server 연결
```
MCP를 실제로 구현하는 부분이다.
features: Elicitation, Roots, Sampling

### 3) Server
```
[계층 3] MCP Server (컨텍스트 제공자)
         │
         ├─ Tools 구현
         ├─ Resources 노출
         └─ 실제 데이터 소스 접근
```
#### Features:

- Tools: AI가 직접 실행할 수 있는 기능 `ex) PR 조회, 이슈 생성, 파일 수정 ...`
- Resources: 읽기 전용 컨텍스트 `ex) 파일 내용, 설정 값, 문서 데이터 ...`
- Prompts: 사용자가 직접 실행하는 명령


## MCP 설계 철학

### 제어 주체의 명확한 분리
AI에게 자율성을 주되, 위험한 작업은 사람의 확인을 거치도록 설계되어 있다.
이런 구조 덕분에 AI 자동화는 가능하고, 통제가 유지된다.

```
[AI 자율성] ←─────────────────────────→ [인간 제어]

Tools            Resources        Prompts
(Model 제어)      (App 제어)        (User 제어)

AI가 결정         앱이 결정         사용자가 결정
↓                 ↓                 ↓
즉시 실행         컨텍스트 제공      명시적 호출
위험 가능         안전              완전 안전
```

**이 분리가 중요한 이유:**
1. AI가 모든 걸 제어하면? → 위험 (예: 중요 파일 삭제)
2. 사람이 모든 걸 제어하면? → 비효율 (AI의 의미 없음)
3. 균형 잡힌 설계 → 각 Primitive의 특성에 맞게 제어 주체 분리

---

다음 포스팅에서는 직접 mcp를 사용해보도록 하겠다!


> **참고자료**
- https://modelcontextprotocol.io/docs/
- https://norahsakal.com/blog/mcp-vs-api-model-context-protocol-explained/
