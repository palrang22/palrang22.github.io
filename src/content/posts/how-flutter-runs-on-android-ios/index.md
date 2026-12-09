---
title: "[Flutter]Flutter는 어떻게 Android/iOS 위에서 동작하는가"
published: 2025-10-26T09:51:23.208Z
description: "Flutter가 Android / iOS OS 위에서 보여지는 과정"
image: "./31fd2dc680f3.webp"
tags: ["flutter"]
category: ["Flutter","기초"]
series: "Flutter"
source: "https://velog.io/@palrang22/Flutter는-어떻게-AndroidiOS-위에서-동작하는가"
lineBreaks: true
draft: false
---
[이전 글](/posts/interpreter-compiler-llvm/)에서 Python과 Swift의 실행 원리를 정리하면서,
문득 “그럼 Flutter는 어떻게 iOS나 Android 위에서 같은 코드로 동작하지?”라는 궁금증이 생겼다.
Swift처럼 컴파일되는 것도 아니고, Python처럼 인터프리터로 돌지도 않는 Flutter의 구조를 정리해봤다.

---

## Flutter의 구조 개요

Flutter는 단순히 “Dart로 앱을 짜는 프레임워크”가 아니다.
실제로는 아래 세 계층이 함께 동작한다:

```
[Flutter Framework]  ← Dart 코드 (UI, 로직)
[Flutter Engine]     ← C++ (렌더링, 이벤트, 플랫폼 연동)
[Platform Embedding] ← OS별 실행 환경 (Android/iOS)
```

![](./31fd2dc680f3.webp)

> 즉, Dart로 작성한 코드가 그대로 OS에서 실행되는 게 아니라,
> **Dart VM** 과 **Flutter Engine(C++)** 을 통해 **플랫폼 위에서 추상화된 실행 환경**이 구성된다.

---

## Android / iOS에서 Flutter가 실행되는 방식

### Android

* Flutter 앱은 기본적으로 **`FlutterActivity`** (Java/Kotlin) 위에서 실행된다.
* 이 Activity 안에 Flutter Engine(C++)이 임베딩되고,
  `Skia 렌더링 엔진`이 직접 **Canvas에 그림을 그린다.**
* 즉, **Android View나 XML을 전혀 사용하지 않는다.**
* Flutter는 `자체 렌더러(Skia)`를 사용해 픽셀 단위로 UI를 그린다.

### iOS

* iOS에서는 **`FlutterViewController`** (Objective-C/Swift) 위에서 동작한다.
* 동일하게 Flutter Engine이 C++ 레벨에서 구동되며,
  **CoreAnimation Layer(CALayer)** 위에 `Skia`가 그림을 렌더링한다.
* iOS UIKit 등의 View 계층을 사용하지 않고,
  Flutter가 만든 하나의 “캔버스” 위에 모든 위젯을 직접 그린다.

> 즉, Android나 iOS 위에 Flutter가 **“하나의 네이티브 창(Window)”을 점유**하고,
> 그 위에서 모든 UI를 **Skia**로 직접 렌더링한다.

![](https://docs.flutter.dev/assets/images/docs/app-anatomy.svg)

---

## Dart의 실행 방식: JIT vs AOT

이전 게시글에서 알아본 바에 따르면, Python은 부분 JIT, Swift는 완전한 AOT로서 실행된다.
그런데 Flutter 개발을 하면서 편리한 점은, `Hot Reload`, `Hot Restart`가 있다는 점인데 이건 어떻게 작동하는걸까?

결론부터 말하면, Flutter는 Debug Mode에선 JIT로, Release Mode에선 AOT로 수행된다.

### Debug Mode - JIT

```
Dart Source (.dart)
   ↓
Dart VM (JIT)
   ↓
바이트코드 변환 + 즉시 실행
```

* **Dart VM**이 런타임에 코드를 해석 실행한다.
* 코드 변경 시 VM이 부분만 재컴파일할 수 있어 **Hot Reload / Hot Restart** 가능.
* 실행 속도는 느리지만 개발 효율이 높다.
* LLVM을 사용하지 않는다.


### Release Mode - AOT

```
Dart Source (.dart)
   ↓
Dart Compiler (Frontend)
   ↓
LLVM IR
   ↓
LLVM Codegen → Machine Code
   ↓
Native Binary (libapp.so / App.framework)
   ↓
Flutter Engine + Dart Runtime
   ↓
OS 위에서 네이티브 실행
```

* Dart 코드를 **LLVM을 통해** 기계어로 컴파일한다.
* Flutter Engine(C++)과 합쳐져 단일 실행 파일로 동작.
* Hot Reload 불가, 대신 실행 성능은 Swift와 동등 수준.

---

## 참고) Skia 렌더링 엔진

Flutter의 그래픽 출력은 전부 **Skia**가 담당한다.
Skia는 Chrome, Android, Flutter 등 여러 플랫폼에서 공통적으로 쓰이는 2D 그래픽 엔진이다.

렌더링 흐름은 다음과 같다:

```
Dart Widget Tree
   ↓
Flutter Engine (C++)
   ↓
Skia (C++)
   ↓
OpenGL / Metal / Vulkan (GPU API)
   ↓
GPU에서 실제 픽셀 렌더링
```

> 플랫폼 위에서 UI를 "빌려서" 쓰는 게 아니라,
> GPU에 직접 그림을 그리는 구조다.
> 따라서 Flutter의 UI는 완전히 동일하게 렌더링된다 (Pixel Perfect).

---


> **참고문헌**
- [Flutter Architecture Overview](https://docs.flutter.dev/resources/architectural-overview)
- [Dart Overview - Dart: The Platforms](https://dart.dev/overview#platform)
- [Skia Graphics Engine](https://skia.org/docs/)
