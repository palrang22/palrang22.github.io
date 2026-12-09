---
title: "[Swift] 기초 - 2"
published: 2023-06-09T02:06:08.768Z
description: "주석(Comments), 세미콜론(Semicolon), Int와 UInt"
image: "./eaa9203c5fb3.webp"
tags: ["swift"]
category: ["iOS","Swift"]
series: "공식 문서로 공부하는 Swift 기초"
source: "https://velog.io/@palrang22/swift-기초-주석Comments-세미콜론Semicolon-Int와-UInt"
lineBreaks: true
draft: false
---
23-04-19

## 주석 (Comments)

노트 작성을 위해 실행 불가능한 코드를 주석으로 사용할 수 있다. Swift 컴파일러는 컴파일 시 주석을 무시한다. Swift의 주석은 C와 비슷하다.

```swift
// This is a comment.
```

여러 줄의 주석은 다음과 같이 표시한다.

```swift
/* This is also a comment
but is written over multiple lines. */
```

C와 다른 점은, 여러 줄의 주석 안에 또 다른 여러 줄의 주석이 포함되어 중첩될 수 있다. 다음과 같이 표시한다.

```swift
/* This is the start of the first multiline comment.
    /* This is the second, nested multiline comment. */
/*This is the end of the first multiline comment.*/
```
<br>

## 세미콜론(Semicolons, ;)

다른 언어와 달리, 코드의 각 statement 뒤에 세미콜론(;)을 붙이지 않아도 된다. 붙여도 상관은 없다. 단, 여러 분리된 statements를 한 줄로 쓸 때는 다음과 같이 쓸 수 있다.

```swift
let cat = "🐱"; print(cat)
// Prints "🐱"
```
<br>

## Integers
Integers는 42, -23과 같이 분수가 아닌 정수이다. Integers는 signed(부호를 가짐, 양수와 0, 음수) 될 수도 있고 unsigned(부호를 가지지 않음, 양수와 0) 될 수도 있다.
<br>
Swift는 signed, unsigned된 Integer를 8, 16, 32, 64비트 형태로 제공한다. 8비트 unsigned Integer는 Uint8, 32비트 signed Integer는 Int32 와 같이 나타낸다.
<br>

### Integer Bounds
min과 max 속성을 사용하여 각 Integer type의 최소, 최대값을 구할 수 있다.

```swift
let minValue = UInt8.min // minValue is equal to 0, and is of type UInt8
let maxValue = UInt8.max // maxvalue is equal to 255, and is of type UInt8
```
<br>

### Int, UInt
대부분의 경우, 특정 크기의 integer를 선택하지 않아도 된다. Swift는 현재 사용하는 플랫폼과 같은 크기의 Int를 제공한다. 이는 UInt도 마찬가지임.

* 32비트 플랫폼에서 Int는 Int32와 같은 크기이다. <br>
* 64비트 플랫폼에서 Int는 Int64와 같은 크기이다. <br>

* 32비트 플랫폼에서 UInt 는 UInt32와 같은 크기이다. <br>
* 64비트 플랫폼에서 UInt 는 UInt64와 같은 크기이다. <br>

- 사용하는 값들 중 음수가 없어도 UInt보단 Int를 사용하는 것이 선호된다. Int를 지속적으로 사용하는 것은 코드의 상호운용성을 향상시키고, 다른 숫자 유형들과 변환할 필요가 없게 하며, 안정적인 자료형을 유지하는 데에 도움을 준다.

<br>

## Floating - Point Numbers
Floating-point Numbers는 3.141592, 0.1, -273.14 과 같이 분수 요소를 포함한 실수를 말한다.

* Double은 64비트 실수를 말한다. <br>
* Float는 32비트 실수를 표시한다. <br>

> 작업 환경에 따라 적합한 유형을 사용하면 된다. 둘 다 적합할 때는 Double이 선호된다.

<br>

## 자료형 안전 (type safety) 과 자료형 추론 (type inference)

### type safety

Swift는 기본적으로 자료형 오류에서 안전한 언어이다. 자료형을 명료하게 제시하여 실수로 다른 자료형을 넣는 일을 방지한다. 컴파일 과정에서 이와 관련된 오류를 빠르게 잡아내 개발 과정을 원활하게 만들어준다.

### type inference

상수와 변수를 선언할 때 매 번 자료형을 지정해줘야 되는 것은 아니다. 필요한 자료형을 지정하지 않는다면, Swift는 type inference를 사용해 적합한 자료형을 추론한다.이는 컴파일러가 개발자가 제공한 값을 바탕으로 자동으로 자료형을 추론하도록 돕는다.

- literal value (or literal): 3.141592, 42 와 같이 변하지 않는 값 자체를 의미한다. 변하지 않는 변수를 뜻하는 상수(Constant)와는 비슷하지만 다른 개념.


```swift
let meaningOfLife = 42
// meaningOfLife is inferred to be of type int

let pi = 3.141592
// pi is inferred to be of type Double
```

실수 값을 추론할 때, Swift는 항상 Float 이 아닌 Double을 선택한다.

```swift
let anotherPi = 3 + 0.141592
// anotherPi is inferred to be Double
```
<br>

## 정수와 실수(Float)의 변환
정수와 실수 사이의 변환은 명료하게 이루어져야 함.

```swift
let three = 3
let pointOneFourOneFiveNine = 0.14159
let pi = Doulbe(three) + pointOneFourOneFiveNine
// pi equals 3.14159, and is inferred to be of type Double

let integerPi = Int(pi)
// integerPi equals 3, and is inferred to be of type Int
```

-  연산에서 자료형이 맞게 이루어지지 않는다면 오류가 남.

---
> 🌏 참고사이트
> [Swift Language Guide](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/)
