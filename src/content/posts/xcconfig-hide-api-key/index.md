---
title: "[Swift/iOS] .xcconfig 활용하여 api key 숨기기"
published: 2024-07-17T00:46:08.978Z
description: "api key를 숨겨보자"
image: "./67b890fa22e0.webp"
tags: ["git","iOS","swift"]
category: ["iOS","Swift"]
series: "iOS/Swift"
source: "https://velog.io/@palrang22/SwiftiOS-.xcconfig-활용하여-api-key-숨기기"
lineBreaks: true
draft: false
---
![](./c80205706736.webp)

저번 강의 이후 어김없이 날아온 경고 메일
이제는 무시하지 말고 .xcconfig을 활용하여 api key를 숨겨보자.

---

### 1. Configuration Settings File 생성

![](./67b890fa22e0.webp)

### 2. API KEY를 다음과 같이 작성

![](./f458d3822a75.webp)

**뒤에 키를 쓸 때 ""으로 묶지 않아야 함!**
참고로 저 형식(WEATHER_API)은 공식문서에도 저렇게 되어 있다.

### 3. PROJECT -> Info -> Configurations 에서 1번에서 생성한 config 파일을 설정

![](./0d00b71c221c.webp)

### 4. Info.plist에서 api key를 참조시켜줌

![](./8b82cee6aad0.webp)


### 5. 원래 코드에서는 다음과 같이 사용

  ```swift
  Bundle.main.infoDictionary?["WEATHER_API"] as? String
  ```

### 6. gitignore에 .xcconfig 형식 파일 올리기

  ```
  *.xcconfig
  ```
  을 추가하면 된다. 모든 .xcconfig 형식의 파일을 무시한다는 뜻.
