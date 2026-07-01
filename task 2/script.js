async function downloadSong() {

    const link = document.getElementById("spotifyLink").value;

    if (link === "") {
        alert("Please enter Spotify URL");
        return;
    }

    const url = "YOUR_RAPIDAPI_ENDPOINT";

    const options = {
        method: 'POST',
        headers: {
            'X-RapidAPI-Key': 'YOUR_API_KEY',
            'X-RapidAPI-Host': 'YOUR_API_HOST',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            url: link
        })
    };

    try {
        const response = await fetch(url, options);
        const data = await response.json();

        document.getElementById("result").innerHTML =
            `<a href="${data.download_url}" target="_blank">
            Download Song
        </a>`;
    } catch (error) {
        alert("Something went wrong!");
        console.log(error);
    }
}
console.log("JavaScript Connected Successfully");
alert("JS Connected");