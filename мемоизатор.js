/**
 * Создает мемоизированную версию переданной функции
 * @param {Function} fn - Функция, которую нужно мемоизировать
 * @returns {Function} Мемоизированная версия функции
 */
function memoize(fn) {
    // Приватный кэш для хранения результатов вычислений
    const cache = new Map();
    
    /**
     * Мемоизированная версия функции
     * @param {...any} args - Аргументы функции
     * @returns {any} Результат выполнения функции (из кэша или новый)
     */
    return function(...args) {
        // Создаем ключ для кэша на основе аргументов
        const key = JSON.stringify(args);
        
        // Если результат уже есть в кэше, возвращаем его
        if (cache.has(key)) {
            console.log(`🚀 Возвращаем результат из кэша для аргументов: ${args}`);
            return cache.get(key);
        }
        
        // Иначе вычисляем результат, сохраняем в кэш и возвращаем
        console.log(`⚡ Вычисляем результат для аргументов: ${args}`);
        const result = fn.apply(this, args);
        cache.set(key, result);
        
        return result;
    };
}

// Пример использования с разными типами функций

// 1. Простая функция умножения
function multiply(a, b) {
    return a * b;
}

const memoizedMultiply = memoize(multiply);

console.log('=== Тестирование мемоизации умножения ===');
console.log(memoizedMultiply(5, 3)); // ⚡ Вычисляем... 15
console.log(memoizedMultiply(5, 3)); // 🚀 Из кэша... 15
console.log(memoizedMultiply(2, 8)); // ⚡ Вычисляем... 16
console.log(memoizedMultiply(2, 8)); // 🚀 Из кэша... 16

// 2. Функция с одним аргументом (возведение в квадрат)
function square(n) {
    return n * n;
}

const memoizedSquare = memoize(square);

console.log('\n=== Тестирование мемоизации квадрата ===');
console.log(memoizedSquare(4)); // ⚡ Вычисляем... 16
console.log(memoizedSquare(4)); // 🚀 Из кэша... 16
console.log(memoizedSquare(5)); // ⚡ Вычисляем... 25

// 3. Функция с тремя аргументами
function sumThree(a, b, c) {
    return a + b + c;
}

const memoizedSumThree = memoize(sumThree);

console.log('\n=== Тестирование мемоизации суммы трех чисел ===');
console.log(memoizedSumThree(1, 2, 3)); // ⚡ Вычисляем... 6
console.log(memoizedSumThree(1, 2, 3)); // 🚀 Из кэша... 6
console.log(memoizedSumThree(4, 5, 6)); // ⚡ Вычисляем... 15

// 4. Функция с объектами в качестве аргументов
function processUser(user) {
    return `Пользователь: ${user.name}, Возраст: ${user.age}`;
}

const memoizedProcessUser = memoize(processUser);

console.log('\n=== Тестирование мемоизации с объектами ===');
const user1 = { name: 'Alice', age: 25 };
const user2 = { name: 'Bob', age: 30 };

console.log(memoizedProcessUser(user1)); // ⚡ Вычисляем...
console.log(memoizedProcessUser(user1)); // 🚀 Из кэша...
console.log(memoizedProcessUser(user2)); // ⚡ Вычисляем...

// Демонстрация работы с рекурсивной функцией (числа Фибоначчи)
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// Мемоизированная версия Фибоначчи
const memoizedFibonacci = memoize(function(n) {
    if (n <= 1) return n;
    return memoizedFibonacci(n - 1) + memoizedFibonacci(n - 2);
});

console.log('\n=== Сравнение производительности (Фибоначчи) ===');

console.time('Обычная функция Фибоначчи (n=35)');
console.log('Результат:', fibonacci(35));
console.timeEnd('Обычная функция Фибоначчи (n=35)');

console.time('Мемоизированная функция Фибоначчи (n=35)');
console.log('Результат:', memoizedFibonacci(35));
console.timeEnd('Мемоизированная функция Фибоначчи (n=35)');

console.time('Мемоизированная функция Фибоначчи - второй вызов (n=35)');
console.log('Результат:', memoizedFibonacci(35));
console.timeEnd('Мемоизированная функция Фибоначчи - второй вызов (n=35)');