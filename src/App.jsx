import React, { useState, useEffect } from 'react';
import WeatherDashboard from './components/WeatherDashboard';
import RainEffect from './components/RainEffect';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState({
    location: 'New York City',
    temperature: 18,
    condition: 'Heavy Rain',
    humidity: 85,
    windSpeed: 25,
    pressure: 1012,
    visibility: 2.5,
    uvIndex: 1,
    forecast: [
      { day: 'Today', high: 20, low: 15, condition: 'storm', precipitation: 90 },
      { day: 'Tomorrow', high: 22, low: 16, condition: 'rain', precipitation: 75 },
      { day: 'Thursday', high: 19, low: 14, condition: 'storm', precipitation: 95 },
      { day: 'Friday', high: 24, low: 18, condition: 'cloudy', precipitation: 40 },
      { day: 'Saturday', high: 26, low: 20, condition: 'partly-cloudy', precipitation: 20 }
    ]
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWeatherData(prev => ({
        ...prev,
        temperature: prev.temperature + (Math.random() - 0.5) * 2,
        windSpeed: Math.max(15, prev.windSpeed + (Math.random() - 0.5) * 5),
        humidity: Math.max(70, Math.min(95, prev.humidity + (Math.random() - 0.5) * 5))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <RainEffect />
      <WeatherDashboard data={weatherData} />
    </div>
  );
}

export default App;