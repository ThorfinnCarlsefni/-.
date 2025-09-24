/**
 * Создает объект счетчика с приватным значением
 * @returns {Object} Объект с методами для работы со счетчиком
 */
function createCounter() {
    // Приватная переменная - недоступна извне
    let count = 0;
    
    // Возвращаем объект с методами, которые имеют доступ к count через замыкание
    return {
        /**
         * Увеличивает счетчик на 1 и возвращает новое значение
         * @returns {number} Текущее значение счетчика после увеличения
         */
        increment: function() {
            count++;
            return count;
        },
        
        /**
         * Уменьшает счетчик на 1 и возвращает новое значение
         * @returns {number} Текущее значение счетчика после уменьшения
         */
        decrement: function() {
            count--;
            return count;
        },
        
        /**
         * Возвращает текущее значение счетчика
         * @returns {number} Текущее значение счетчика
         */
        getValue: function() {
            return count;
        },
        
        /**
         * Сбрасывает счетчик в начальное значение (0)
         * @returns {number} Значение счетчика после сброса (0)
         */
        reset: function() {
            count = 0;
            return count;
        }
    };
}

// Пример использования
console.log('=== Тестирование функции-счетчика ===');

const counter = createCounter();

console.log('Начальное значение:', counter.getValue()); // 0

console.log('После increment():', counter.increment()); // 1
console.log('После increment():', counter.increment()); // 2
console.log('После increment():', counter.increment()); // 3

console.log('После decrement():', counter.decrement()); // 2

console.log('Текущее значение:', counter.getValue()); // 2

console.log('После reset():', counter.reset()); // 0
console.log('После reset():', counter.getValue()); // 0

// Попытка прямого доступа к count - не сработает
console.log('Прямой доступ к count:', counter.count); // undefined

// Создаем второй независимый счетчик
console.log('\n=== Второй независимый счетчик ===');
const counter2 = createCounter();
console.log('counter2 после increment():', counter2.increment()); // 1
console.log('counter2 после increment():', counter2.increment()); // 2
console.log('counter1 значение:', counter.getValue()); // 0 (не изменился)