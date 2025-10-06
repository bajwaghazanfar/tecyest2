import { WeatherData } from "../types/types";

export interface WeatherResultsProps {
  currentWeatherConditions: {
    main: string;
    description: string;
    icon: string;
  };
  currentTemperature: string;
  feelsLikeTemperature: string;
  humidity: string;
  minTemperature: string;
  maxTemperature: string;
  windSpeed: string;
  rainVolume: string;
}
export const WeatherResults = (data: WeatherResultsProps) => {
  return (
    <div>
      <h1>Current weather condtion</h1>
      <p>Current temparture (C) : {data.currentTemperature}</p>
      <p>Feels like temp: {data.feelsLikeTemperature}</p>
      <p>Humidity: {data.humidity}</p>
      <p>Min temp : {data.minTemperature}</p>
      <p>Max temp : {data.maxTemperature}</p>
      <p>Wind speed : {data.windSpeed}</p>
      <p>Rain volume :{data.rainVolume}</p>
    </div>
  );
};
