async function loadData(url) {
    const result = { data: [], isLoading: true, error: null };

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('HTTP error: ' + response.status);
        }
        result.data = await response.json();
    } catch (error) {
        result.error = error;
    } finally {
        result.isLoading = false;
    }

    return result;
}

module.exports = { loadData };
