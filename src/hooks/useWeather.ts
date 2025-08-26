import { useState, useEffect } from 'react';
import { fetchWeatherData } from '../utils/api';
import { WeatherData } from '../types/weather';

const useWeather = () => {
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const getWeather = async (location: string) => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchWeatherData(location);
            setWeatherData(data);
        } catch (err) {
            setError('Failed to fetch weather data');
        } finally {
            setLoading(false);
        }
    };

    return { weatherData, loading, error, getWeather };
};

export default useWeather;