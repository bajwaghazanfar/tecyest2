import { ConvertMetersToMph } from "../utils/convertors";

export interface WeatherResultsProps {
  currentWeatherConditions: {
    main: string;
    description: string;
    icon: string;
  };
  currentTemperature: number;
  feelsLikeTemperature: number;
  humidity: number;
  minTemperature: number;
  maxTemperature: number;
  windSpeed: number;
  rain?: number;
}
export const WeatherResults = (data: WeatherResultsProps) => {
  return (
    <div>
      <h4>Current Weather conditions</h4>
      <p>Main: {data.currentWeatherConditions.main}</p>
      <p>Description: {data.currentWeatherConditions.description}</p>
      <img
        src={`https://openweathermap.org/img/w/${data.currentWeatherConditions.icon}.png`}
      />
      <p>Current temparture (C) : {data.currentTemperature}°C</p>
      <p>Feels like temp: {data.feelsLikeTemperature}°C</p>
      <p>Humidity: {data.humidity}%</p>
      <p>Min temp : {data.minTemperature}°C</p>
      <p>Max temp : {data.maxTemperature}°C</p>
      <p>Wind speed : {ConvertMetersToMph(data.windSpeed).toFixed(0)} mph</p>
      {data.rain != null && <p>Rain (last 1h) : {data.rain} mm</p>}
    </div>
  );
};
