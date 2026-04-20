const btn = document.getElementById("btn").addEventListener("click", () => {
    getweather();
});

document.getElementById("Search").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getweather();
    }
})

function getweather() {
    var cityName = document.getElementById("Search").value;
    var apiKey = "8618079938c0f11b1613e63fb2afb2bb";
    var url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName},NO&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log(data);

            if (data.message === "city not found") {
                alert("City not found")
                document.getElementById("temp").innerHTML = "City not found";
                document.getElementById("vær").innerHTML = "City not found";
                document.getElementById("minMax").innerHTML = "City not found";
                document.getElementById("wind").innerHTML = "City not found";
            } else if (cityName.toLowerCase().trim() === data.name.toLowerCase().trim()) {
                document.getElementById("temp").innerHTML = data.main.temp;
                document.getElementById("vær").innerHTML = data.weather[0].description;
                document.getElementById("minMax").innerHTML = `${data.main.temp_min} / ${data.main.temp_max}`;
                document.getElementById("wind").innerHTML = `${data.wind.speed} m/s`;
            }
        });
}