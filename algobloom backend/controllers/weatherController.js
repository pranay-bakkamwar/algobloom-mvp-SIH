import { fetchWeather } from "../services/weatherService.js";

export const getWeather = async (req, res) => {
  try {
    const { location } = req.body;
    const weatherData = await fetchWeather(location);
    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ error: "Weather fetch failed", details: error.message });
  }
};
