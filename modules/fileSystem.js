const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const SERVICE_ITEMS = ['.git', '.gitignore', 'node_modules', 'package.json', 'package-lock.json'];

function resolvePath(targetPath) {
    return path.isAbsolute(targetPath) ? targetPath : path.join(PROJECT_ROOT, targetPath);
}

function isServiceItem(name) {
    return SERVICE_ITEMS.includes(name);
}

function removeNoise(text) {
    return text.replace(/\d/g, '').toLowerCase();
}

function normalizePath(fullPath) {
    return path.relative(PROJECT_ROOT, fullPath).split(path.sep).join('/');
}

// Синхронные функции

function writeFileSync(filePath, data) {
    fs.writeFileSync(resolvePath(filePath), data, 'utf8');
}

function readFileSync(filePath) {
    return fs.readFileSync(resolvePath(filePath), 'utf8');
}

function updateFileSync(filePath, data) {
    const fullPath = resolvePath(filePath);
    fs.truncateSync(fullPath, 0);
    fs.writeFileSync(fullPath, data, 'utf8');
}

function deleteFileContentSync(filePath) {
    fs.truncateSync(resolvePath(filePath), 0);
}

function cleanFileSync(filePath) {
    const fullPath = resolvePath(filePath);
    const content = fs.readFileSync(fullPath, 'utf8');
    fs.writeFileSync(fullPath, removeNoise(content), 'utf8');
}

function copyFileSync(source, destination) {
    fs.copyFileSync(resolvePath(source), resolvePath(destination));
}

function createFolderSync(folderPath) {
    fs.mkdirSync(resolvePath(folderPath), { recursive: true });
}

function deleteFolderSync(folderPath) {
    fs.rmSync(resolvePath(folderPath), { recursive: true, force: true });
}

function getAllFilesSync(dir = PROJECT_ROOT, result = []) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
        if (dir === PROJECT_ROOT && isServiceItem(entry.name)) {
            continue;
        }
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            getAllFilesSync(fullPath, result);
        } else {
            result.push(normalizePath(fullPath));
        }
    }

    return result;
}

function clearProjectSync() {
    const entries = fs.readdirSync(PROJECT_ROOT, { withFileTypes: true });

    for (const entry of entries) {
        if (isServiceItem(entry.name)) {
            continue;
        }
        fs.rmSync(path.join(PROJECT_ROOT, entry.name), { recursive: true, force: true });
    }
}

// Асинхронные функции

async function writeFile(filePath, data) {
    await fs.promises.writeFile(resolvePath(filePath), data, 'utf8');
}

async function readFile(filePath) {
    return fs.promises.readFile(resolvePath(filePath), 'utf8');
}

async function updateFile(filePath, data) {
    const fullPath = resolvePath(filePath);
    await fs.promises.truncate(fullPath, 0);
    await fs.promises.writeFile(fullPath, data, 'utf8');
}

async function deleteFileContent(filePath) {
    await fs.promises.truncate(resolvePath(filePath), 0);
}

async function cleanFile(filePath) {
    const fullPath = resolvePath(filePath);
    const content = await fs.promises.readFile(fullPath, 'utf8');
    await fs.promises.writeFile(fullPath, removeNoise(content), 'utf8');
}

async function copyFile(source, destination) {
    await fs.promises.copyFile(resolvePath(source), resolvePath(destination));
}

async function createFolder(folderPath) {
    await fs.promises.mkdir(resolvePath(folderPath), { recursive: true });
}

async function deleteFolder(folderPath) {
    await fs.promises.rm(resolvePath(folderPath), { recursive: true, force: true });
}

async function getAllFiles(dir = PROJECT_ROOT) {
    const result = [];
    const entries = await fs.promises.readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
        if (dir === PROJECT_ROOT && isServiceItem(entry.name)) {
            continue;
        }
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            const nested = await getAllFiles(fullPath);
            result.push(...nested);
        } else {
            result.push(normalizePath(fullPath));
        }
    }

    return result;
}

async function clearProject() {
    const entries = await fs.promises.readdir(PROJECT_ROOT, { withFileTypes: true });

    for (const entry of entries) {
        if (isServiceItem(entry.name)) {
            continue;
        }
        await fs.promises.rm(path.join(PROJECT_ROOT, entry.name), { recursive: true, force: true });
    }
}

if (require.main === module) {
    getAllFilesSync().forEach((file) => console.log(file));
}

module.exports = {
    writeFileSync,
    readFileSync,
    updateFileSync,
    deleteFileContentSync,
    cleanFileSync,
    copyFileSync,
    createFolderSync,
    deleteFolderSync,
    getAllFilesSync,
    clearProjectSync,
    writeFile,
    readFile,
    updateFile,
    deleteFileContent,
    cleanFile,
    copyFile,
    createFolder,
    deleteFolder,
    getAllFiles,
    clearProject,
};
