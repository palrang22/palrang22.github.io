---
title: "[c] 기초 - 8"
published: 2023-09-14T08:07:47.262Z
description: "배열, 문자열"
image: "./185d4b410bc8.webp"
tags: ["C","정보처리기사"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/c-기초-8"
lineBreaks: true
draft: false
---
## 배열

### 배열의 선언

```c
short student[20];
```
위와 같이 자료형, 배열 이름, 배열 갯수 로 선언할 수 있다.

값을  대입하려면
```c
student[1] = 13;
```
과 같이 직접 대입하면 됨.

#### for문을 이용해 여러 배열 자리에 일괄적으로 값 대입 가능.

```c
short student[20], i;
for (i = 0 ; i < 5 ; i++) student[i] = 5;
```
실행시 student 배열의 0번부터 4번에 값 5가 대입됨.


### 배열의 초기화

배열을 초기화하지 않고 값을 불러오면 이상한 숫자를 가져오는 오류가 남.
따라서 사용시 초기화하고 써야 함.

```c
short student[20], i;
for (i = 0 ; i < 20 ; i++) student[i] = 0;

student[0] = 10
printf("%d, %d", student[0], student[17]);

/* >> 10, 0 */
```

#### 0으로 쉽게 초기화하는 방법
```c
#include <stdio.h>

void main(){
    short student[20] = {0,};

    student[0] = 15;

    printf("%d, %d", student[0], student[15]);
}
```
위와 같이 반복문 대신 {0,} 쉼표를 사용해 모든 배열을 0으로 초기화할 수 있음.

❗️ 주의사항
```c
short data[5] = {3,};
```

위와 같이 코드를 작성했을 때, data = {3,3,3,3,3} 이 아니라 data = {3,0,0,0,0}이다.

따라서 0이 아닌 다른값으로 초기화하려면 반복문 사용하는 것이 좋음.

---

## 문자열

문자열 배열 선언하려면 배열 맨 끝에 NULL의 0을 추가로 입력해서 컴파일러에게 '이 배열은 문자열이다' 라는 것을 알려줘야 함.

다음과 같이 문자열 배열을 선언할 수 있음.
```c
char data[6] = {'h', 'a', 'p', 'p', 'y', 0};
char data[6] = "happy";
```
두번째 줄과 같이 선언해도 첫번째와 같은 배열을 만듦
참고로 문자가 아닌 문자열 이므로 ' '가 아닌 " " 을 써야 함.

긴 문자열은 그냥 다음과 같이 선언해도 됨.
```c
char ment[] = "C programming~"
```
공백 ' ', 특수기호 '~', 마지막 0 을 포함한 배열이 자동으로 완성됨.

### ❗️ 문자열 다루는 C 내장함수
string.h 파일에 문자열 다루는 내장함수들의 원형이 포함되어 있다.
전처리기로 선언하여 사용하면 됨

- 문자열 길이 구하는 내장함수 strlen
```c
#include <stdio.h>
#include <string.h>

void main(){
    int data_length;
    char data[10] = "happy";

    data_length = strlen(data);

    printf("%d\n", data_length);
}

/* >> 5 */
```
위와 같이 strlen은 NULL 0을 빼고 길이를 반환함.


- 문자열 복사하고 추가하는 내장함수 strcpy, strcat
```c
#include <stdio.h>
#include <string.h>

void main(){
    char data[10] = "abc";
    char result[16];

    strcpy(result, data); /*data에 저장된 값을 result로 복사*/
    strcat(result, "def"); /*result 뒤에 문자열 "def"를 덧붙임*/

    printf("%s + \"def\" = %s", data, result);
}
```
strcpy(붙여넣기할 대상, 복사 대상) 이게 순서가 좀 헷갈리는데 잘 기억하기

---

### 2차원 배열

3행 4열의 2차원 배열은 다음과 같이 선언할 수 있다.
```c
char data[3][4];
```

2차원 배열이 실제 메모리에 저장될 때는 1차원 형태로 저장된다.
즉, 2차원 배열은 컴파일할 때 모두 1차원 형태로 변환됨.
