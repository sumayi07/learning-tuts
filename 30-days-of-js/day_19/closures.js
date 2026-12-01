// day 19

// level 1

function outerFunction() {

    let count = 0

    function innerFunction() {
        count++
        return count
    }

    return innerFunction
}

const iterate = outerFunction()

console.log(iterate())
console.log(iterate())
console.log(iterate())

// level 2

const timer = () => {

    let time = 0

    const increase = () => {
        time += 10
        return time
    }

    const decrease = () => {
        
        time -= 10

        if (time < 0) {
            time = 0
        }

        return time
    }

    const reset = () => {
        time = 0
        return time
    }

    return {
        increase:increase(),
        decrease:decrease(),
        reset:reset()
    }
}

const t = timer()

console.log(t.increase)
console.log(t.increase)
console.log(t.decrease)
console.log(t.reset)