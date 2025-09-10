import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import SearchBar from "./components/SearchBar";
import { getLatAndLong, getRealTimeWeather } from "./utilities/weatherApi";
import { toTitleCase } from "./utilities/toTitleCase";
import "./App.css";

function App() {
    const [weatherData, setWeatherData] = useState(null);
    const [searchedCity, setSearchedCity] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (city) => {
        setLoading(true);
        setError(null);
        try {
            const { lat, lon } = await getLatAndLong(city);
            const weather = await getRealTimeWeather(lat, lon);
            setWeatherData(weather);
            setSearchedCity(city);
        } catch (error) {
            setError("Couldn't fetch weather. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app">
            <SearchBar onSearch={handleSearch} />
            {loading && <div>Loading...</div>}
            {error && <div className="error">{error}</div>}
            {!loading && !error && weatherData && (
                <>
                    <h2 className="city-name">{toTitleCase(searchedCity)}</h2>
                    <WeatherCard weatherData={weatherData} />
                </>
            )}
        </div>
    );
}

export default App;
