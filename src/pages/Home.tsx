import React from 'react';
import CurrentWeather from '../components/CurrentWeather';
import LocationSearch from '../components/LocationSearch';
import SavedLocations from '../components/SavedLocations';
import './Home.css';

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <h1>Weather Application</h1>
            <LocationSearch />
            <SavedLocations />
            <CurrentWeather />
        </div>
    );
};

export default Home;