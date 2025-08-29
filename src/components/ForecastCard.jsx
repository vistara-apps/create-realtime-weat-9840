import React from 'react';
import { Cloud, CloudRain, Sun, CloudSnow } from 'lucide-react';
import './ForecastCard.css';

const ForecastCard = ({ forecast }) => {
  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'storm':
        return <CloudRain size={24} color="#87ceeb" />;
      case 'rain':
        return <CloudRain size={24} color="#87ceeb" />;
      case 'cloudy':
        return <Cloud size={24} color="#87ceeb" />;
      case 'partly-cloudy':
        return <Cloud size={24} color="#87ceeb" />;
      case 'sunny':
        return <Sun size={24} color="#ffd700" />;
      case 'snow':
        return <CloudSnow size={24} color="#87ceeb" />;
      default:
        return <Cloud size={24} color="#87ceeb" />;
    }
  };

  return (
    <div className="forecast-card">
      <div className="forecast-day">{forecast.day}</div>
      <div className="forecast-icon">
        {getWeatherIcon(forecast.condition)}
      </div>
      <div className="forecast-temps">
        <span className="forecast-high">{forecast.high}°</span>
        <span className="forecast-low">{forecast.low}°</span>
      </div>
      <div className="forecast-precipitation">
        <div className="precipitation-bar">
          <div 
            className="precipitation-fill" 
            style={{ width: `${forecast.precipitation}%` }}
          ></div>
        </div>
        <span className="precipitation-text">{forecast.precipitation}%</span>
      </div>
    </div>
  );
};

export default ForecastCard;