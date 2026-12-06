async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}

function formatResult(data) {
    if (!data) return "Could not load the data. Check your connection and try again.";
    return `${data.name} - ${data.email}`;
}