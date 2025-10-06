import { useState } from "react";
import "./App.css";
import { WeatherResults } from "./components/WeatherResults";
import { GetWeatherByCity } from "./components/GetWeatherByCity";
import { WeatherData } from "./types/types";

function App() {
  const [data, setData] = useState<WeatherData | null>(null);

  return (
    <div className="App">
      <GetWeatherByCity onDataRetrieved={setData} />
      {data != null && (
        <WeatherResults
          currentWeatherConditions={{
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            main: data.weather[0].main,
          }}
          feelsLikeTemperature={data.main.feels_like}
          humidity={data.main.humidity}
          maxTemperature={data.main.temp_max}
          windSpeed={data.wind.speed}
          minTemperature={data.main.temp_min}
          rain={data.rain?.["1h"]}
          currentTemperature={data.main.temp}
        />
      )}
    </div>
  );
}

export default App;
