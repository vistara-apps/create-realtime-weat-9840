import React from 'react';
import { AlertTriangle } from 'lucide-react';
import './WeatherAlert.css';

const WeatherAlert = () => {
  return (
    <div className="weather-alert">
      <div className="alert-content">
        <div className="alert-icon">
          <AlertTriangle size={32} color="#ffd700" />
        </div>
        <div className="alert-text">
          <h3 className="alert-title">BAD WEATHER AHEAD</h3>
          <p className="alert-description">
            Severe thunderstorms with heavy rain expected. Take necessary precautions.
          </p>
        </div>
      </div>
      <div className="alert-glow"></div>
    </div>
  );
};

export default WeatherAlert;