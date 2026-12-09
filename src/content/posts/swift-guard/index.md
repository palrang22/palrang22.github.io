---
title: "[Swift] Guard"
published: 2023-06-14T08:50:27.443Z
description: "if문과 구별되는 guard문"
image: "./dcf8bde33a38.webp"
tags: ["swift"]
category: ["iOS","Swift"]
series: "공식 문서로 공부하는 Swift 기초"
source: "https://velog.io/@palrang22/Swift-Guard"
lineBreaks: true
draft: false
---
guard 구문은 다음과 같은 구조를 가진다.


```swift
guard 조건문 else {
	// 조건문이 false일 때 실행될 코드
    <종료구문: return, break, continue, throw 등>
}	// 조건문이 true일 때 실행될 코드
```


예시

```swift
func multiplyByTen(value:Int) {
	guard let number = value, number<10 else {
    	print("Too high number")
        return
    }
    let result = number * 10
    print(result)
}
```

예시의 함수는 **옵셔널 형태의 정수값**을 매개변수로 받는다. guard 구문은 옵셔널 값을 언래핑하기 위해 옵셔널 바인딩을 사용하는 것.

위 예제에서 특별히 중요한 점은, 언래핑된 number 변수는 **guard 구문 밖에서도 유효**하다. (**if구문 안의 변수는 if구문 안에서만 유효**한 것과 구분됨)
