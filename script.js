const apiKey = "dd4f1d4c7f144f6ffede3d2741cd8ccd";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loader = document.getElementById("loader");
const error = document.getElementById("error");

const card = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");
const icon = document.getElementById("weatherIcon");

searchBtn.addEventListener("click", getWeather);

async function getWeather(){

const city = cityInput.value;
let history = JSON.parse(localStorage.getItem("history")) || [];

if (!history.includes(city)) {
  history.push(city);
}

localStorage.setItem("history", JSON.stringify(history));
if(city === ""){
error.textContent = "Enter a city name";
error.classList.remove("hidden");
return;
}

try{

loader.classList.remove("hidden");
error.classList.add("hidden");
card.classList.add("hidden");

const res = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

if(!res.ok){
throw new Error("City not found");
}

const data = await res.json();
const weatherType = data.weather[0].main.toLowerCase();
document.body.className = weatherType;
cityName.textContent = data.name;
temperature.textContent = data.main.temp + "°C";
humidity.textContent = data.main.humidity;
wind.textContent = data.wind.speed;
condition.textContent = data.weather[0].description;

const iconCode = data.weather[0].icon;
icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

loader.classList.add("hidden");
card.classList.remove("hidden");

}catch(err){

loader.classList.add("hidden");
error.textContent = "City not found";
error.classList.remove("hidden");

}

}
cityInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    getWeather();
  }
});
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(showPosition);
}

async function showPosition(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  try {

    loader.classList.remove("hidden");

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    cityName.textContent = data.name;
    temperature.textContent = data.main.temp + "°C";
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;
    condition.textContent = data.weather[0].description;

    const iconCode = data.weather[0].icon;
    icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    loader.classList.add("hidden");
    card.classList.remove("hidden");

  } catch (err) {
    loader.classList.add("hidden");
  }
}