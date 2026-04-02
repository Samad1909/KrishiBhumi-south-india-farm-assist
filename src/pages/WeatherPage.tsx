import { useState } from "react";
import { Sprout, Thermometer, Droplets, CloudRain, Wind, RefreshCw, Leaf } from "lucide-react";
import { motion } from "framer-motion";
import { getWeatherData, getCropAdvisory } from "@/lib/ai-responses";
import { getProfile } from "@/lib/storage";

export default function WeatherPage() {
  const profile = getProfile();
  const district = profile.district || "";
  const crops = profile.crops || [];

  const [weather, setWeather] = useState(() => getWeatherData(district));
  const [advisory, setAdvisory] = useState(() => getCropAdvisory(crops, weather.rainfall, weather.humidity, weather.temperature));

  const refresh = () => {
    const w = getWeatherData(district);
    setWeather(w);
    setAdvisory(getCropAdvisory(crops, w.rainfall, w.humidity, w.temperature));
  };

  const cards = [
    { icon: Thermometer, label: "Temperature", value: `${weather.temperature}°C`, color: "text-accent" },
    { icon: Droplets, label: "Humidity", value: `${weather.humidity}%`, color: "text-primary" },
    { icon: CloudRain, label: "Rainfall", value: `${weather.rainfall} mm`, color: "text-blue-500" },
    { icon: Wind, label: "Wind Speed", value: `${weather.wind} km/h`, color: "text-muted-foreground" },
  ];

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 pl-10 md:pl-0">
          <Sprout className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-semibold">Weather Advisory</h1>
        </div>
        <button onClick={refresh} className="p-2 text-muted-foreground hover:text-foreground transition-colors">
          <RefreshCw className="h-4 w-4" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="max-w-lg mx-auto space-y-6">
          {/* District header */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-base font-semibold">
              Weather for {district || "your region"}
            </h2>
            {!district && (
              <p className="text-xs text-muted-foreground mt-1">Set your district in Profile for localized weather.</p>
            )}
          </motion.div>

          {/* Weather cards */}
          <div className="grid grid-cols-2 gap-3">
            {cards.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-4 rounded-2xl bg-card border border-border"
              >
                <c.icon className={`h-5 w-5 ${c.color} mb-2`} />
                <p className="text-2xl font-bold">{c.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{c.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Forecast */}
          <div className="p-4 rounded-2xl bg-secondary/50 border border-border">
            <h3 className="font-semibold text-sm mb-1">Forecast</h3>
            <p className="text-sm text-muted-foreground">{weather.forecast}</p>
          </div>

          {/* General advisory */}
          <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20">
            <h3 className="font-semibold text-sm mb-1">Farming Advisory</h3>
            <p className="text-sm text-foreground/80">
              {weather.rainfall > 10
                ? "Heavy rain expected. Delay fertilizer application and ensure proper drainage."
                : weather.temperature > 32
                ? "High temperatures ahead. Increase irrigation frequency and consider shade nets."
                : "Good conditions for fieldwork. Consider planting or applying fertilizers today."}
            </p>
          </div>

          {/* Crop-specific advisory */}
          {advisory.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-base font-semibold border-b border-border pb-2">Crop Advisory</h2>
              {advisory.map((item, i) => (
                <motion.div
                  key={item.crop}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="p-4 rounded-2xl bg-card border border-border flex items-start gap-3"
                >
                  <Leaf className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-sm">{item.crop}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{item.advisory}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {crops.length === 0 && (
            <div className="p-4 rounded-2xl bg-muted/50 border border-border text-center">
              <p className="text-sm text-muted-foreground">Add your crops in Profile to get personalized crop advisory.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
