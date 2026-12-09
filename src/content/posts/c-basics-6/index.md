---
title: "[c] 기초 - 6"
published: 2023-09-07T08:48:50.938Z
description: "반복문"
image: "./8ea0cc4e8fd8.webp"
tags: ["C","정보처리기사"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/c-기초-6"
lineBreaks: true
draft: false
---
### 반복문

반복문은 이하의 3가지 요소를  포함한다.
- 시작 조건
- 조건 변화 수식
- 종결 조건

### for 반복문
> **for 반복문의 구조**
for(시작 조건; 종결 조건; 조건 변화 수식) 명령문;

종결조건이 참이면 명령문 수행 후 조건변화수식 적용
종결조건이 거짓이면 반복을 끝내고 종료

```c
#include <stdio.h>

void main(){
    int sum = 0, num;

    for(num = 1 ; num <= 5 ; num++) {
        sum = sum + num;
    } printf("sum = %d", sum);
}
```
1부터 5까지 더하는 반복문

### for 반복문의 변형

다음과 같이 변형하여 시작 조건을 생략할 수도 있다.

```c
int sum = 0. num = 1;
for( ; num<=5 ; num++) {...}
```

반대로 다음과 같이 할 수도 있음.
```c
int sum, num;
for( sum = 0, num = 1 ; num<=5 ; num++) {...}
```

### for 무한루프

다음과 같이 조건을 모두 비워두면 항상 참으로 인식해 무한루프를 만들 수도 있다.

```c
void main(){
    int sum = 0, num = 1;

    for( ; ;) {
        sum = sum + num;
        num++;
        if(num>5) break;
    }
    
    printf("sum은 %d 입니다. \n", sum);
}
```

<br>

---

###	while 반복문

while 반복문은 '종결 조건'만 형식으로 가지고, 나머지는 프로그래머가 적절히 배치

> **while 반복문의 구조**
>
>while(종결 조건) {
	명령문 1;
    명령문 2;
}

```c
void main()
{
    int sum = 0;
    int num = 1;

    while(num<=5) {
        sum = sum + num;
        num++;
    }
    
    printf("sum은 %d 입니다. \n", sum);
}
```

### while 무한루프
while(1) 로 하면 항상 참으로 인식

```c
void main(){
    int sum = 0;
    int num = 1;

    while(1) {
        sum = sum + num;
        num++;

        if(num>5) break;
    }

    printf("sum은 %d 입니다. \n", sum);
}
```


### do ~ while 반복문

명령문 실행 전이 아닌 실행 후에 '종결 조건'을 체크한다는 점이 다름.
> **do~while 반복문 구조**
>
do 명령문; while(종결조건)
>
>do {
	명령문;
    명령문;
    } while(종결조건)
    
```c
void main() {
    int sum = 0, num = 1;

    do {
        sum = sum+num;
        num++;
    } while(num<=5);

    printf("sum은 %d 입니다. \n", sum);
}
```

---

### 실습: 함수와 반복문을 활용해 구구단 2단-9단 출력하기

```c
void calculator(int j) {
    int i = 1;
    for( ; i<10 ; i++) {
        printf("%d * %d = %d \n", j, i, j*i);
    }
}

void main(){
    int k = 2;
    while(k<10) {
        calculator(k);
        k++;
    }
}
```

### 실습: 중첩문을 사용하여 구구단 2단-9단 출력하기
```c
void calculator(){
    int i = 2, num;

    for( ; i<10 ; i++) {

        int j = 1;

        for( ; j<10 ; j++){
            num = i * j;
            printf("%d * %d = %d \n", i, j, num);
        }
    }
}

void main(){
    calculator();
} 
```

---

### break과 continue 제어문
> **제어문**
- break: 자신이 포함된 반복문을 빠져나오게 함.
- continue: 이후 명령문을 실행하지 않고 '조건 변화 수식'으로 이동 후 '종결 조건 체크'로 이동하여 정상 반복 진행
