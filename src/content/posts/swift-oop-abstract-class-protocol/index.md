---
title: "[내배캠][Swift] 객체지향, 추상화 클래스, 프로토콜 공부"
published: 2024-06-05T03:00:48.810Z
description: "[과제] 객체지향 적용한 계산기 만들어보기: 1. 임의로 추상화 클래스 생성 / 2. 프로토콜 생성"
image: "./6fb20f077d73.webp"
tags: ["swift","객체지향","과제","내배캠"]
category: ["note","부트캠프"]
series: "부트캠프"
source: "https://velog.io/@palrang22/Swift-객체지향-추상화-클래스-프로토콜-공부"
lineBreaks: true
draft: false
---
### 4-1. 추상화 클래스

```swift

class AbstractOperation {
    func eval(firstNum: Double, secondNum: Double) -> Double {
        return 0
    }
}

class AddOperation: AbstractOperation {
    override func eval(firstNum: Double, secondNum: Double) -> Double {
        return firstNum + secondNum
    }
}

class SubstractOperation: AbstractOperation {
    override func eval(firstNum: Double, secondNum: Double) -> Double {
        return firstNum - secondNum
    }
}

class MultiplyOperation: AbstractOperation {
    override func eval(firstNum: Double, secondNum: Double) -> Double {
        return firstNum * secondNum
    }
}

class DivideOperation: AbstractOperation {
    override func eval(firstNum: Double, secondNum: Double) -> Double {
        return firstNum - secondNum
    }
}

class Calculator {
    
    var evaluation: AbstractOperation
    init(evaluation: AbstractOperation) {
        self.evaluation = evaluation
    }
    
    func evaluate(op: String, firstNumber: Double, secondNumber: Double) -> Double {
        switch op {
        case "+":
            evaluation = AddOperation()
        case "-":
            evaluation = SubstractOperation()
        case "*":
            evaluation = MultiplyOperation()
        case "/":
            evaluation = DivideOperation()
        default:
            0
        }
        return evaluation.eval(firstNum: firstNumber, secondNum: secondNumber)
    }
}

let calculateSample = Calculator(evaluation: AbstractOperation())

calculateSample.evaluate(op: "+", firstNumber: 5.2, secondNumber: 3.8)
calculateSample.evaluate(op: "-", firstNumber: 5.2, secondNumber: 3.8)
calculateSample.evaluate(op: "*", firstNumber: 5.2, secondNumber: 3.8)
calculateSample.evaluate(op: "/", firstNumber: 5.2, secondNumber: 3.8)
```

### 4-2. 프로토콜 사용
```swift
protocol AbstractOperation {
    func eval(firstNum: Double, secondNum: Double) -> Double
}

class AddOperation: AbstractOperation {
    func eval(firstNum: Double, secondNum: Double) -> Double {
        return firstNum + secondNum
    }
}

class SubstractOperation: AbstractOperation {
    func eval(firstNum: Double, secondNum: Double) -> Double {
        return firstNum - secondNum
    }
}

class MultiplyOperation: AbstractOperation {
     func eval(firstNum: Double, secondNum: Double) -> Double {
        return firstNum * secondNum
    }
}

class DivideOperation: AbstractOperation {
    func eval(firstNum: Double, secondNum: Double) -> Double {
        return firstNum - secondNum
    }
}

class Calculator {
    
    var evaluation: AbstractOperation?
    
    init() {
        self.evaluation = nil
    }
    
    func evaluate(op: String, firstNumber: Double, secondNumber: Double) -> Double {
        switch op {
        case "+":
            evaluation = AddOperation()
        case "-":
            evaluation = SubstractOperation()
        case "*":
            evaluation = MultiplyOperation()
        case "/":
            evaluation = DivideOperation()
        default:
            0
        }
        guard let evaluation = evaluation else {
            fatalError("값을 넣으세요")
        }
        
        return evaluation.eval(firstNum: firstNumber, secondNum: secondNumber)
    }
}

let calculateSample = Calculator()

calculateSample.evaluate(op: "+", firstNumber: 5.2, secondNumber: 3.8)
calculateSample.evaluate(op: "-", firstNumber: 5.2, secondNumber: 3.8)
calculateSample.evaluate(op: "*", firstNumber: 5.2, secondNumber: 3.8)
calculateSample.evaluate(op: "/", firstNumber: 5.2, secondNumber: 3.8)
```
