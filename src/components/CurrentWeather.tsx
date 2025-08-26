import React from 'react';
import { useWeather } from '../hooks/useWeather';

const CurrentWeather: React.FC = () => {
    const { currentWeather, loading, error } = useWeather();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error fetching weather data.</div>;
    }

    return (
        <div className="current-weather">
            <h2>Current Weather</h2>
            {currentWeather && (
                <div>
                    <p>Temperature: {currentWeather.temperature}°C</p>
                    <p>Humidity: {currentWeather.humidity}%</p>
                    <p>Wind Speed: {currentWeather.windSpeed} km/h</p>
                </div>
            )}
        </div>
    );
};

export default CurrentWeather;