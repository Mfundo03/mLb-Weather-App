import React from 'react';

const SavedLocations: React.FC<{ locations: string[], onSelect: (location: string) => void }> = ({ locations, onSelect }) => {
    return (
        <div className="saved-locations">
            <h2>Saved Locations</h2>
            <ul>
                {locations.map((location, index) => (
                    <li key={index} onClick={() => onSelect(location)}>
                        {location}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SavedLocations;