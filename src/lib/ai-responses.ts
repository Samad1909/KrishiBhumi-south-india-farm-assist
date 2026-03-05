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

export function getWeatherData() {
  return {
    temperature: 28 + Math.floor(Math.random() * 8),
    humidity: 55 + Math.floor(Math.random() * 30),
    rainfall: Math.floor(Math.random() * 15),
    forecast: "Partly cloudy with chances of light rain in the evening",
    wind: 8 + Math.floor(Math.random() * 12),
  };
}
