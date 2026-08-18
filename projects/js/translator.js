async function translateText() {

    const text = document.getElementById("text").value;

    const source = document.getElementById("source").value;

    const target = document.getElementById("target").value;

    const url =
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("result").innerText =
            data.responseData.translatedText;

    } catch (error) {
        document.getElementById("result").innerText =
            "Translation failed!";
    }
}