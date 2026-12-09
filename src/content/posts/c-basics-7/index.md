---
title: "[C] 기초 - 7"
published: 2023-09-13T07:58:11.927Z
description: "비트연산자, 시프트연산자, 실습"
image: "./15657bd4fa86.webp"
tags: ["C","정보처리기사"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/C"
lineBreaks: true
draft: false
---
### 비트 단위 연산
2진법 숫자 하나당 1비트 사용
C언어 자료형 최소단위: 1바이트 (8비트)

>[2진법 <-> 16진법 변환표]
>![2진법 <-> 16진법 변환표](./ad2186e40e79.webp)
이건 외우는게 좋아보임.



16진수 표시할 때는 다음과 같이 0x를 항상 붙여야 함

```c
unsigned char data = 0x5A;
```

여기서 0x5A를 이진법으로 변환하면 '0101 1010', 8비트 크기의 data변수.
> 8자리 비트 이름 순서대로
7번(최상위비트) 6번 5번 4번 &nbsp;&nbsp;&nbsp;&nbsp; 3번 2번 1번 0번

<br>

### 시프트 연산자

변수의 값을 지정한 비트수만큼 왼쪽 또는 오른쪽으로 움직이게 하는 연산자

```c
void main() {

unsigned char data1 = 0x1A, data2 = 0x1A;
/*이동 전: 0001 1010*/

 data1 = data1 << 2;
/*이동 후: 0110 1000*/

 data2 = data2 >> 2;
/*이동 후: 0000 0110*/

printf("%x %x", data1, data2);

} 

/* >> 68 6 */
```

- 오버플로: 비트가 왼쪽으로 이동해서 사라지는 것
- 언더플로: 비트가 오른쪽으로 이동해서 사라지는 것
❗️두 경우 모두 빈자리는 0으로 채워짐

>**시프트 연산자의 특성 이용**
>data = data << 3 은 data = data *  2^3 과 같은 의미
>data = data >> 5 는 data = data / 2^5 와 같은 의미
✔️ 시프트 연산자가 곱셈, 나눗셈 연산자보다 빨라서 2의 배수 곱/나눗셈 할때는 유용하게 사용할 수 있음. 그러나 당연히 3, 5, 9와 같은 숫자의 곱나눗셈은 안됨.

<br>

### 시프트 연산자 사용시 주의점

- 연산자 우선순위가 덧셈(+)보다도 낮음. 덧셈이 먼저 처리된다는 뜻
- 변수에 부호가 있는 경우, unsigned char 와 다른 방식으로 처리됨

```c
void main(){
    char data3 = 0x85;
    /*이동 전: 1000 0101*/
    /*여기서 맨 왼쪽이 0이면 양수, 1이면 음수*/

    data3 = data3 >> 3;
    /*이동 후: 1111 0000, 0xF0*/
}
```

위와 같이 signed char일 경우, 맨 왼쪽 최상위 비트가 부호 자리로 사용됨
시프트 연산을 할 때, 부호를 유지하기 위해 0이면 0으로 채워지고 1이면 1로 채워짐

음수를 다룰 경우 나눗셈으로 대체한 연산값이 틀릴 수 있으므로 그냥 사용하는 것이 좋음.

<br>

### 비트 연산자

비트 연산자를 통해 지정한 비트값을 0 또는 1로 바꿀 수 있다.

참 : 0 , 거짓 : 1

- AND (&): 하나라도 0이면 0
- OR ( | ): 하나라도 1이면 1
- XOR ( ^ ): 같으면 0, 다르면 1
- NOT (~): 반대로

단축표현: 연산값을 A에 저장하라
- A &= B;
- A ^= B;
- A |= B;

<br>

### 비트 단위로 데이터 다뤄보기

1단계:
어떤 값을 가지고 있는지 모르는 변수의 2번 비트값을 0으로 바꿔보기
```c
unsigned char lamp_state; /*어떤 값이 있는지 알 수 없음*/
lamp_state &= 0xFB; /*lamp_state의 2번비트값만 0으로 변경함*/
```

2단계: &0xFB 없이 2번이라는 정보만 가지고 0으로 만들기
```c
unsigned char lamp_state;
unsigned char num = 2;
unsigned char mask = ~(0x01 << num);
lamp_state &= mask
```

3단계: 함수로 만들기

```c
#include <stdio.h>

unsigned char ResetBit(unsigned char idkdata, unsigned char num) {
    
    if(num<8) idkdata &= ~(0x01 << num);

    return idkdata;

}

void main(){

    unsigned char data = 0x7F;

    printf("%x -> ", data);

    data = ResetBit(data, 3);

    printf("%x", data);
    
}

/* >> 7f -> 77 */
```

> 특정 비트를 1로 만들기는 AND (&) 대신 OR ( | )을 사용하면 됨. 

### 특정 비트의 값 얻기
> 해당 비트만 1인 비트의 배열과 AND를 사용하고, 해당 비트를 >> 연산자를 통해 0번비트로 끌고온 후 산출. 정처기 시험과 크게 관계 없는 것 같아 우선 코딩해보지 않고 넘어감.


<br>

---

<br>

### 지역변수와 전역변수

- static, extern, const 세 가지를 용도에 맞게 선언할 수 있음.
- 간단해서 git til에만 업로드
