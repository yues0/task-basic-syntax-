export function romanToInteger(str) {
    let result = 0;

    // Словарь для перевода римских символов в числа
    const romanMap = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };

    // Проходим по строке циклом
    for (let i = 0; i < str.length; i++) {
        const current = romanMap[str[i]];
        const next = romanMap[str[i + 1]];

        // Если текущий символ меньше следующего, вычитаем его (например, IV = 4)
        if (next && current < next) {
            result -= current;
        } else {
            // Иначе прибавляем
            result += current;
        }
    }

    return result;
}
