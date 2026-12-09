---
title: "[Python] 객체지향 프로그래밍 - 클래스, self, 인스턴스 변수"
published: 2023-11-16T02:33:44.946Z
description: "클래스, self, 인스턴스 변수"
image: "./b5b079e65dc8.webp"
tags: ["python","객체지향프로그래밍"]
category: ["Python","기초"]
series: "Python"
source: "https://velog.io/@palrang22/Python-클래스-생성자-self"
lineBreaks: true
draft: false
---
## 객체지향 프로그래밍

절차지향 프로그래밍: 데이터와 데이터를 처리하는 함수가 분리되어 있고, 그 함수를 순차적으로 호출하며 데이터 조작

객체지향 프로그래밍: 객체를 정의하는 것에서 시작. 파이썬에서는 함수도 객체.

```python
def a():
        pass

type(a)
# <class 'function'>
```

## 클래스 in Python

### 인스턴스와 메소드

```python
class human:
    def walk(self):
        print("walking...")

Palrang = human()
Palrang.walk()
# walking...
```

human이라는 클래스를 정의하고, 그 안에 walk이라는 메소드를 정의했다.

파이썬에서 클래스는 하나의 '자료형'이기 때문에 이를 실제로 사용하려면 실체를 만들어줘야 하는데, 그것이 인스턴스(instance)이다.

위 코드에서는 human의 인스턴스로 Palrang을 만든 것을 볼 수 있음. 해당 코드 실행 시 인스턴스가 어떤 메모리 주소에 저장되고, 변수가 이를 바인딩한다.

### self와 인스턴스 변수

```python
class human:
    def walk(self):
        print("walking...")
        
    def set_info(self, height, weight, foot):
        self.height = height
        self.weight = weight
        self.foot = foot
        
    def diet(self):
        self.weight -= 2

Palrang = human()
Malrang = human()

Palrang.set_info(170, 60, 240)
Malrang.set_info(160, 40, 220)

Palrang.diet()
Palrang.diet()
print(Palrang.height, Palrang.weight, Palrang.foot)
# 170 56 240
print(Malrang.height, Malrang.weight, Malrang.foot)
# 160 40 220
```

set_info라는 메소드를 추가해서 Palrang과 Malrang의 키, 몸무게, 발사이즈를 각각 등록해 보았다.

self.변수명에서의 변수는 '인스턴스 변수'라고 하며, 앞에는 이후에 정해질 인스턴스의 이름을 모르기 때문에 일단 self를 사용한다. 즉 self.height이라는 표현은 나중에 생성될 인스턴스의 height를 뜻함.

위의 코드에서 Palrang과 Malrang은 둘 다 동일한 이름의 인스턴스 변수인 height, weight, foot을 가지고 있지만 각각 다른 데이터를 바인딩한다.

### 클래스 안의 인스턴스 변수 상태

위의 코드에서, diet(self)는 기본인자 self를 제외하고 아무런 인자도 가지고 있지 않다. 그런데 print 값을 보면 self.weight 변수에 대한 처리가 이루어진 것을 볼 수 있다.

이렇게 한 메소드에서 인스턴스변수에 값을 저장했다면, 다른 메소드에서도 사용할 수 있다.
