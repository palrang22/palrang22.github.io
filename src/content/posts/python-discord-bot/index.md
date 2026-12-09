---
title: "[discord] python으로 디스코드 봇 만들기"
published: 2025-02-01T20:28:31.028Z
description: "디코봇 만들기, 참고사항, 라이브러리 메서드 등"
image: "./d1ff948b73c4.webp"
tags: ["python","디스코드봇"]
category: ["Python","기초"]
series: "Python"
source: "https://velog.io/@palrang22/discord-python으로-디스코드-봇-만들기"
lineBreaks: true
draft: false
---
친구들끼리 운동 인증을 하기로 했는데,
이전부터 해보고 싶었던 인증 자동화를 디스코드 봇을 만들어서 해 봤다.

처음에는 줄줄이 코드를 작성했는데,
~~괜히 코드를 분리해보고 싶어서 분리도 해봤다.
유지보수 어쩌구...
코드가 분리된 깃허브 링크는 [여기](https://github.com/palrang22/discordBot)로 피드백 환영~~

vscode를 사용했고, pip install discord.py가 안돼서 가상환경을 만들어 설치해줬다.

---

## 참고? 트러블슈팅?

참고로 3.13 버전 python을 사용하니까 모듈 임포트에 오류가 났는데, 찾아보니까 3.12버전을 사용하면 오류가 안 난다고 해서 3.12로 다시 만들었다.
문서를 보니 3.9 버전 이상은 사용하라고 써 있어서. 3.9~3.12 아무거나 사용하면 되지 않을까 싶다.

또 하나 참고로 [discord.py 깃허브 문서](https://github.com/Rapptz/discord.py)에 있는 예시 코드를 그대로 작성하면 `Privileged message content intent is missing, commands may not work as expected.` 라는 오류가 난다. 개발자 페이지에서 권한을 토글로 설정해줘도 오류가 남.

```python
import discord
from discord.ext import commands

intents = discord.Intents.default()
intents.message_content = True
bot = commands.Bot(command_prefix='>', intents=intents)

@bot.command()
async def ping(ctx):
    await ctx.send('🏓퐁!')

bot.run('token')
```

이게 공식 예시 코드인데, 구글링 해 보니까

```python
intents = discord.Intents.all()
#intents.message_content = True
```
이렇게 바꿔주면 오류가 안 난다고 한다.
저렇게 해서 실행하고 !ping을 입력했더니

![](./d1ff948b73c4.webp)

드디어 나와 핑퐁하는 녀석을 볼 수 있었음.

---

## 디스코드 라이브러리 메서드들

이해한 선에서만 정리해둔다. 다음에 또 만들수도 있으니...

코드 위에 붙는 @ 어쩌구 녀석들을 데코레이터라고 하던데,
이녀석들을 붙여야 디스코드 봇이 각 코드들의 역할을 인식하고 처리한다.

swift에 있는 @objc 같은 어노테이션과 비슷한 느낌인 것 같다. 아니면 댓글에 써주세용...

### @bot.event
디스코드 이벤트를 처리할 때 사용한다.

#### 예시
```python
@bot.event
async def on_ready():
    print(f"✅ 로그인 성공: {bot.user}")
```
봇이 준비되고 디스코드 서버에 연결되었을 때 호출된다.

```python
@bot.event
async def on_command_error(ctx, error):
    # CommandNotFound 오류가 발생했을 때
    if isinstance(error, commands.CommandNotFound):
        await ctx.send("❌ 존재하지 않는 명령어입니다. `!커맨드`를 입력하여 사용 가능한 명령어를 확인하세요.")
```
이렇게 하면 CommandNotFound 에러가 발생했을 때 존재하지 않는 명령어라는 메세지를 보낼 수도 있다.

### @bot.command
봇 명령어를 정의할 때 사용된다.

#### 예시
```python
@bot.command()
async def 등록(ctx):
    users = load_users()
    user_id = str(ctx.author.id)
    current_week = get_week()
    
    # 이미 등록되어 있으면 안내 메시지 전송
    if user_id in users:
        await ctx.send(f"👤 {ctx.author.name}님은 이미 등록되어 있습니다.")
        return
    
    # 사용자 정보를 등록 (이름과 가입 주)
    users[user_id] = {
        "name": ctx.author.name,
        "joined_week": current_week
    }
    save_users(users)
    await ctx.send(f"✅ {ctx.author.mention}님이 등록되었습니다. 가입 주: {current_week}")
```

이렇게 써 두면, 디스코드 어플리케이션에서 !등록 과 같이 커맨드를 입력했을 때 등록 또는 이미 등록되어있다는 메시지가 다시 돌아온다.

참고로 prefix는 !이 아닌 다른거로도 설정할 수도 있는데, 나는 그냥 !가 익숙해서 이거로 했다.

### ctx.send()
눈치가 빠르다면 알았겠지만 봇이 보내는 메시지는 .send()로 보낼 수 있다.

#### 예시
```python
@bot.command()
async def 이스터에그(ctx):
    await ctx.send("이스터에그가 있지롱")
```

!이스터에그 를 입력하면, 봇이 "이스터에그가 있지롱" 이라는 메시지를 보낸다.

### ctx (Context)
그렇다면 얘가 뭐냐면, 얘는 궁금해서 따로 찾아봤다.

>`ctx`는 **컨텍스트** 객체로, 현재 명령어가 실행되는 **환경**에 대한 정보를 담고 있다. 주로 명령어가 호출된 채널, 메시지, 호출한 사용자 등 여러 가지 정보를 가지고 있다.

#### 주요 속성
- `ctx.author`: 명령어를 실행한 사용자
- `ctx.channel`: 명령어가 실행된 채널
- `ctx.send()`: 메시지를 보내는 메서드

#### 예시
```python
@bot.command()
async def 안녕하세요(ctx):
    await ctx.send(f"안녕하세요, {ctx.author.name}님!")
```

그렇다고 한다.

### @bot.command() 인자 받기
명령어 함수에서 인자를 받아 사용자가 입력한 추가 데이터를 처리할 수 있다.

예를 들어, 사용자가 `!인증 [메시지]` 와 같이 입력하면 인증 처리와 함께 메시지를 추가로 받을 수 있다.

#### 예시
```python
@bot.command()
async def 인증(ctx, *, 기록=None):
    
    ...
   
    # 만약 기록이 제공되지 않으면 기본값으로 설정
    if 기록 is None:
        기록 = "오운완 💪🏻"

    ...
    
    # 인증 기록 추가 (오늘 날짜, 입력한 메시지, 사진 URL)
    records[current_week][user_id].append({
        "date": str(datetime.date.today()),
        "word": 기록,
        "image": image_url
    })
    save_records(records)
    await ctx.send(f"✅ {ctx.author.mention}님의 운동 기록이 저장되었습니다!")
    
    ...

```
이렇게 설정하고, 인증할 때 !인증 오늘도 파이팅! 과 같이 입력하면 "word": "오늘도 파이팅!" 으로 저장되어 이후 현황을 확인할 때 메시지를 함께 확인할 수 있다.

---

+)
추가로 우리는 주마다 인증하기로 했는데,
기준일을 일요일로 처리하냐 월요일로 처리하냐 하다가 알게된 것을 작성

![](./22e045986523.webp)

날짜 포매팅할 때 %U를 사용하여 week number를 계산하면 일요일이 기준이 되고, %W를 사용하여 계산하면 월요일이 기준이 된다.

우리는 월요일부터 하기로 했으니 %W를 사용해줬다.

---

스터디 인증을 할 때부터 만들어보고 싶었는데 엄두가 안 나서 못하다가, 이번에 다시 시도해봤는데 잘 돼서 재밌었고 다음에도 비슷한거 뚝딱 만들 수 있을 것 같다.

쭉 사용해야 하는데 노트북을 계속 켜 둘수는 없으니 다음에는 heroku를 사용해서 클라우드에 서버 올리는 것을 해 보도록 하겠다.
