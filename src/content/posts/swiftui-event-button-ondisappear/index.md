---
title: "[SwiftUI] Event(이벤트 처리) - Button, onDisappear"
published: 2023-06-09T06:58:41.168Z
description: "Button, ondisappear"
image: "./d921b7385bcc.webp"
tags: ["swift","swiftui"]
category: ["iOS","SwiftUI"]
series: "iOS/Swift"
source: "https://velog.io/@palrang22/Event이벤트-처리-Button-onDisappear"
lineBreaks: true
draft: false
---
23-06-06

---

1. Button(버튼)으로 기본적인 이벤트 처리

```swift
struct ContentView: View{
    var body: some View{
        Button(action:ButtonPressed){
            Text("Click me")
        }
    }

    func buttonPressed(){
        // 동작할 코드
    }
}
```
<br>
위와 같이 액션 함수를 지정하는 대신, 버튼 클릭시 실행될 코드를 클로저로 지정할 수도 있음.
<br>

```swift
struct ContentView: View{
    var body: some View{
        Button(action: {
            //동작할 코드
        }) {
            Text("Click me")
        }
    }
}
```
<br>

다음은 Image 뷰를 버튼으로 만드는 경우.<br>

```swift
struct ContentView: View{
    var body: some View{
        Button(action: {
            print("hello")
        }) {
            Image(systemName: "square.and.arrow.down")
        }
    }
}
```
<br><br><br>

2. onAppear, onDisappear 메서드
```swift
struct ContentView: View{
    var body: some View{
        Text("hello, World!")
        .onAppear(perform: {
            //뷰가 나타날 때 수행되는 코드
        })
        .onDisappear(perform: {
            //뷰가 사라질 때 수행되는 코드
        })
    }
}
```
<br><br><br>

3. 커스텀 컨테이너 뷰 만들기

추후 추가예정

---
> 📚 참고도서
> [SwiftUI 기반의 iOS 프로그래밍]
