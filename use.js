const { loadData } = require('./modules/loadData');
const { sortStrings } = require('./modules/sortStrings');
const { createFolder, writeFile } = require('./modules/fileSystem');

async function main() {
    const { data: users, error } = await loadData('https://jsonplaceholder.typicode.com/users');

    if (error) {
        console.error('Ошибка загрузки пользователей:', error.message);
        return;
    }

    const names = sortStrings(users.map((user) => user.name));
    const emails = names.map((name) => users.find((user) => user.name === name).email);

    await createFolder('users');
    await writeFile('users/names.txt', names.join('\n'));
    await writeFile('users/emails.txt', emails.join('\n'));

    console.log('Файлы users/names.txt и users/emails.txt созданы');
}

main();
