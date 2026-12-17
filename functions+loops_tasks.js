// 1

function sumNumbers(number1, number2) {
    return number1 + number2;
}

console.log(sumNumbers(5, 10));

// 2

function checkNumber(num1) {
    if (num1 % 2 === 0) {
        return "Число парне";
    } else {
        return "Число непарне";
    }
}

console.log(checkNumber(7));
console.log(checkNumber(8));

// 3

function printNumbers(n) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
}

printNumbers(5);

// 4

function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

console.log(calculateSum(5));

// 5

function multiplicationTable(n) {
    for (let i = 1; i <= 10; i++) {
        let row = "";
        row += `${n} * ${i} = ${n * i}`;
        console.log(row);
    }
}

multiplicationTable(5);

// 6

function countEvenNumbers(n) {
    let count = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            count++;
        }
    }
    return count;
}

console.log(countEvenNumbers(20));

// 7

function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log(factorial(5));

// 8 

function reverseNumber(num) {
    let reversed = 0;
    while (num >= 1) {
        let lastNumber = num % 10; // 5
        num = Math.floor(num / 10); // 1234
        reversed = reversed * 10 + lastNumber;
    }
    return reversed;
}

console.log(reverseNumber(12345));

// 9

function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i < num; i++) {
        if (num % i == 0) {
            return false;
        }
    }
    return true;
}

console.log(isPrime(2));
console.log(isPrime(7));
console.log(isPrime(10));
console.log(isPrime(1));
console.log(isPrime(13));