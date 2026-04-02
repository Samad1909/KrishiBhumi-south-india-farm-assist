// Placeholder AI response generator — replace with real API calls later

const farmingResponses: Record<string, string> = {
  crop: "Based on your region, I'd recommend considering **rice, wheat, or maize** for this season. The soil conditions and rainfall patterns favor these crops. Would you like specific planting guidelines?",
  fertilizer: "For most crops, a balanced **NPK (Nitrogen-Phosphorus-Potassium)** fertilizer works well. Apply **urea** at 2-3 weeks after planting, and **DAP** during sowing. Always do a soil test first!",
  pest: "Common pest control methods include:\n\n1. **Neem oil spray** — natural and effective\n2. **Crop rotation** — breaks pest cycles\n3. **Companion planting** — marigolds repel many insects\n\nCan you describe the pest you're seeing?",
  irrigation: "Efficient irrigation tips:\n\n- **Drip irrigation** saves 30-50% water\n- Water early morning or late evening\n- Mulch around plants to retain moisture\n- Monitor soil moisture regularly",
  weather: "Based on current patterns, expect **moderate rainfall** this week. It's a good time to prepare seedbeds. Avoid heavy fertilizer application before rain to prevent runoff.",
  season: "For the **Kharif season** (June-October): rice, cotton, sugarcane\nFor the **Rabi season** (October-March): wheat, mustard, peas\n\nWhich season are you planning for?",
  soil: "Healthy soil is the foundation of good farming. Consider:\n\n- **Composting** to improve organic matter\n- **Cover crops** to prevent erosion\n- Regular **soil testing** every 2-3 years\n- **Crop rotation** to maintain nutrient balance",
};

export function getAIResponse(query: string): string {
  const lower = query.toLowerCase();
  for (const [key, response] of Object.entries(farmingResponses)) {
    if (lower.includes(key)) return response;
  }
  return `Great question! Here's what I recommend:\n\n**General farming advice:**\n- Always test your soil before planting\n- Follow local agricultural extension guidelines\n- Keep records of your crop cycles\n- Stay updated on weather forecasts\n\nCould you provide more details about your specific situation? I can give better advice about crops, fertilizers, pests, irrigation, or seasonal planning.`;
}

export function getDiseaseAnalysis(): { prediction: string; confidence: number } {
  const diseases = [
    { prediction: "Leaf Blight", confidence: 87.5 },
    { prediction: "Powdery Mildew", confidence: 92.3 },
    { prediction: "Bacterial Wilt", confidence: 78.1 },
    { prediction: "Healthy Leaf — No Disease Detected", confidence: 95.0 },
  ];
  return diseases[Math.floor(Math.random() * diseases.length)];
}

export function getWeatherData(district?: string) {
  const districtWeather: Record<string, { tempBase: number; humidityBase: number; rainfallBase: number; forecast: string }> = {
    Kasaragod: { tempBase: 29, humidityBase: 75, rainfallBase: 8, forecast: "Heavy monsoon showers expected in the evening" },
    Kannur: { tempBase: 28, humidityBase: 72, rainfallBase: 7, forecast: "Intermittent rain with cloudy skies" },
    Kozhikode: { tempBase: 30, humidityBase: 70, rainfallBase: 6, forecast: "Partly cloudy with light showers" },
    Wayanad: { tempBase: 24, humidityBase: 80, rainfallBase: 10, forecast: "Misty mornings with heavy rain likely" },
    Malappuram: { tempBase: 31, humidityBase: 68, rainfallBase: 5, forecast: "Warm and humid with evening thunderstorms" },
    Palakkad: { tempBase: 33, humidityBase: 60, rainfallBase: 3, forecast: "Hot and dry with possible late rain" },
    Thrissur: { tempBase: 30, humidityBase: 72, rainfallBase: 6, forecast: "Moderate rain expected through the day" },
    Ernakulam: { tempBase: 29, humidityBase: 74, rainfallBase: 7, forecast: "Cloudy with scattered showers" },
    Idukki: { tempBase: 22, humidityBase: 85, rainfallBase: 12, forecast: "Heavy rain and fog in hill areas" },
    Kottayam: { tempBase: 29, humidityBase: 76, rainfallBase: 8, forecast: "Steady rain with brief clearings" },
    Alappuzha: { tempBase: 28, humidityBase: 78, rainfallBase: 9, forecast: "Coastal showers with high humidity" },
    Pathanamthitta: { tempBase: 27, humidityBase: 74, rainfallBase: 7, forecast: "Light to moderate rain expected" },
    Kollam: { tempBase: 29, humidityBase: 73, rainfallBase: 6, forecast: "Partly cloudy with coastal winds" },
    Thiruvananthapuram: { tempBase: 30, humidityBase: 70, rainfallBase: 5, forecast: "Warm with evening sea breeze and light showers" },
    "Dakshina Kannada": { tempBase: 28, humidityBase: 76, rainfallBase: 9, forecast: "Heavy coastal rain expected" },
    Udupi: { tempBase: 27, humidityBase: 78, rainfallBase: 10, forecast: "Continuous rain with brief clearings" },
    Kodagu: { tempBase: 22, humidityBase: 82, rainfallBase: 14, forecast: "Very heavy rain in hill stations" },
    Mysore: { tempBase: 26, humidityBase: 60, rainfallBase: 3, forecast: "Pleasant weather with mild winds" },
    Chikmagalur: { tempBase: 23, humidityBase: 78, rainfallBase: 11, forecast: "Moderate to heavy rain in ghats" },
    Hassan: { tempBase: 25, humidityBase: 65, rainfallBase: 4, forecast: "Light rain with comfortable temperatures" },
  };

  const base = district && districtWeather[district] ? districtWeather[district] : null;

  return {
    temperature: (base?.tempBase ?? 28) + Math.floor(Math.random() * 4) - 2,
    humidity: (base?.humidityBase ?? 65) + Math.floor(Math.random() * 10) - 5,
    rainfall: (base?.rainfallBase ?? 5) + Math.floor(Math.random() * 6) - 3,
    forecast: base?.forecast ?? "Partly cloudy with chances of light rain in the evening",
    wind: 8 + Math.floor(Math.random() * 12),
  };
}

export function getCropAdvisory(crops: string[], rainfall: number, humidity: number, temperature: number): { crop: string; advisory: string }[] {
  const advisories: Record<string, (r: number, h: number, t: number) => string> = {
    Coconut: (r, h) => r > 8 ? "Avoid fertilizer application before heavy rain. Ensure proper drainage around trees." : "Good conditions for copra drying. Apply potash fertilizer.",
    Arecanut: (_, h) => h > 70 ? "High humidity — monitor for fungal diseases like Koleroga. Apply Bordeaux mixture." : "Favorable conditions. Ensure regular irrigation.",
    Pepper: (r, h) => h > 65 ? "Good humidity for pepper vine growth. Monitor for pest infestations during rainy weather." : "Low humidity — increase irrigation near root zone.",
    Paddy: (r) => r > 5 ? "Good water availability expected. Suitable for transplanting." : "Low rainfall — ensure supplementary irrigation for standing crops.",
    Banana: (_, __, t) => t > 30 ? "High temperature — ensure adequate mulching and irrigation. Protect from strong winds." : "Favorable growing conditions. Apply organic manure.",
    Coffee: (r, h) => r > 10 ? "Heavy rain may cause berry drop. Ensure shade tree maintenance." : "Good conditions for flowering. Monitor for coffee berry borer.",
    Rubber: (r) => r > 8 ? "Suspend tapping during heavy rain. Risk of panel rot." : "Good tapping conditions. Maintain regular collection schedule.",
    Cardamom: (_, h) => h > 75 ? "High humidity favors thrips. Apply recommended insecticide." : "Favorable conditions for capsule development.",
  };

  return crops.map(crop => ({
    crop,
    advisory: advisories[crop]?.(rainfall, humidity, temperature) ?? "Monitor crop health regularly and follow local agricultural guidelines.",
  }));
}
