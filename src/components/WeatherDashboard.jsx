import React from 'react';
import { Cloud, CloudRain, Thermometer, Eye, Wind, Gauge, Sun } from 'lucide-react';
import WeatherAlert from './WeatherAlert';
import ForecastCard from './ForecastCard';
import './WeatherDashboard.css';

const WeatherDashboard = ({ data }) => {
  return (
    <div className="weather-dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <header className="dashboard-header">
          <h1 className="dashboard-title">Weather Dashboard</h1>
          <div className="current-time">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </header>

        {/* Main Weather Alert */}
        <WeatherAlert />

        {/* Current Weather */}
        <div className="current-weather">
          <div className="location-info">
            <h2 className="location-name">{data.location}</h2>
            <p className="current-condition">{data.condition}</p>
          </div>
          
          <div className="temperature-display">
            <span className="temperature">{Math.round(data.temperature)}°</span>
            <div className="weather-icon">
              <CloudRain size={64} color="#87ceeb" />
            </div>
          </div>
        </div>

        {/* Weather Stats Grid */}
        <div className="weather-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <Gauge size={24} color="#87ceeb" />
            </div>
            <div className="stat-info">
              <span className="stat-label">Humidity</span>
              <span className="stat-value">{Math.round(data.humidity)}%</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Wind size={24} color="#87ceeb" />
            </div>
            <div className="stat-info">
              <span className="stat-label">Wind Speed</span>
              <span className="stat-value">{Math.round(data.windSpeed)} mph</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Thermometer size={24} color="#87ceeb" />
            </div>
            <div className="stat-info">
              <span className="stat-label">Pressure</span>
              <span className="stat-value">{data.pressure} mb</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Eye size={24} color="#87ceeb" />
            </div>
            <div className="stat-info">
              <span className="stat-label">Visibility</span>
              <span className="stat-value">{data.visibility} km</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Sun size={24} color="#87ceeb" />
            </div>
            <div className="stat-info">
              <span className="stat-label">UV Index</span>
              <span className="stat-value">{data.uvIndex}</span>
            </div>
          </div>
        </div>

        {/* 5-Day Forecast */}
        <div className="forecast-section">
          <h3 className="forecast-title">5-Day Forecast</h3>
          <div className="forecast-grid">
            {data.forecast.map((day, index) => (
              <ForecastCard key={index} forecast={day} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;