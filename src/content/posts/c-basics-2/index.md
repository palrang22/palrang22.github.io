---
title: "[C] 기초 - 2"
published: 2023-09-05T08:31:36.546Z
description: "함수 구성과 주의사항"
image: "./347bc81b56db.webp"
tags: ["C","정보처리기사"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/C-기초-2"
lineBreaks: true
draft: false
---
### 함수

```c
# include <stdio.h>

int Sum(int value1, int value2)
{
	int result = value1 + value2;
	return result;
}

void main()
{
    int s;
    s = Sum(2, 3);
    printf("덧셈의 결과는 %d \n",s);
}
```
매개변수가 Int 2개고 반환형식이 Int인 Sum 함수 생성,
return result로 값 리턴후 main함수로 전달, 출력

함수 구조는 익숙해서 짚고 갈 포인트들 확인

**❗️모든 함수는 프로그램 시작 함수인 main함수보다 먼저 작성해야 함.
❗️ void 형식으로 지정한 함수의 return 뒤에 반환값을 적으면 오류 발생
❗️ return으로 종결한 함수 뒤 코드는 실행되지 않음
❗️ 함수 이름은 대소문자 구분, 숫자로 시작 X**

여담으로 코드 한줄마다 세미콜론 붙이는거 너무 안익숙하다.

<br>

### 함수 원형

위에서 모든 함수는 main보다 전에 작성해야 한다고 했지만, 순환하여 호출해야 하는 경우 다음과 같이 함수의 원형을 위에 적어주면 된다.

```c
# include <stdio.h>

int Sum(int value1, int value2);

void main()
{
    int s;
    s = Sum(2, 3);
    printf("이래도 덧셈의 결과는 %d 입니다. \n", s);
}

int Sum(int value1, int value2)
{
    int result = value1 + value2;
    return result;
}
```
