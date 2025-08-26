import React, { useState } from 'react';

const LocationSearch: React.FC<{ onSearch: (location: string) => void }> = ({ onSearch }) => {
    const [location, setLocation] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (location.trim()) {
            onSearch(location);
            setLocation('');
        }
    };

    return (
        <form onSubmit={handleSearch} className="location-search">
            <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Search for a location"
                className="location-input"
            />
            <button type="submit" className="search-button">Search</button>
        </form>
    );
};

export default LocationSearch;