import { useState } from "react";
import { GET_WEATHER_VIA_CITY } from "../services/weatherService";
import { isWeatherError, WeatherData } from "../types/types";

export const GetWeatheryByCity = () => {
  const [city, setCity] = useState<string>("");
  const [country, setCountry] = useState<string>("UK");
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setData(null);
    const data = await GET_WEATHER_VIA_CITY(city, country);
    console.log(data);

    if (isWeatherError(data)) {
      setError(`Error ${data.cod}: ${data.message}`);
    } else {
      setData(data);
      console.log(`Weather data retrieved for: ${data.name}`);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <select value={country} onChange={(e) => setCountry(e.target.value)}>
        <option value="us">US</option>
        <option value="uk">UK</option>
      </select>
      <button type="submit">Get Weather</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
};
