import { useState, useEffect } from "react";
import { Sprout, Thermometer, Droplets, CloudRain, Wind, RefreshCw, Leaf } from "lucide-react";
import { motion } from "framer-motion";
import { getProfile } from "@/lib/storage";
import { getWeatherByDistrict } from "@/lib/weather";

export default function WeatherPage() {
  const profile = getProfile();
  const district = profile.district || "";
  const crops = profile.crops || [];

  const [weather, setWeather] = useState<any>(null);

  const loadWeather = async () => {
    if (district) {
      const data = await getWeatherByDistrict(district);
      setWeather(data);
    }
  };

  useEffect(() => {
    loadWeather();
  }, [district]);

  const refresh = () => {
    loadWeather();
  };

  const cards = weather ? [
    { icon: Thermometer, label: "Temperature", value: `${weather.temperature}°C`, color: "text-accent" },
    { icon: Droplets, label: "Humidity", value: `${weather.humidity}%`, color: "text-primary" },
    { icon: CloudRain, label: "Rainfall", value: `${weather.rainfall} mm`, color: "text-blue-500" },
    { icon: Wind, label: "Wind Speed", value: `${weather.wind} km/h`, color: "text-muted-foreground" },
  ] : [];

  const getCropAdvice = (crop: string) => {
    if (!weather) return "";

    if (crop === "Coconut") {
      return weather.rainfall > 5
        ? "Heavy rain expected. Avoid fertilizer application."
        : "Good time for coconut fertilization.";
    }

    if (crop === "Pepper") {
      return weather.humidity > 70
        ? "High humidity. Monitor fungal infections."
        : "Good growth conditions for pepper.";
    }

    if (crop === "Arecanut") {
      return weather.rainfall > 10
        ? "Ensure proper drainage in arecanut plantation."
        : "Normal growth conditions.";
    }

    if (crop === "Paddy") {
      return "Good water availability expected.";
    }

    if (crop === "Banana") {
      return weather.wind > 5
        ? "Strong winds expected. Support banana plants."
        : "Good growth conditions.";
    }

    return "Normal farming conditions.";
  };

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

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-base font-semibold">
              Weather for {district || "your region"}
            </h2>
          </motion.div>

          {weather && (
            <>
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
                <p className="text-sm text-muted-foreground">
                  {weather.forecast}
                </p>
              </div>

              {crops.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-base font-semibold border-b border-border pb-2">
                    Crop Advisory
                  </h2>

                  {crops.map((crop: string) => (
                    <motion.div
                      key={crop}
                      className="p-4 rounded-2xl bg-card border border-border flex items-start gap-3"
                    >
                      <Leaf className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium text-sm">{crop}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {getCropAdvice(crop)}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}