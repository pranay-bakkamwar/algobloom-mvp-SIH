import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const fetchWeather = async (location) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;

  const response = await axios.get(url);

  return {
    temperature: response.data.main.temp,
    humidity: response.data.main.humidity,
    rainfall: response.data.rain ? response.data.rain["1h"] : 0,
    description: response.data.weather[0].description,
  };
};
