import { WeatherData, Error } from "../types/types";

const URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "45664c87c6226f0f9403d476663928f6";

export const GET_WEATHER_VIA_CITY = async (
  city: string,
  country: string
): Promise<WeatherData | Error> => {
  try {
    const res = await fetch(
      `${URL}?q=${city},${country}&appid=${API_KEY}&units=metric`
    );
    if (res.status !== 200) {
      const errorData: Error = await res.json();
      return errorData;
    } else {
      const data: WeatherData = await res.json();
      return data;
    }
  } catch (error) {
    return {
      cod: "500",
      message: "Internal Server Error",
    };
  }
};
