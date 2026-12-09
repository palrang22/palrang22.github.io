---
title: "[Python] Pandas - isin, str.contains"
published: 2023-10-31T02:19:24.650Z
description: "Pandas로 특정 값과 일치하거나 값을 포함하는 행 검색 - isin, str.contains"
image: "./e12b78dfec8e.webp"
tags: ["python","데이터분석"]
category: ["Python","데이터분석"]
series: "코칭스터디13기"
source: "https://velog.io/@palrang22/Python-Pandas-isin-str.contains"
lineBreaks: true
draft: false
---
Pandas에서 특정 값(또는 문자)을 포함하거나 값과 일치하는 행을 검색하는 방법

### isin
> 기본 구조: df.isin(values)
👉🏻 values: Iterable, series, DataFrame, Dict 등이 올 수 있다.

대입한 values가 비교대상 df의 값과 '일치'하는 경우에 True를 반환
코드 앞에 '~' 을 사용하면 데이터 반전

<br>

### str.contains
>기본 구조: df\.str.contains('values')==True
👉🏻 values: str만 올 수 있다. 중복조건은 &, | 등 기호를 통해 검색

대입한 str을 '포함'하는 경우에 True를 반환
뒤의 ==True를 ==False로 바꿔주면 대입값을 포함하지 않는 행 검색 가능
