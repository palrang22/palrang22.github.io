---
title: "[Python] 데이터분석 - 1"
published: 2023-10-27T07:41:38.812Z
description: "pandas, DataFrame, value_counts(), sort_counts(), drop()"
image: "./c6cc9f8216a2.webp"
tags: ["python","데이터분석","부스트코스"]
category: ["Python","데이터분석"]
series: "코칭스터디13기"
source: "https://velog.io/@palrang22/부스트코스-1주차"
lineBreaks: true
draft: false
---
> 💻 [네이버 부스트코스](https://www.boostcourse.org/)
[코칭스터디 13기]를 수료하며, **파이썬으로 시작하는 데이터 사이언스** 강좌를 듣고 공부한 내용을 정리한 내용입니다.

---
<details>
<summary> 시작하기 전 주절주절... </summary>

경영학과다 보니 전공수업으로 데이터 분석 언어(python, R, SQL) 등을 공부하며 기초를 익히고 이런저런 과제들도 해 봤다. 특히 파이썬으로는 여러 방법으로 시각화를 해보거나 간단한 머신러닝 코드를 짜 본 경험은 있지만 그당시 공부하며 정리해둔 게 없고 기초부터 차근차근 공부한게 아니라 휘발됨... 그래서 이번 기회에 스터디에서 공부하며 제대로 블로그랑 머리에 정리해 놓기로 했다.
</details>


## Pandas
데이터 분석 및 조작이 편리한 오픈소스 라이브러리. 큰 용량의 파일을 빠르고 쉽게 분석할 수 있다.

```python
import pandas as pd
```

### DataFrame
pandas에서는 DataFrame을 쉽고 빠르게 생성하고 조작할 수 있음.

```python
df = pd.DataFrame(
{'키': [170, 165, 185],
'몸무게': [65, 50, 79]},
'발사이즈': [245, 235, 275],
index= [3, 4, 5] )
```

### Series
1차원 배열을 Series라고 함.

```python
df = pd.DataFrame(
{'키': [170, 165, 185],
'몸무게': [65, 50, 79]},
index= [3, 4, 5] )

print(df['몸무게'])
```
![](./7146284d3881.webp)

인덱스 라벨은 숫자뿐 아니라 문자, 날자, 시간 등도 가능하다.


### Subset : 일부 값만 불러오기
두 개 이상의 값을 불러올 때는 Dataframe 형태로 불러와야 한다.

```python
#잘못된 예시
df['몸무게','발사이즈']

#아래와 같이 데이터프레임 형태로.
df[['몸무게','발사이즈']]
```

행을 기준으로 불러올 때 다음과 같이 불러온다.

```python
df[df.키 >= 170] #키 columns의 값이 170 이상인 row들만 불러옴
```

### value_counts()
값의 개수를 셈
```python
df['키'].value_counts()
```

### sort_values()

```python
# '키' 컬럼을 기준으로 정렬
df['키'].sort_values()

# dataframe 을 '키' 컬럼의 값 기준으로 정렬
df.sort_values('키')

# 내림차순으로 정렬 (디폴트: 오름차순)
df.sort_values('키', ascending = False)
```

|컬럼을 정렬 | 데이터프레임을 컬럼 값 기준으로 정렬 |
|---|---|
|![](./255b6be9bca4.webp) | ![](./3a77dd01c083.webp)|

### drop

컬럼 또는 인덱스를 삭제하는 메소드.

>기본 구조: df.drop(values, axis =)
```python
df.drop('발사이즈', axis = 1)
```


매개변수 axis는 다음과 같이 동작한다.
- axis = 0 : index를 따라 작동
- axis = 1 : columns를 따라 작동

즉 행을 삭제하고 싶다면 axis=0 , 열을 삭제하고 싶다면 axis=1


👉 여러 행과 열을 삭제하고 싶다면:
values에 list형식으로 넣어도 되고, 인덱싱과 슬라이싱으로 삭제할 수도 있다.
