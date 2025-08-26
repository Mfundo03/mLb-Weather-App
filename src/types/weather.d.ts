interface Weather {
    temperature: number;
    humidity: number;
    windSpeed: number;
    description: string;
    icon: string;
}

interface Location {
    name: string;
    latitude: number;
    longitude: number;
}

interface WeatherData {
    location: Location;
    current: Weather;
    forecast: Weather[];
}

export type { Weather, Location, WeatherData };