require('dotenv').config({ quiet: true });
const os = require('os');

function showOSInfo() {
    console.log('Платформа:', os.platform());
    console.log('Свободная память:', (os.freemem() / 1024 ** 3).toFixed(2), 'GB');
    console.log('Главная директория:', os.homedir());
    console.log('Имя компьютера:', os.hostname());
    console.log('Сетевые интерфейсы:', os.networkInterfaces());
}

function isFreeMemoryMoreThan4GB() {
    return os.freemem() > 4 * 1024 ** 3;
}

function showOSInfoWithAccess() {
    if (process.env.ACCESS_MODE === 'admin') {
        showOSInfo();
    } else {
        console.log('Режим доступа не позволяет вывести информацию об ОС (нужен ACCESS_MODE=admin)');
    }
}

if (require.main === module) {
    showOSInfoWithAccess();
    console.log('Свободная память больше 4 GB:', isFreeMemoryMoreThan4GB());
}

module.exports = { showOSInfo, isFreeMemoryMoreThan4GB, showOSInfoWithAccess };
