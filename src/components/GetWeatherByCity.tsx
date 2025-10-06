import { useState } from "react";

import { isWeatherError, WeatherData } from "../types/types";
import { GET_WEATHER_VIA_CITY } from "../services/weatherService";

interface GetWeatherByCityProps {
  onDataRetrieved: React.Dispatch<React.SetStateAction<WeatherData | null>>;
}
export const GetWeatherByCity = ({
  onDataRetrieved,
}: GetWeatherByCityProps) => {
  const [city, setCity] = useState<string>("");
  const [country, setCountry] = useState<string>("UK");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    onDataRetrieved(null);
    const data = await GET_WEATHER_VIA_CITY(city, country);
    if (isWeatherError(data)) {
      setError(`Error ${data.cod}: ${data.message}`);
    } else {
      onDataRetrieved(data);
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
        <option value="US">US</option>
        <option value="UK">UK</option>
      </select>
      <button type="submit">Get Weather</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
};
