---
title: "[VBA] 도형 클릭시 알림창 팝업"
published: 2023-12-06T06:00:18.491Z
description: "VBA 도형 이름 받아와서 알림창 띄우기"
image: "./1fd0aae5d7d1.webp"
tags: ["VBA"]
category: ["기타","기타"]
source: "https://velog.io/@palrang22/VBA-도형-클릭시-알림창-팝업"
lineBreaks: true
draft: false
---
VBA는 만져본 적 없는데, 친구가 뭐좀 도와달라 해서 찾아보다가 처음 써 봤다. 처음 써 봐서 신기해서 올려놓음.

지도상에 올려놓은 도형을 클릭하면 지점명이 나오게 할 수 없냐고 해서

1. 도형 이름을 설정하고
2. 그 도형 이름을 가져와서 알림창에 뜨게 하는 VBA 코드

를 가져왔다.

사실 VBA 1도 알못인 내가 짠 건 아니고 챗지피티의 도움을 받았다.

```vba
Sub ShowCustomMessage()
    
    Dim clickedShape As Shape
    On Error Resume Next

    Set clickedShape = ActiveSheet.Shapes(Application.Caller)
    On Error GoTo 0
    
    If clickedShape Is Nothing Then
        Exit Sub
        
    End If
    
    MsgBox "지점 이름: " & clickedShape.Name, vbInformation, "지점 정보"

End Sub
```

도형 이름을 바꾸고, 이 매크로를 각 도형에 (복수선택 가능) 지정해주면 된다.

![](./2550578ce0bc.webp)


요런식으로 된다.
