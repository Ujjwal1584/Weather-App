async function getWeather(){

let city = document.getElementById("city").value;

let apiKey = "b69b7f0d42e142275a261f22928c1c53";

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

let response = await fetch(url);

let data = await response.json();

let weather = `
<h3>${data.name}</h3>
<p>Temperature: ${data.main.temp} °C</p>
<p>Humidity: ${data.main.humidity}%</p>
<p>Weather: ${data.weather[0].description}</p>
`;

document.getElementById("weatherResult").innerHTML = weather;

}