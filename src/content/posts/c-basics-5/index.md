---
title: "[c] 기초 - 5"
published: 2023-09-07T06:50:12.387Z
description: "조건문"
image: "./40e0e8d5f85e.webp"
tags: ["C","정보처리기사"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/c-기초-5"
lineBreaks: true
draft: false
---
제어문에는 조건문과 반복문이 있다.

### if 조건문

단일명령문의 경우
```c
void main()
{
	int num = 5;
    if (num >=3) num++;
    printf("%d", num);
}
```

복합명령문의 경우 

```c
#include <stdio.h>

void main()
{
    int score = 85;
    char grade;

    if(score>=90){
        grade = 'A';
        printf("점수는 %d이고 등급은 %c입니다. \n", score, grade);
    }
    printf("작업 종료. \n");
}
```

<br>

### if~else~ 조건문
```c
void main(){
    int rain = 0;

    if(rain==0) printf("오늘은 화창한 날이네요!");
    else printf("우산을 들고 나가세요!");
}
```
if문을 두 개이상 쓰는 것보다 속도가 빨라짐.

<br>

### 삼항연산자

결과값을 반환하는 형태의 조건 수식 연산자
>결과값 = (조건) ? 참일때 : 거짓일때

```c
void main(){
    int value = 40000;
    double point;

    point = (value>=10000) ? value*0.1 : value*0.05;

    printf("%.1f", point);
}
```

중괄호 사용하는 복합문장은 적용할 수 없음. 단순한 수식인 경우 사용 가능.

<br>

### 중첩된 If문

```c
void main(){
    int year = 2023, month = 12, day = 31;

    day++;

    if(day>31){
        month++;
        day = 1;
        if(month=12){
            year++;
            month = 1;
        }
    }
    printf("오늘의 날짜는 %d년 %d월 %d일 입니다.", year, month, day);
}
```

<br>

### 중첩된 if else 문

```c
void main(){
    int score = 87;
    char grade;

    if(score>=90) grade = 'A';
    else {
        if(score>=80) grade = 'B';
        else {
            if(score>=60) grade = 'C';
            else {
                if(score<60) grade = 'F';
            }
        }
    } printf("등급은 %c 입니다.", grade);
}
```

복잡함.<br>
다음과 같이 {} 생략하여 간결하게 표현할 수 있다.
```c
void main(){
    int score = 93;
    char grade;

    if(score>=90) grade = 'A';
    else if(score>=80) grade = 'B';
    else if(score>=70) grade = 'C';
    else if(score>=60) grade = 'D';
    else grade = 'F';

    printf("시험 점수는 %d, 등급은 %c 입니다. \n", score, grade);
}
```

<br>

❗️막 써보던 와중에 오류가 나서 알게 된 사실:
> C에서는 작은따옴표와 큰따옴표를 구분한다.
문자 하나를 저장할 때는 작은따옴표(''), 문자열 저장은 큰따옴표("")로.

<br>

### switch 조건문

switch문에서 얻은 결과값을 case문의 상수와 비교하여 명령문 수행.
이미 값이 정해진 상수들과의 비교는 switch문이 유리함.

다음과 같이 작성

```c
void main()
{
    int score = 92;
    char grade;

    switch(score/10) {
        case 10:
        case 9:
            grade = 'A';
            break;
        case 8:
            grade = 'B';
            break;
        case 7:
            grade = 'C';
            break;
        case 6:
            grade = 'D';
            break;
        default:
            grade = 'F';
            break;
    } printf("시험 점수는 %d 이고 등급은 %c 입니다.", score, grade);
}
```

case 10에서 break를 안 쓴 이유는, 100점도 A등급이기 때문에 break되지 않고 case 9로 넘어가게 하면 되기 때문.

비교 대상이 상수가 아닌 경우는 switch문을 사용하기 어렵다.
