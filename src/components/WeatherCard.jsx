import WeatherCode from "./WeatherCode";

const WeatherCard = ({ weatherData }) => {
    if (!weatherData) {
        return <div>No weather data available.</div>;
    }

    const { temp, conditionCode } = weatherData;

    return (
        <div className="weather-card">
            <h2>Current Weather</h2>
            <p>Temperature: {temp}°F</p>
            <p>
                Condition: <WeatherCode code={conditionCode} />
            </p>
        </div>
    );
};

export default WeatherCard;
