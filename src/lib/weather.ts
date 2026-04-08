const API_KEY = "68f57c627730a6f8d94c5e134104c97c";

export async function getWeatherByDistrict(district: string) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${district},IN&units=metric&appid=${API_KEY}`
    );

    const data = await res.json();

    console.log("Weather API Data:", data);

    return {
      temperature: data?.main?.temp || 0,
      humidity: data?.main?.humidity || 0,
      rainfall: data?.rain?.["1h"] || 0,
      wind: data?.wind?.speed || 0,
      forecast: data?.weather?.[0]?.description || "No forecast available",
    };

  } catch (error) {
    console.error("Weather fetch error", error);

    return {
      temperature: 0,
      humidity: 0,
      rainfall: 0,
      wind: 0,
      forecast: "Unable to fetch weather",
    };
  }
}