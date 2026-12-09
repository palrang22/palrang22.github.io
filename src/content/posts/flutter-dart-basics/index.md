---
title: "[Flutter/Dart] 기본 문법"
published: 2024-01-17T06:20:37.865Z
description: "swift는 공식문서 보면서 낑낑댔지만 Dart는 그냥 강의 빠르게 듣고 실제로 뚱땅뚱땅 해봅시다"
image: "./b9985b0bf4b0.webp"
tags: ["dart","flutter"]
category: ["Flutter","기초"]
series: "app"
source: "https://velog.io/@palrang22/FlutterDart-기본-문법"
lineBreaks: true
draft: false
---
> ✨ 앞부분은 [[유데미페스티벌] (Dart) 프로필 포트폴리오 앱 제작] 강의중 필기한 부분, late 이후는 Dart 기본 문법 공부 중 생소한 것들 위주로 작성.

---

## 기초 문법

### 변수

```dart
void main() {
  // 메인 함수 - function

  //call function
  start();

  // 변수: 변할 수 있는 값
  String name = '팔랑이'; //String만 대문자
  name = 'Palrang2';

  int age = 25;
  age = 26;
  print(age);
  age = 27;

  bool isChild = false;
  double tall = 171;

  var name2 = '파알랑이'; //타입 추론 - 타입 안정해져 있을 때 값을 프로그램이 추측, dart에서는 var 권장

  print("$name is $tall cm and $age years old"); //dart에서는 이런식으로
  
}

void start() {
  print("Hello Palrang2!");
}

```


### 조건문과 반복문

```dart
void main() {

  // 조건문(제어문): if-else
  int age = 25;

  if (age >= 20) {
    print("20세 이상입니다.");
  } else if (age == 50) {
    print("50세 입니다.");
  } else {
    print("20세 미만입니다.");
  }
  
  // 반복문
  for (int i = 0; i<5 ; i++) {
    
    print("반복 중 $i");
    
  }
}
```

### 배열

```dart
void main() {
  //배열

  List<int> numbers = [1, 2, 3, 4]; // Length: 4, Index: 0~3
  List<double> heights = [171.2, 180.3, 157.4];

  List<dynamic> testList = [3, 'candy', 157.4, false];

  print("세 번째 배열의 값은 ${numbers[2]} 입니다.");
  print(testList);

  for (int i = 0; i < numbers.length; i++) {
    print("반복 중 $i");
  }
}
```

### 함수

```dart
void main() {
  String title = udemyName();
  callUdemy(title);
}

void callUdemy(String name) {
  // void: 반환하지 않는 함수 (오직 내부 중괄호의 로직만 호출하는 호출타입)
  print("Hello Palrang2! I'm $name.");
}

String udemyName() {
  // 함수 이름 자료형 지정시 앞 중괄호 안에 아무것도 없으면 오류남. 각 자료형으로 반환 가능한 값이 있어야 함.
  return "Udemy";
}
```

### 클래스

클래스 : 객체를 생성하기 위한 템플릿, 청사진, 설계도

```dart
class Person {
  
  //여기서 변수 초기화하지 않고 
  String name;
  int age;
  String hobby;
  
  //생성자: 생성할 때 가장 먼저 호출되는 함수
  //생성자 인수를 인스턴스 변수에 할당: 형식 매개변수 초기화
  Person(this.name, this.age, this.hobby);
  
  //메서드(method)
  void sayHello() {
    print("안녕하세요! 저는 $name이고, $age살이고, $hobby의 취미를 가지고 있습니다.");
  }
}

void main() {
  
  //클래스 인스턴스 생성
  Person person1 = Person("Palrang", 25, "요리");
  Person person2 = Person("Palrang2", 24, "코딩");

  person1.sayHello();
  person2.sayHello();

}

```

---

## 추가

### late 키워드

```dart
late String name;

void main() {
	name = "팔랑이"; //늦은 초기화
```

name 변수를 선언하는 당장엔 초기화 X, 선언하는 시점에서 초기화

Null Safety와의 차이
- late 사용: 어느 시점에선 늦은 초기화를 통해 반드시 값을 넣을거야!
- Nullable 상태: Null을 넣을 수 있는 가능성의 표현

### final vs const

상수 처리에 관한 문법

```dart
void main() {
  final int testVal;
  testVal = 10; 
  // testVal = 20; 이렇게 재할당 할 시 오류가 남 (재할당)

  //const int testVal2; 이렇게 선언지점에서 할당 안 할 시 오류남
  const int testVal2 = 40;
}
```

- final: 최초에 값이 할당되면 변경할 수 없다.
- const: 선언과 동시에 값을 할당해야 한다. (해당 값은 컴파일 시점에서 결정되어야 한다.)

컴파일 시점에서 값이 바로 할당되도 되는 경우, const로 할당해 주는 것이 실행 시간상 효율적이다.

---

### parameter 방법론: positional vs named (+required)

```dart
void setStart(String name, int age) { //positional parameter
  print('Started, $name, $age');
}

void setStart2({String name='팔랑이', int age=26}) { //named parameter
  print('Started, $name, $age');
}

void setStart3({required String name}) { //named parameter with required
  print('Started, $name');
}

void main() {
  setStart('Palrang', 27);
  
  setStart2(age: 27, name: 'Palrang'); //순서가 상관이 없음
  setStart2(age: 28); // 모든 값을 넣지 않아도 됨, default value가 있기 때문
  setStart2(); //선택적 파라미터
  
  setStart3(name: '파알랑이');
  // setStart3(); -> required된 파라미터의 값이 없기 때문에 오류가 남
}

```

요약하자면
- positional parameter: 기존에 알고 있던 함수 인자 느낌
- named parameter: default 값을 지정해놓고 입력값 없으면 디폴트값 출력
- named parameter with required: default값 없어도 되는데 입력받을때 값 없으면 오류남

### 클래스의 상속

상속: 기존 클래스의 특성을 다른 클래스에서 재사용하고 확장하는 매커니즘
부모 클래스 (super class)와 자식 클래스 (sub class) 간에 상속 관계가 형성됨

```dart
void main() {
  
  //클래스 인스턴스 생성
  Person person1 = Person("Palrang", 25, "요리");
  Person person2 = Person("Palrang2", 24, "코딩");

  person1.sayHello();
  person2.sayHello();
  
  var man = Man("Palrang3", 26, "게임");
  
  man.sayHello();

}

class Man extends Person {
  Man(String name, int age, String hobby): super(name, age, hobby);
  
  @override
  void sayHello() {
    super.sayHello(); //부모클래스에 정의된 함수 호출
    print('\n제 성별은 여자입니다.');
  }
}
```

위 **클래스**에서 Person 클래스를 부모 클래스로 받아서 상속함
- override: 부모 클래스 덮어쓰기


### 생성자와 선택적 매개변수 (응용)

생성자(constructor) - 클래스 인스턴스 초기화하는 특별한 메서드,클래스 생성할 때 가장 먼저 호출되는 자

```dart
//기본 생성자(default constructor): 별도 생성자 정의하지 않으면 기본 생성자가 사용됨, 생략도 가능함.
class Person{
}

class Person2{
  Person2();
}

class Person3{
  String name;
  int age;
  Person3(this.name, this.age);
  
  
}

class Person4{
  String name;
  int age;
  
  Person4({this.name = 'Palrang22', this.age=27});
}

class Person5 {
  String name;
  int age;
  
  Person5({required this.name, required this.age});
}

void main() {
  var person = Person(); // 인스턴스 생성됨
  var person3 = Person3("팔랑이", 27);
  var person4 = Person4(age : 26);
  var person5 = Person5(name: "파알랑이", age:25);
}
```

---

### enum

enum(열거형) - 타입 정의할 때 많이 사용, 상수들의 그룹을 정의할 때 유용함
왜 필요? - 협업시 코드를 가독성 좋고 이해하기 쉽게 만듦

```dart
enum Color {
  red,
  green,
  blue,
  yellow,
}

void main() {
  //enum을 변수에 할당
  Color myColor = Color.blue;
  
  //조건문으로 enum값을 비교
  if (myColor == Color.blue) {
    print('파란색');
  } else if (myColor == Color.red) {
    print('빨간색');
  } else if (myColor == Color.green) {
    print('초록색');
  } else if (myColor == Color.yellow) {
    print('노란색');
  } 
  
  print(Color.red.index);
}
```

위와 같이 enum과 조건문 활용해 분기별 다른 처리 해야하는 경우 있어 자주 쓰임.

list와 비슷하게 인덱싱 할 수도 있음.

```dart
enum Color {
  red,
  green,
  blue,
  yellow,
}

void main() {
  
  Color myColor = Color.blue;
  
  print(Color.yellow.index);
  print(myColor.index);
  
  for (int i = 0; i<Color.values.length; i++){
    print(Color.values[i]);
  }
}
```
---

### Future 와 await 을 활용한 비동기 프로그래밍

Future: 비동기 작업의 결과나 완료 상태를 나타내는 객체

동기 vs 비동기
- 동기: 작업이 순차적으로 진행됨
- 비동기: 작업이 순차적으로 진행되지 않으며, 여러가지 작업을 동시 처리

**네트워크 지연 등 처리할 때, 현업이나 실제 앱 개발시에 정말 중요하게 쓰이는 개념!!**

#### 동기 프로그래밍

```dart
void main(){
  playComputerGame();
}

void playComputerGame() {
  startBoot();
  startInternet();
  startGame();
}

void startBoot() {
  print('1. boot completed');
}

void startInternet() {
  print('2. internet completed');
}

void startGame() {
  print('3. game completed');
}
```
#### 비동기 프로그래밍 - (1): Future 단순 사용

```dart
void main(){
  playComputerGame();
}

void playComputerGame() {
  startBoot();
  startInternet();
  startGame();
}

void startBoot() {
  print('1. boot completed');
}

void startInternet() {
  
  Future.delayed(Duration(seconds: 3), (){
    print('2.internet completed');
  });
  
  print('delay completed');
}

void startGame() {
  print('3. game completed');
}
```
	//출력
	1. boot completed
	delay completed
	3. game completed
	2.internet completed

#### 비동기 프로그래밍 - (2) 함수를 아예 Future로 선언, await의 사용

```dart
void main(){
  playComputerGame();
}

void playComputerGame() {
  startBoot();
  startInternet();
  startGame();
}

void startBoot() {
  print('1. boot completed');
}

Future<void> startInternet() async {
  
  await Future.delayed(Duration(seconds: 3), (){
    print('2.internet completed');
  });
  
  print('delay completed');
}

void startGame() {
  print('3. game completed');
}
```
	//출력
    1. boot completed
	3. game completed
	2.internet completed
	delay completed -> 밑 두 줄이 동시에 출력됨
    
#### 비동기 프로그래밍 - (3) : playComputerGame()에도 적용
```dart
Future<void> playComputerGame() async{
  startBoot();
  await startInternet();
  startGame();
}
```
	//출력
    1. boot completed
	2.internet completed
	delay completed
	3. game completed

- async: 함수 안에 await가 있을 경우, 해당 함수의 {}구문 앞에 async를 적어야 한다.
- await: 비동기 함수 **내에서** 사용되며, await 뒤의 결과값이 완료될 때까지 이후의 실행을 일시적으로 중단시킴
