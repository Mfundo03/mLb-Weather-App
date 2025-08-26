import React from 'react';

interface WeatherCardProps {
    temperature: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    icon: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ temperature, condition, humidity, windSpeed, icon }) => {
    return (
        <div className="weather-card">
            <img src={icon} alt={condition} />
            <h2>{temperature}°C</h2>
            <p>{condition}</p>
            <p>Humidity: {humidity}%</p>
            <p>Wind Speed: {windSpeed} km/h</p>
        </div>
    );
};

export default WeatherCard;