const API_KEY = "3267f0cb6bcc4c888f21531c96fefa6b";
const form = document.getElementById("weatherForm");
const result = document.getElementById("weatherResult");
const cityButtons = document.querySelectorAll(".cities button");

async function getWeather(lat, lon) {
  try {
    const response = await fetch(
      `https://api.weatherbit.io/v2.0/current?lat=${lat}&lon=${lon}&key=${API_KEY}&lang=ru`
    );

    if (!response.ok) throw new Error("Ошибка получения данных");

    const data = await response.json();
    showWeather(data);
  } catch (error) {
    result.innerHTML = `<p style="color:red;">Ошибка: ${error.message}</p>`;
    document.body.className = "";
  }
}

function showWeather(data) {
  const weather = data.data[0];
  const city = weather.city_name;
  const temp = Math.round(weather.temp);
  const desc = weather.weather.description;
  const icon = `https://www.weatherbit.io/static/img/icons/${weather.weather.icon}.png`;

  result.innerHTML = `
    <h2>${city}</h2>
    <p>${temp}°C, ${desc}</p>
    <img src="${icon}" alt="${desc}">
  `;

  document.body.className = "";

  if (desc.toLowerCase().includes("дожд")) {
    document.body.classList.add("rainy");
  } else if (desc.toLowerCase().includes("облач")) {
    document.body.classList.add("cloudy");
  } else {
    document.body.classList.add("sunny");
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const lat = document.getElementById("latitude").value;
  const lon = document.getElementById("longitude").value;
  if (isNaN(lat) || isNaN(lon)) {
    result.innerHTML = `<p style="color:red;">Введите корректные координаты</p>`;
    return;
  }
  getWeather(lat, lon);
});

cityButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const lat = btn.dataset.lat;
    const lon = btn.dataset.lon;
    getWeather(lat, lon);
  });
});
