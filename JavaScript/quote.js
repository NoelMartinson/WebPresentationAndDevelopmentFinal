async function loadQuote() {
    try {
        const response = await fetch("https://zenquotes.io/api/random");
        const data = await response.json();

        const quote = data[0].q;
        const author = data[0].a;

        document.getElementById("quote").textContent = `"${quote}"`;
        document.getElementById("author").textContent = `– ${author}`;
    } catch (error) {
        console.error("Failed to fetch quote:", error);
        document.getElementById("quote").textContent = "Couldn't load quote.";
    }
}

loadQuote();
