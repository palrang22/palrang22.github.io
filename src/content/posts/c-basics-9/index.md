---
title: "[C] 기초 - 9"
published: 2023-09-18T10:03:51.093Z
description: "문자, 문자열 입력, scanf"
image: "./427f9ddbd4d3.webp"
tags: ["C","정보처리기사"]
category: ["C","기초"]
series: "C"
source: "https://velog.io/@palrang22/C-기초-9"
lineBreaks: true
draft: false
---
## 표준 입력 함수

### 문자열 입력 함수

- 문자 한 개 입력받는 함수: **getchar**
```c
#include <stdio.h>

void main()
{
    int input_data;
    input_data = getchar();
    printf("input: %c\n", input_data);
}
```
getchar 는 int형식으로 데이터 반환, char 로 받아도 됨.

<br>

- getchar로는 한번에 하나의 문자밖에 받지 못함.
**rewind** 함수를 사용하여 표준 입력 버퍼 초기화

```c
#include <stdio.h>

void main()
{
    int input_data = getchar();
    rewind(stdin); /* stdin은 표준입력장치의 포인터. 포인터 위치를 처음으로 초기화해준다는 것임. */
    printf("first input: %c\n", input_data);
    input_data = getchar();
    rewind(stdin);
    printf("second input: %c\n", input_data);
    
    /* ag -> enter -> js -> enter 하면 각각 a, j 반환
}
```

<br>

- 문자열 입력받는 함수: **gets**

엔터키 입력할 때까지 입력한 모든 문자를 하나의 문자열로 간주
이렇게 하면 아스키코드로 된 문자열 배열과 NULL 0 이 들어감

```c
void main(){
    char input_string[10];
    gets(input_string);
    printf("input: %s\n", input_string);
}
```

> ❗️근데 gets()를 쓰면
"it is highly recommended that you use fgets(3) instead."
라는 메세지가 나오면서, **gets보단 fgets를 쓰라고 한다.**
찾아보니까 gets가 data의 길이를 신경쓰지 않아 buffer overflow가 있을 수 있어 사용을 권장하지 않고 있고, 이제 gets는 C의 표준이 아니라고 함.

<br>

- 대신 **fgets**를 씁시다
fgets는 원래 파일에서 데이터를 읽어오는 함수인데, stdin을 쓰면 표준 입력 버퍼에서 문자열을 받아올 수 있다.
fgets를 사용하는 경우 enter도 값으로 포함하는데, 엔터는 아스키코드 값이 10이며 C에서는 '\n'으로 표시된다.

```c
void main(){
    char input_string[10];
    fgets(input_string, 10, stdin);
    printf("input: %s\n", input_string);
}
```

---

### 표준 입력 함수 scanf

scanf 사용의 기본 형태
```c
int data;
scanf("%d", &data); /*여기서 &data는 입력받은값 저장할 변수의 주소*/
```

다음은 정수와 실수값을 입력받는 예제
```c
#include <stdio.h>

void main(){
    int int_data;
    float float_data;

    scanf("%d", &int_data); /* d(정수)를 스캔받아서 int_data의 주소로 저장하겠다*/
    scanf("%f", &float_data); /* f(실수)를 스캔받아서 float_data의 주소로 저장하겠다*/

    printf("input: %d, %4.2f\n", int_data, float_data);
}
```

'5', '3.141592' 입력 시 'input: 5, 3.14' 출력


### scanf 함수에서 & 연산자 사용하는 이유

getchar 함수는 한 번에 한 개의 값을 입력받기 때문에 return문으로 반환하여 바로 변수에 저장해 사용할 수 있다.

반면 scanf 함수는 한 번의 함수 호출로 여러 값을 입력받을 수 있게 만들어졌고, 이 때문에 포인터가 꼭 필요하다.

```c
void main(){
    int num1, num2;
    scanf("%d %d", &num1, &num2);
}
```
위 같이 여러 개를 한번에 입력받으면, return문으로 두 개의 값을 모두 반환할 수 없다. 따라서 주소에 각각 저장하는 것.

> 여러 값을 입력할 때, 엔터로 구분할 수도 있고 띄어쓰기로 구분할 수도 있음. 이에 따라 공백이 포함된 값을 입력받지 못한다는 주의점도 있음.

<br>


### 실습: 나이 입력받기

scanf로 지정한 자료형이 아닌 값을 받으면 0을 출력하는 것을 이용하기

```c
#include <stdio.h>

void main(){
    int age = 0;

    while(1){
        printf("나이를 입력하세요: ");
        scanf("%d", &age);

        if(age == 0) {
            printf("숫자로 입력해주세요!\n");
        }else if (age > 0 && age <= 130) {
            printf("당신의 나이는 %d 입니다.", age);
            break;
        }else {
            printf("올바른 나이를 입력하세요!\n");
        }
    }
}
```
