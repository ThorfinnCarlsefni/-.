/**
 * Каррирует переданную функцию
 * @param {Function} fn - Функция для каррирования
 * @returns {Function} Каррированная версия функции
 */
function curry(fn) {
    /**
     * Рекурсивная функция для накопления аргументов
     * @param {Array} accumulatedArgs - Накопленные аргументы
     * @returns {Function|any} Функцию или результат выполнения
     */
    return function curried(...accumulatedArgs) {
        // Если накоплено достаточно аргументов, вызываем исходную функцию
        if (accumulatedArgs.length >= fn.length) {
            return fn.apply(this, accumulatedArgs);
        } else {
            // Иначе возвращаем функцию, ожидающую следующие аргументы
            return function(...nextArgs) {
                return curried.apply(this, accumulatedArgs.concat(nextArgs));
            };
        }
    };
}

/**
 * Альтернативная реализация с использованием стрелочных функций (более краткая)
 * @param {Function} fn - Функция для каррирования
 * @returns {Function} Каррированная версия функции
 */
const curryArrow = (fn) => {
    const curried = (...args) => {
        return args.length >= fn.length 
            ? fn(...args)
            : (...nextArgs) => curried(...args, ...nextArgs);
    };
    return curried;
};

// Пример использования

// 1. Функция с тремя аргументами
function multiplyThreeNumbers(a, b, c) {
    return a * b * c;
}

const curriedMultiply = curry(multiplyThreeNumbers);

console.log('=== Тестирование каррирования умножения трех чисел ===');

// Все возможные способы вызова
console.log('curriedMultiply(2)(3)(4):', curriedMultiply(2)(3)(4)); // 24
console.log('curriedMultiply(2, 3)(4):', curriedMultiply(2, 3)(4)); // 24
console.log('curriedMultiply(2)(3, 4):', curriedMultiply(2)(3, 4)); // 24
console.log('curriedMultiply(2, 3, 4):', curriedMultiply(2, 3, 4)); // 24

// 2. Функция с четырьмя аргументами
function sumFourNumbers(a, b, c, d) {
    return a + b + c + d;
}

const curriedSum = curry(sumFourNumbers);

console.log('\n=== Тестирование каррирования суммы четырех чисел ===');
console.log('curriedSum(1)(2)(3)(4):', curriedSum(1)(2)(3)(4)); // 10
console.log('curriedSum(1, 2)(3, 4):', curriedSum(1, 2)(3, 4)); // 10
console.log('curriedSum(1)(2, 3, 4):', curriedSum(1)(2, 3, 4)); // 10

// 3. Практический пример: создание специализированных функций
function createGreeting(greeting, name, punctuation) {
    return `${greeting}, ${name}${punctuation}`;
}

const curriedGreeting = curry(createGreeting);

// Создаем специализированные функции
const sayHello = curriedGreeting('Hello');
const sayHelloToJohn = sayHello('John');
const sayHelloToJohnExcited = sayHelloToJohn('!');

console.log('\n=== Практический пример: создание приветствий ===');
console.log('sayHelloToJohnExcited:', sayHelloToJohnExcited); // "Hello, John!"

// Или более коротко
const greeting = curriedGreeting('Hi')('Alice')('!');
console.log('Короткая форма:', greeting); // "Hi, Alice!"

// 4. Пример с стрелочными функциями
const add = (a, b, c) => a + b + c;
const curriedAdd = curryArrow(add);

console.log('\n=== Тестирование с стрелочными функциями ===');
console.log('curriedAdd(1)(2)(3):', curriedAdd(1)(2)(3)); // 6
console.log('curriedAdd(1, 2)(3):', curriedAdd(1, 2)(3)); // 6

// 5. Продвинутый пример: композиция функций
const multiplyBy = (x) => (y) => x * y;
const add5 = (x) => x + 5;

// Каррированная функция для композиции
const compose = curry((f, g, x) => f(g(x)));

const multiplyBy2AndAdd5 = compose(add5, multiplyBy(2));

console.log('\n=== Пример композиции функций ===');
console.log('multiplyBy2AndAdd5(10):', multiplyBy2AndAdd5(10)); // 25

// 6. Тестирование edge cases
function oneArgFunction(x) {
    return x * 10;
}

function noArgsFunction() {
    return 42;
}

const curriedOneArg = curry(oneArgFunction);
const curriedNoArgs = curry(noArgsFunction);

console.log('\n=== Тестирование граничных случаев ===');
console.log('Функция с одним аргументом:', curriedOneArg(5)); // 50
console.log('Функция без аргументов:', curriedNoArgs()); // 42

// Демонстрация сохранения контекста
const calculator = {
    prefix: 'Result:',
    calculate: function(a, b, c) {
        return `${this.prefix} ${a + b + c}`;
    }
};

calculator.curriedCalculate = curry(calculator.calculate).bind(calculator);

console.log('\n=== Тестирование контекста this ===');
console.log(calculator.curriedCalculate(1)(2)(3)); // "Result: 6"