const bcrypt = require('bcrypt');

const passwords = Array.from({ length: 13 }, (_, index) => `password${index + 1}`);
const saltRounds = 10;

async function encryptPasswords() {
    const start = Date.now();

    const results = await Promise.all(
        passwords.map(async (password) => {
            const begin = Date.now();
            const hash = await bcrypt.hash(password, saltRounds);
            return { password, hash, time: Date.now() - begin };
        })
    );

    results.forEach((item, index) => {
        console.log(`${index + 1}) ${item.password} -> ${item.hash} (${item.time} мс)`);
    });

    console.log(`Общее время шифрования: ${Date.now() - start} мс`);
    console.log(
        'Вывод: время хеширования зависит от числа раундов соли (10), а не от длины пароля. ' +
            'Пароли хешировались одновременно через Promise.all, но пул потоков libuv по умолчанию ' +
            'содержит 4 потока, поэтому 13 задач выполнялись партиями — из-за очереди и загрузки ' +
            'процессора время у паролей получилось разным.'
    );
}

encryptPasswords();

// Вывод о времени: bcrypt считает хеш в пуле потоков libuv (по умолчанию 4 потока),
// поэтому 13 паролей обрабатываются не строго одновременно, а партиями примерно по 4.
// Время одного хеша определяется числом раундов соли (10), а не самим паролем;
// разброс значений связан с очередью задач в пуле потоков и загрузкой процессора.
