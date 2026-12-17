function sortStrings(strings) {
    return [...strings].sort((a, b) => {
        const first = a.replace(/\s+/g, '').toLowerCase();
        const second = b.replace(/\s+/g, '').toLowerCase();
        return first.localeCompare(second);
    });
}

module.exports = { sortStrings };
