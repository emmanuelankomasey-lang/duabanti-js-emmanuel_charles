async function fetchData(url) {
    try {
        // await is needed because fetch takes time; without it we would have a Promise, not the data.
        const response = await fetch(url);
        
        if (response.status === 404) {
            throw new Error("Resource not found (404)");
        }
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        return null;
    }
}

function formatResult(data) {
    if (!data) return "Could not load the data. Check your connection and try again.";
    return `${data.name} - ${data.email}`;
}

async function main() {
    console.log("Loading...");
    const data = await fetchData("https://jsonplaceholder.typicode.com/users/1");
    console.log(formatResult(data));
}

main();