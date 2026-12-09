---
title: "[c] 기초 - 4"
published: 2023-09-06T09:14:05.355Z
description: "연산자 1"
image: "./c1490492c519.webp"
tags: ["C"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/c-기초-4"
lineBreaks: true
draft: false
---
### 산술연산자

```c
#include <stdio.h>

void main()
{
    int data1 = 7, data2 = 3;
    float data3 = 7, data4 = 3;

    int result1 = data1 + data2;
    int result2 = data1 - data2;
    int result3 = data1 / data2;
    int result4 = data1 % data2;
    int result5 = data1 * data2;
    float result6 = data3 / data4;

    printf("%d %d %d %d %d %f", result1, result2, result3, result4, result5, result6);
}

/* >> 10 4 2 1 21 2.333333 */
```

-> int로 / 를 하면 정수몫만 반환, 실수 연산이면 실수몫(소수부까지) 반환

<br>

### 증감연산자

```c
void main()
{
    /*전위형*/
    int i = 5, sum;
    sum = ++i;

    /*후위형*/
    int j = 5, sum2;
    sum2 = j++;

    printf("%d %d %d %d", sum, i, sum2, j);
}

/* >> 6 6 5 6 */
```

전위형의 경우, sum에 변수를 대입하기 전에 증감연산을 먼저 함.
후위형의 경우, sum에 변수를 먼저 대입 (sum=5) 후 증감연산 (j=6).

<br>

### 관계연산자, 논리연산자
> AND: &&
OR: ||
NOT: !

참고로 연산 결과가 참이면 1, 거짓이면 0 반환.
