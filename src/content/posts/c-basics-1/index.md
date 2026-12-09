---
title: "[C] 기초"
published: 2023-09-04T08:55:51.031Z
description: "c언어 기초공부 - 기본구조, 자료형, 메모리"
image: "./21b510db1dba.webp"
tags: ["C","정보처리기사"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/C-기초"
lineBreaks: true
draft: false
---
### C 구조 기초

```c
#include <stdio.h>

int main(void)
{
    printf("hello, world! \n");
    return 0;
}
```

- #include &lt;stdio.h>
: include는 '전처리기'. 컴파일러에게 stdio.h 파일을 참조하라고 지시하는 것. python의 import와 비슷한게 아닐까??
-   stido.h
: 표준 출력 라이브러리 (운영체제별 표준)
- main
: 프로그램의 시작을 나타내기 위해 반드시 사용해야 함. 없으면 시작이 어딘지 모르고, 두 개 이상 있으면 어디서 시작하는지 판단할 수 없어 링크시 오류남. {}을 사용해 영역 표현.
- void
: '아직 정해지지 않음' 또는 '없음'을 뜻하는 '예약어'. int가 void로 바뀌면 결과 형식이 정해지지 않았다는 의미.

<br>

### 자료형의 의의

자료형을 선언한다는 것 -> 메모리를 할당받는다는 것
표현하고자 하는 대상에 따라 알맞은 메모리를 할당받으면 됨. 즉, 알맞은 자료형을 선택하여 선언하면 됨.

> ex)
나이: 음수가 없고 255살 이내로 표현 가능 -> unsigned char (부호 없는 8비트)안에서 표현 가능
기온: 보통 -128도~127도 사이로 표현 가능 -> signed char (부호 있는 8비트) 안에서 표현 가능

정수표현

- char: 8비트
- short (short int): 16비트
- long (long int 또는 int): 32비트

실수표현
- float: 32비트 부동소수점 표현 (소수점 이하 6자리)
- double: 64비트 부동소수점 표현 (소수점 이하 14자리)

<br>

### 변수의 의의

1. 프로그램이 지속되는동안 계속해서 바뀌는 값
2. 데이터의 저장 공간(메모리)

위의 자료형의 의의 이해하니까 2번이 이해됨.

```c
int num;
int num1, num2, num3;
```
자료형 선언 후 변수명 선언, 둘째 줄처럼 한번에 선언해도 됨.

### 변수의 초기화

변수를 선언하면서 메모리를 깨끗하게 만들거나 사용하고 싶은 값을 저장함.

```c
int value;

int value = 0;
char name = 'a';
```

두세번째 줄과 같이 초기화 할 수 있음.


Swift 할 때 init 개념을 완벽히 이해하지 못했는데 이제야 이해가 됨.
