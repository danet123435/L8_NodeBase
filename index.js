require('dotenv').config({ quiet: true });

const { showOSInfoWithAccess, isFreeMemoryMoreThan4GB } = require('./os');

console.log('Имя:', process.env.FIRST_NAME);
console.log('Фамилия:', process.env.LAST_NAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.LIST_NUMBER);
console.log('Режим работы приложения:', process.env.MODE);

showOSInfoWithAccess();
console.log('Свободная память больше 4 GB:', isFreeMemoryMoreThan4GB());
