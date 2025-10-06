import React from "react";
import logo from "./logo.svg";
import "./App.css";
import { WeatherResults } from "./components/WeatherResults";
import { GetWeatheryByCity } from "./components/GetWeatherByCity";

function App() {
  return (
    <div className="App">
      <GetWeatheryByCity />
    </div>
  );
}

export default App;
