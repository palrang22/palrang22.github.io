---
title: "[내배캠][Swift] 심화 과제"
published: 2024-06-17T07:49:52.539Z
description: "심화과제 - 야구 게임"
image: "./0b9bdf0dd121.webp"
tags: ["swift","내배캠"]
category: ["note","부트캠프"]
series: "부트캠프"
source: "https://velog.io/@palrang22/내배캠Swift-심화-과제"
lineBreaks: true
draft: false
---
계산기 과제에 이어서, 야구 게임 과제를 진행했다.

참고 구조? 를 안보고 풀어서 처음에 다음과 같이 줄글로 줄줄 풀었음

### 최초 코드 (줄글식)

```swift
import Foundation

var numArr = (0...9).map{$0}
var logs = [Int: Int]()
var count = 0
var round = 0

while true {
    print("환영합니다! 원하시는 번호를 입력해주세요.\n1. 게임 시작하기  2. 게임 기록 보기  3. 종료하기")
    let gameNum = readLine()!


    switch Int(gameNum) {
    case 1:
        round += 1
        var nums = [Int]()
        repeat { nums = Array(numArr.shuffled().prefix(3))
        } while nums[0] == 0

        while true {

            count += 1

            print("\n숫자를 입력하세요.")
            var returnStr = ""
            var inputs = [Int]()
            if let input = readLine() {
                inputs = input.compactMap{Int(String($0))}
            }

            if Set(inputs).count != 3 {
                print("올바른 숫자를 입력해주세요: 중복되지 않는 세 자리 숫자")
            } else {
                var ball = inputs.filter {nums.contains($0)}.count
                var strike = 0
                for i in 0...2 {
                    if inputs[i] == nums[i] {
                        strike += 1
                    }
                }
                ball -= strike

                if strike != 0 {
                    returnStr.append("\(strike) 스트라이크")
                }

                if ball != 0 {
                    returnStr.append("\(ball) 볼")
                }

                if strike + ball == 0 {
                    returnStr.append("Nothing")
                }

                print(returnStr)

                if strike == 3 {
                    print("정답입니다!")
                    logs[round] = count
                    count = 0
                    break
                }
            }
        }
    case 2:
        print("< 게임 기록 보기 >")

        if let log = logs[1]  {
            let sortedLogs = logs.sorted{$0.key < $1.key}
            for (key, val) in sortedLogs {
                print("\(key)번째 게임 : 시도 횟수 - \(val)")
            }
        } else {
            print("게임을 플레이하고 확인해보세요!")
        }

    case 3:
        print("< 숫자 야구 게임을 종료합니다 >")
        round = 0
        logs = [:]
        exit(0)
    default:
        print("올바른 숫자를 입력해주세요!")
    }
```

풀면서도 1주차 과제처럼 단일책임 원칙을 지키는 클래스를 여러개 만들어서 활용해아하나? 하긴 했는데, 일단 한번 다 짜보고 고쳐야지 했다.

그런데 팀원분들이랑 과제 공유를 했더니, 다들 func으로 기능을 아주 잘 나눠 놓으신 것 아닌가.

헉 싶어서 얼른 고쳐야겠다고 마음을 먹고 후딱 고침

### 수정한 코드

- `main.swift` : 최초 진입점 (실행되는 공간)
- `BaseballGame.swift`: 야구게임이 전체적으로 돌아가는 공간
- `Logics.swift`: 야구게임 돌아가는 로직 모음

세 개의 파일로 일단 나눠봤다.

**1. `main.swift`**
```swift
import Foundation

let main = BaseballGame()
main.gameStart()
```

**2. `BaseballGame.swift`**
```swift
import Foundation


class BaseballGame {
    let game = Logics()

    func gameStart() {

        while true {
            print("환영합니다! 원하시는 번호를 입력해주세요.\n1. 게임 시작하기  2. 게임 기록 보기  3. 종료하기")

            var menu : Int
            if let input = readLine(), let inputInt = Int(input) {
                menu = inputInt
            } else {
                menu = -1
            }

            switch menu {

            case 1:
                let nums = game.generateRandomNums()
                var result: (Int, Int)? = nil
                var resultStr = ""

                repeat {
                    game.count += 1
                    guard let inputs = game.receiveInputs() else { continue }

                    if let i = game.checkBallStrike(nums, inputs) {
                        result = i
                        resultStr = game.printResult(result!.0, result!.1)
                        print(resultStr)
                    }
                } while result?.1 != 3

            case 2:
                print("< 게임 기록 보기 >")
                print(game.checkLogs())

            case 3:
                print("< 숫자 야구 게임을 종료합니다 >")
                exit(0)

            default:
                print("올바른 숫자를 입력해주세요!")
            }
        }
    }
}
```

**3. `Logics.swift`**
```swift
import Foundation

class Logics{

    var count = 0
    var logs: [Int] = []

    func generateRandomNums() -> [Int] {
        let numArr = (0...9).map{$0}
        var nums = [Int]()

        repeat { nums = Array(numArr.shuffled().prefix(3))
        } while nums[0] == 0
        return nums
    }

    func receiveInputs() -> [Int]? {
        print("숫자를 입력하세요.")
        var inputs = [Int]()

        if let input = readLine() {
            if Set(input).count == 3 && input.allSatisfy({$0.isNumber}) {
                inputs = input.compactMap{Int(String($0))}
            } else {
                print("올바른 숫자를 입력해주세요!")
                return nil
            }
        }
        return inputs
    }

    func checkBallStrike(_ nums: [Int], _ inputs: [Int] ) -> (Int, Int)? {

        var ball = 0
        var strike = 0


        ball = inputs.filter {nums.contains($0)}.count
        for i in 0...2 {
            if inputs[i] == nums[i] {
                strike += 1
            }
        }
        ball -= strike

        return (ball, strike)
    }

    func printResult(_ ball: Int, _ strike: Int) -> String {
        var returnStr = [String]()

        if strike != 0 && strike != 3 {
            returnStr.append("\(strike) 스트라이크")
        }
        if ball != 0 {
            returnStr.append("\(ball) 볼")
        }
        if strike + ball == 0 {
            returnStr.append("Nothing")
        }

        if strike == 3 {
            returnStr.append("정답입니다!\n")
            logs.append(count)
            count = 0
        }
        return returnStr.joined(separator: " ")
    }


    func checkLogs() -> String {
        var logsStr = ""

        if logs.isEmpty {
            return("게임을 플레이하고 확인해보세요!")
        } else {
            for (idx, i) in logs.enumerated() {
                logsStr.append("\(idx+1)번째 게임 : 시도 횟수 - \(i)\n")
            }
        }
        return logsStr
    }
}
```

이 코드에 대한 피드백은 추후에 받아본후 추가 예정이다.


**+)**
줄글로 썼다고 부끄러워하고 있으니 + 1주차 과제처럼 클래스로 써야 할지 고민하고 있으니 현업에 계셨던 팀원분이 이런저런 얘기를 해 주셨다.

- 옛날에는 저런식으로 줄글로 썼었는데, 모듈화나 이런 이론이 코드에 적용된게 얼마 되지 않아서 좀 오래된 현업자들은 적응하고 있는 중
- func을 여러개로 나누는 것에 대한 장점과 단점이 있음 : 하나하나 쓰기 힘들어서 지피티야 도와줘...

>
**장점**
**재사용성**
- 코드 재사용: 동일한 함수가 여러 곳에서 사용될 수 있습니다. 이를 통해 코드 중복을 줄이고 유지 보수성을 높일 수 있습니다.
- 모듈화: 하나의 클래스를 여러 함수로 나누면, 각 함수가 독립적으로 작동할 수 있어 재사용이 용이합니다.
>
**가독성 및 유지 보수성**
- 가독성: 함수를 사용하면 코드를 더 작은 단위로 분리할 수 있어 코드의 가독성이 향상됩니다. 각 함수는 특정 작업을 수행하므로 함수 이름만 보고도 그 기능을 유추할 수 있습니다.
- 유지 보수성: 버그가 발생하거나 기능을 변경해야 할 때, 특정 함수만 수정하면 되므로 유지 보수가 더 쉬워집니다.
>
**단일 책임 원칙 (SRP)**
- 단일 책임: 각 함수가 하나의 작업만 수행하도록 하면, 클래스가 더 명확한 책임을 가지게 되어 SRP를 따를 수 있습니다.
>
**테스트 용이성**
- 단위 테스트: 각 함수가 독립적으로 작동하므로, 함수 단위로 테스트하기가 더 쉽습니다. 이를 통해 버그를 조기에 발견하고 수정할 수 있습니다.
>
**디버깅**
- 단위 디버깅: 작은 단위로 코드를 나누면, 특정 함수에서 문제가 발생했을 때 해당 부분만 디버깅할 수 있어 문제 해결이 더 쉽습니다.
>
**단점**
**복잡성 증가**
- 과도한 함수 분리: 너무 작은 단위로 함수를 분리하면 오히려 코드가 지나치게 복잡해질 수 있습니다. 함수 간의 호출 관계가 복잡해지고, 전체 흐름을 파악하기 어려워질 수 있습니다.
>
**성능 문제**
- 함수 호출 오버헤드: 함수 호출이 빈번하게 발생하면 성능에 영향을 줄 수 있습니다. 특히 성능이 중요한 경우에는 함수 호출 오버헤드가 문제가 될 수 있습니다.
>
**의존성 증가**
- 클래스 간 의존성: 함수가 다른 함수나 클래스를 필요로 할 때, 클래스 간 의존성이 증가할 수 있습니다. 이는 코드의 결합도를 높이고, 변경에 취약하게 만들 수 있습니다.
>
**초과 설계**
- 초과 설계 위험: 작은 프로젝트에서 필요 이상으로 클래스를 나누고 함수를 분리하면 오히려 관리가 어려워질 수 있습니다. 단순한 문제에 대해 복잡한 해결책을 도입하는 것은 피해야 합니다.

아직 모듈화나 이런거에 대한 개념이 모호하게만 있어서, 테스트나 디버깅 면에서 필요성을 매우 느꼈다.

무튼 func으로 나누는 경우의 장점과 단점은 잘 알겠는데,
클래스나 파일, 구조체, 함수 등을 어떻게 나누는 것이 일반적인지 이런거에 대한 감각이 아직 없다.
과제 제출할 때 살짝 써 놓긴 했는데 피드백에 관련 부분에 대한 조언이 있을지 기대하는 중...
없어도 혼자 공부해보고 여러개 만들어보고 깨달아야지 뭐
