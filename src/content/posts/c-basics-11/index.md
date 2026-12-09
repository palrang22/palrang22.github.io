---
title: "[C] 기초 - 11"
published: 2023-10-04T05:46:50.167Z
description: "typedef, struct, 구조체 포인터"
image: "./70282c24ca02.webp"
tags: ["C","정보처리기사"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/C-기초-11-cvtcsf3k"
lineBreaks: true
draft: false
---
### typedef
기존 자료형을 다른 이름으로 새롭게 정의

```c
#include <stdio.h>

typedef unsigned short int US;

void main(){
    unsigned short int data = 5;
    US temp;

    temp = data;
    printf("temp = %d\n", temp);
}
```
typedef 가 가장 흔하게 사용되는 경우는 위와 같이 기존 자료형이 너무 길어 새로운 자료형으로 재정의하는 경우.


---

### struct (구조체)

구조체를 활용해 다양한 형태의 메모리 구조를 만들 수 있다.
다음은 이름, 나이, 키, 몸무게 정보 담고있는 People이라는 새로운 자료형.

```c
struct People {
    char name[12]; /*이름 12바이트*/
    unsigned short int age; /*나이 2바이트*/
    float height; /*키 4바이트*/
    float weight; /*몸무게 4바이트*/
};
```

People 자료형의 크기는 22바이트 (12+2+4+4)

이렇게 만들어진 구조체는
```c
struct People data; /*일반 변수: 22바이트*/
struct People friend_list[64]; /*배열 변수: 22*64 바이트*/
struct People *p; /*포인터 변수: 4바이트*/
```

위와 같이 사용할 수 있음.

하지만 매번 앞에 struct 붙이기 귀찮으니 typedef로 한번에 선언하면 다음 과 같이 쓸 수 있음.

```c
struct People {
    char name[12]; /*이름 12바이트*/
    unsigned short int age; /*나이 2바이트*/
    float height; /*키 4바이트*/
    float weight; /*몸무게 4바이트*/
};

typedef struct People Person;

Person data;
Person friend_list[64];
Person *p;
```

또는 struct 정의할 때 typedef로 바로 묶어도 됨

```c
typedef struct People { /*여기서 People 없어도 됨*/
    char name[12];
    unsigned short int age;
    float height;
    float weight;
} Person;
```

이렇게 묶인 구조체는 다음과 같이 사용

```c
#include <stdio.h>

typedef struct People {
    char name[12]; 
    unsigned short int age; 
    float height; 
    float weight; 
} Person;

void main(){
    Person data;

    data.age = 25; /*값을 대입*/
    data.height = 171.2; /*값을 대입*/
}
```

---

### 실습: 구조체 사용해 사람 신체정보 입력받고 출력

```c
#include <stdio.h>

typedef struct People {
    char name[20]; 
    unsigned short int age; 
    float height; 
    float weight; 
} Person;

void main(){
    Person data;

    printf("정보를 입력해주세요.\n");
    printf("이름: ");
    scanf("%s", &data.name);
    printf("나이(정수로 입력하세요): ");
    scanf("%d", &data.age);
    printf("키(실수로 입력하세요): ");
    scanf("%f", &data.height);
    printf("몸무게(실수로 입력하세요): ");
    scanf("%f", &data.weight);

    printf("입력하신 정보는 다음과 같습니다. \n");
    printf("이름:%s , 나이: %d세, 키: %4.1fcm, 몸무게: %3.1fkg", data.name, data.age, data.height, data.weight);
}

/* >> 정보를 입력해주세요.
이름: 김아무개
나이(정수로 입력하세요): 28
키(실수로 입력하세요): 178.3
몸무게(실수로 입력하세요): 61.5
입력하신 정보는 다음과 같습니다. 
이름:김아무개 , 나이: 28세, 키: 178.3cm, 몸무게: 61.5kg */
```

---

### 구조체 선언 변수 포인터로 사용

```c
Person data;
Person *p; /* Person 형식으로 선언한 메모리에 접근할 수 있는 포인터 변수 생성 */
p = &data;
(*p).age = 23;
```
\*p.age 로 괄호 없이 쓰면 \.연산자 순위가 \*보다 빨라 오류가 남. 따라서 괄호 넣어줘야 함.

귀찮으면 다음과 같이 -> 연산자를 사용해도 됨.

```c
p -> age = 23;
```
