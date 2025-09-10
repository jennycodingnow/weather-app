import axios from "axios";

const getLatAndLong = async (name) => {
    try {
        const response = await axios.get(
            "https://geocoding-api.open-meteo.com/v1/search?",
            {
                params: { name },
            }
        );
        if (response.data.results && response.data.results.length > 0) {
            const { latitude, longitude } = response.data.results[0];
            return { lat: latitude, lon: longitude };
        } else {
            throw new Error("City not found. Please enter a valid city name");
        }
    } catch (error) {
        throw new Error(
            "Error finding latitude and longitude: " + error.message
        );
    }
};

const getRealTimeWeather = async (lat, lon) => {
    try {
        const response = await axios.get(
            "https://api.open-meteo.com/v1/forecast?",
            {
                params: {
                    latitude: lat,
                    longitude: lon,
                    current_weather: true,
                },
            }
        );

        const tempInCelsius = response.data.current_weather.temperature;
        const tempInFahrenheit = Math.ceil((tempInCelsius * 9) / 5 + 32);
        const code = response.data.current_weather.weathercode;

        return {
            temp: tempInFahrenheit,
            conditionCode: code,
        };
    } catch (error) {
        throw new Error("Error fetching real time weather: " + error.message);
    }
};
export { getLatAndLong, getRealTimeWeather };
