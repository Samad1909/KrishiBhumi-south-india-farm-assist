import { useEffect, useState } from "react";
import { Sprout, Thermometer, Droplets, CloudRain, Wind, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { getWeatherData } from "@/lib/ai-responses";

export default function WeatherPage() {
  const [weather, setWeather] = useState(getWeatherData);

  const refresh = () => setWeather(getWeatherData());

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

          <div className="p-4 rounded-2xl bg-secondary/50 border border-border">
            <h3 className="font-semibold text-sm mb-1">Forecast</h3>
            <p className="text-sm text-muted-foreground">{weather.forecast}</p>
          </div>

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
        </div>
      </div>
    </div>
  );
}
