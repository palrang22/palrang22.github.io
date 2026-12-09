---
title: "[Python] 데이터분석 - 2"
published: 2023-10-30T07:23:10.536Z
description: "melt, 전처리(split, map, lambda, replace)"
image: "./4da0d1755b3d.webp"
tags: ["python","데이터분석"]
category: ["Python","데이터분석"]
series: "코칭스터디13기"
source: "https://velog.io/@palrang22/Python-데이터분석"
lineBreaks: true
draft: false
---
> 💻 [네이버 부스트코스](https://www.boostcourse.org/)
[코칭스터디 13기]를 수료하며, **파이썬으로 시작하는 데이터 사이언스** 강좌를 듣고 공부한 내용을 정리한 내용입니다.

### melt()
복잡한 데이터셋에 적절히 melt를 사용해 tidy data로 구성할 수 있다.
melt: 원하는 열들을 행에 녹여내는 메소드. (특정열 기준으로 다른 열들을 행으로 변경)

- tidy data: 분석하기 좋은 형태로 구성된 깔끔한 데이터셋

> **melt 의 형식**:
melt(id_vars = [id값으로 사용할 열의 list], value_vars = [value값으로 사용할 열의 list], var_name = 'variable열의 이름', value_name = 'value열의 이름')
>
>👉🏻 id_vars에 들어가지 않은 값들은 자동으로 value_vars에 들어간다.


## 데이터 전처리 : split(), map(), lambda

### split()

split()을 사용하면 공백으로 데이터를 분리,
```python
data.split()[0]
```
위와 같이 표현하면 split된 값들 중 첫번째 값 가져옴

### map, lambda를 사용해 int로 값 받아오기

다음과 같이 특정 분리된 값을 받아올 수 있다.

```python
df["기간"].map(lambda x: int(x.split()[0]))
```
이 값을 새로운 열에 넣어 데이터를 전처리할 수 있다.
```python
df["연도"] = df["기간"].map(lambda x: int(x.split()[0]))

# 연도만 표시되는 '연도' 열이 생성됨
```

### '-'으로 표현된 Null값을 NaN으로 대치: replace()
'-', 'empty' 등 다른 형식으로 표현된 Null값을 NaN으로 대치할 수 있다.

```python
df["백만원"].replace('-',pd.np.nan)
```
