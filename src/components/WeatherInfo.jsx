import React from 'react';

export default function WeatherInfo({ weather }) {
  if (!weather) return null;
  return (
    <div className="bg-green-100 text-green-900 p-3 rounded-lg my-2 max-w-[80%]">
      <div>Temperature: <strong>{weather.temp}°C</strong></div>
      <div>Humidity: <strong>{weather.humidity}%</strong></div>
      <div>Rain (1h): <strong>{weather.rain ?? 0} mm</strong></div>
      <div className="capitalize">Weather: <strong>{weather.desc}</strong></div>
    </div>
  );
}
