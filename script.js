document.getElementById("getWeatherBtn").addEventListener("click", function () {
    const city = document.getElementById("cityInput").value.trim();
    const apiKey = "0da421e6ebff65392778f7fecab00781"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    if (!city) {
        document.getElementById("cityName").textContent = "Please enter a city name";
        document.getElementById("temperature").textContent = "";
        document.getElementById("condition").textContent = "";
        return;
    }

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === 200) {
                document.getElementById("cityName").textContent = data.name;
                document.getElementById("temperature").textContent = `Temperature: ${data.main.temp} °C`;
                document.getElementById("condition").textContent = `Condition: ${data.weather[0].description}`;
            } else {
                document.getElementById("cityName").textContent = "City not found";
                document.getElementById("temperature").textContent = "";
                document.getElementById("condition").textContent = "";
            }
        })
        .catch(error => {
            console.error("Error fetching weather:", error);
            document.getElementById("cityName").textContent = "Something went wrong";
            document.getElementById("temperature").textContent = "";
            document.getElementById("condition").textContent = "";
        });
});
