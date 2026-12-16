const weatherForm = document.getElementById("weather-form");

if (weatherForm) {
  const cityInput = document.getElementById("weather-city");
  const cityError = document.getElementById("weather-city-error");
  const submitButton = document.getElementById("weather-submit");
  const weatherStatus = document.getElementById("weather-status");
  const weatherOutput = document.getElementById("weather-output");
  const weatherLocation = document.getElementById("weather-location");
  const weatherCondition = document.getElementById("weather-condition");
  const weatherTemperature = document.getElementById("weather-temperature");
  const weatherFeelsLike = document.getElementById("weather-feels-like");
  const weatherHumidity = document.getElementById("weather-humidity");
  const weatherRange = document.getElementById("weather-range");
  const weatherDescriptions = new Map([
    [0, "Clear sky"],
    [1, "Mainly clear"],
    [2, "Partly cloudy"],
    [3, "Overcast"],
    [45, "Fog"],
    [48, "Rime fog"],
    [51, "Light drizzle"],
    [53, "Moderate drizzle"],
    [55, "Dense drizzle"],
    [56, "Light freezing drizzle"],
    [57, "Dense freezing drizzle"],
    [61, "Light rain"],
    [63, "Moderate rain"],
    [65, "Heavy rain"],
    [66, "Light freezing rain"],
    [67, "Heavy freezing rain"],
    [71, "Light snow"],
    [73, "Moderate snow"],
    [75, "Heavy snow"],
    [77, "Snow grains"],
    [80, "Light rain showers"],
    [81, "Moderate rain showers"],
    [82, "Heavy rain showers"],
    [85, "Light snow showers"],
    [86, "Heavy snow showers"],
    [95, "Thunderstorm"],
    [96, "Thunderstorm with light hail"],
    [99, "Thunderstorm with heavy hail"]
  ]);

  if (
    !cityInput ||
    !cityError ||
    !submitButton ||
    !weatherStatus ||
    !weatherOutput ||
    !weatherLocation ||
    !weatherCondition ||
    !weatherTemperature ||
    !weatherFeelsLike ||
    !weatherHumidity ||
    !weatherRange
  ) {
    throw new Error("The weather project is missing a required element.");
  }

  function formatTemperature(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error("The weather service returned an invalid temperature.");
    }
    return `${Math.round(value)} °F`;
  }

  function getWeatherDescription(code) {
    return weatherDescriptions.get(code) || "Conditions unavailable";
  }

  async function loadWeather(city) {
    const geocodingParameters = new URLSearchParams({
      name: city,
      count: "1",
      language: "en",
      format: "json"
    });
    const geocodingResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?${geocodingParameters}`
    );
    if (!geocodingResponse.ok) {
      throw new Error(`Location lookup failed (${geocodingResponse.status}).`);
    }

    const geocodingData = await geocodingResponse.json();
    const location = geocodingData.results && geocodingData.results[0];
    if (!location) {
      weatherStatus.textContent = `No city found for "${city}". Try another name.`;
      return;
    }

    const forecastParameters = new URLSearchParams({
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code",
      daily: "temperature_2m_max,temperature_2m_min",
      temperature_unit: "fahrenheit",
      forecast_days: "1",
      timezone: "auto"
    });
    const forecastResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?${forecastParameters}`
    );
    if (!forecastResponse.ok) {
      throw new Error(`Weather lookup failed (${forecastResponse.status}).`);
    }

    const forecast = await forecastResponse.json();
    const current = forecast.current;
    const daily = forecast.daily;
    if (
      !current ||
      !daily ||
      !Array.isArray(daily.temperature_2m_max) ||
      !Array.isArray(daily.temperature_2m_min) ||
      typeof current.relative_humidity_2m !== "number"
    ) {
      throw new Error("The weather service returned incomplete forecast data.");
    }

    const locationParts = [location.name, location.admin1, location.country].filter(Boolean);
    const displayLocation = locationParts
      .filter((part, index) => locationParts.indexOf(part) === index)
      .join(", ");

    weatherLocation.textContent = displayLocation || city;
    weatherCondition.textContent = getWeatherDescription(current.weather_code);
    weatherTemperature.textContent = formatTemperature(current.temperature_2m);
    weatherFeelsLike.textContent = formatTemperature(current.apparent_temperature);
    weatherHumidity.textContent = `${current.relative_humidity_2m}%`;
    weatherRange.textContent = `${formatTemperature(daily.temperature_2m_max[0])} / ${formatTemperature(daily.temperature_2m_min[0])}`;
    weatherOutput.hidden = false;
    weatherStatus.textContent = `Weather loaded for ${weatherLocation.textContent}.`;
  }

  weatherForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (!city) {
      cityInput.setAttribute("aria-invalid", "true");
      cityError.textContent = "Enter a city or town.";
      cityError.hidden = false;
      weatherOutput.hidden = true;
      weatherStatus.textContent = "Enter a city or town to look up the weather.";
      cityInput.focus();
      return;
    }

    cityInput.setAttribute("aria-invalid", "false");
    cityError.textContent = "";
    cityError.hidden = true;
    weatherOutput.hidden = true;
    weatherStatus.textContent = `Looking up weather for ${city}...`;
    submitButton.disabled = true;

    try {
      await loadWeather(city);
    } catch {
      weatherStatus.textContent = "Weather could not be loaded. Check your connection and try again.";
    } finally {
      submitButton.disabled = false;
    }
  });

  cityInput.addEventListener("input", () => {
    if (cityInput.value.trim()) {
      cityInput.setAttribute("aria-invalid", "false");
      cityError.textContent = "";
      cityError.hidden = true;
    }
  });

  weatherForm.noValidate = true;
}
