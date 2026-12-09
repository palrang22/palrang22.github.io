---
title: "[C] 기초 - 3"
published: 2023-09-06T07:58:49.932Z
description: "printf 여러가지"
image: "./837e0e583f72.webp"
tags: ["C","정보처리기사"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/C-기초-3"
lineBreaks: true
draft: false
---
### printf

stdio.h에 포함된 표준 출력 함수중 하나.

```c
int data1 = 5;
int data2 = 3
printf("%d %d", data1, data2);
```
"" 안에 있는 키워드들에 쉼표 뒤의 데이터들이 순차적으로 들어가서 출력됨 (5 3)

> **printf 키워드**
%d : 10진수 정수
%f : 실수
%c : 문자
%s : 문자열
%u : 부호 없는 정수
%e : 실수를 지수 형태로 출력

다음과 같이 두 개 이상의 변수값 출력 가능

<br>

### 키워드에 따른 출력 특성 확인 

- %c
: 변수에 들어간 값을 아스키표에 대응하는 값으로 출력
```c
#include <stdio.h>

void main()
{
    char data = 65;
    printf("%c의 ASCII 값은 %d 입니다.", data, data);
}
/* A의 ASCII 값은 65 입니다. */
```

- %f
: 정수와 실수를 표현하는 방식이 다르다는 것을 기억, float형식으로 표현하려면 숫자 뒤에 f 를 붙여야 함.

```c
float valued = 2.1;  /* C에서는 실수형인 상수 적으면 double로 처리 */
float valuef = 2.1f; /* 이렇게 뒤에 f를 붙여줘야 float으로 인식 */
```
f를 붙이지 않으면 d로 인식하고, 8바이트 크기의 double 값이 4바이트에 저장되며 데이터 손실이 날 수 있다는 경고가 발생

<br>

### 출력 칸 수, 소수점 자리, 정렬

다음 예에서 한번에

```c
void main()
{
    double data = 3.141592;
    /* 자릿수 확인 위해 [] 사용*/
    printf("[%f] [%4f] [%8.2f] [%8.4f] [%-8.4f]", data, data, data, data, data);
}

/* [3.141592] [3.141592] [    3.14] [  3.1416] [3.1416  ] */
```

참고로 소수점 자리는 출력 범위 바로 뒷자리에서 반올림됨
